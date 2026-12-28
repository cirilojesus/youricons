import type paperCore from "paper/dist/paper-core";
import { strokeElement } from "../../src/cli/font/stroke.ts";
import { parsePath } from "../../src/utils/parseSvg.ts";
import { t } from "./i18n.ts";
import { cleanSketch } from "./sketch.ts";
import type { Sketch } from "./toIcon.ts";

type Paper = typeof paperCore;
type Shape = paper.Path | paper.CompoundPath;
/** Una figura del SVG. Las blancas son una "goma": borran lo que tienen debajo, como se ve en pantalla. */
type Piece = { type: "fill" | "stroke"; isEraser: boolean; shape: Shape; width: number; clips: Shape[] };

export type SvgReader = {
    hasStrokes: boolean;
    /** Grosor del trazo más habitual, ya en la cuadrícula de 24. */
    strokeWidth: number;
    /**
     * El dibujo en la cuadrícula de 24.
     * - `fit` lo ajusta al cuadro, con 2 de margen, en vez de respetar el viewBox.
     * - `strokeWidth` es el grosor del trazo más habitual; los demás cambian en proporción.
     */
    build(options: { fit: boolean; strokeWidth?: number }): Sketch & { warnings: string[] };
};

const MAX_LENGTH = 400_000;
const MAX_SHAPES = 60;
const NS = "http://www.w3.org/2000/svg";
const SHAPES = "path, rect, circle, ellipse, line, polyline, polygon";
const NOT_PAINTED = "defs, symbol, pattern, marker, linearGradient, radialGradient, clipPath, mask";
const REMOVED = "script, foreignObject, image, text, filter, animate, animateTransform, animateMotion, set, " +
    "iframe, video, audio, metadata, title, desc";

let paperReady: Promise<Paper> | undefined;

/** paper.js entiende transformaciones y recortes. Solo se descarga al subir un icono. */
const loadPaper = () =>
    paperReady ??= import("paper/dist/paper-core").then(({ default: paper }) => {
        paper.setup(new paper.Size(24, 24));
        return paper;
    });

/** Quita todo lo que no es geometría y cualquier cosa ejecutable. */
const sanitize = (root: Element, warn: (text: string) => void) => {
    if (root.querySelector("text, tspan, textPath")) warn(t("Los textos no se incluyen: conviértelos en contornos (trazados) en tu editor."));
    if (root.querySelector("image, foreignObject")) warn(t("Las imágenes incrustadas no se incluyen: solo vale dibujo vectorial."));
    if (root.querySelector("[mask]")) warn(t("Las máscaras no se aplican: si algo sale de más, une o resta las formas en tu editor."));
    root.querySelectorAll(REMOVED).forEach((element) => element.remove());
    root.querySelectorAll("a, switch").forEach((element) => element.replaceWith(...element.childNodes));

    for (const element of [root, ...root.querySelectorAll("*")]) {
        for (const { name, value } of [...element.attributes]) {
            const lower = name.toLowerCase();
            const isExternal = /^(xlink:)?href$/.test(lower) && !value.trim().startsWith("#");
            if (lower.startsWith("on") || lower === "mask" || lower === "filter" || isExternal) element.removeAttribute(name);
        }
    }
};

const readViewBox = (root: Element) => {
    const box = (root.getAttribute("viewBox") ?? "").trim().split(/[\s,]+/).map(Number);
    if (box.length === 4 && box.every(Number.isFinite) && box[2] > 0 && box[3] > 0) return box;
    const side = (name: string) => parseFloat(root.getAttribute(name) ?? "") || 24;
    return [0, 0, side("width"), side("height")];
};

/** Un <symbol> con viewBox se encaja en el tamaño del <use>. */
const inlineSymbol = (document: Document, use: Element, symbol: Element) => {
    const group = document.createElementNS(NS, "g");
    const box = (symbol.getAttribute("viewBox") ?? "").split(/[\s,]+/).map(Number);
    const width = parseFloat(use.getAttribute("width") ?? "");
    const height = parseFloat(use.getAttribute("height") ?? "");
    if (box.length === 4 && width && height && box[2] > 0 && box[3] > 0) {
        const scale = Math.min(width / box[2], height / box[3]);
        const [x, y] = [(width - box[2] * scale) / 2, (height - box[3] * scale) / 2];
        group.setAttribute("transform", `translate(${x} ${y}) scale(${scale}) translate(${-box[0]} ${-box[1]})`);
    }
    group.append(...symbol.childNodes);
    return group;
};

/** Sustituye cada <use> por una copia de lo que referencia. */
const inlineUses = (document: Document, svg: Element) => {
    // Un <use> puede llevar a otro; el límite corta las referencias en círculo
    for (let pass = 0; pass < 6; pass++) {
        const uses = [...svg.querySelectorAll("use")];
        if (!uses.length) return;
        for (const use of uses) {
            const href = (use.getAttribute("href") || use.getAttribute("xlink:href") || "").trim();
            const target = href.startsWith("#") ? document.getElementById(href.slice(1)) : null;
            const group = document.createElementNS(NS, "g");
            for (const { name, value } of use.attributes) {
                if (!/^((xlink:)?href|x|y|width|height|transform)$/.test(name)) group.setAttribute(name, value);
            }
            const [x, y] = ["x", "y"].map((name) => parseFloat(use.getAttribute(name) ?? "") || 0);
            group.setAttribute("transform", `${use.getAttribute("transform") ?? ""} translate(${x} ${y})`);
            if (target && !target.contains(use)) {
                const copy = target.cloneNode(true) as Element;
                copy.removeAttribute("id");
                group.append(/^(symbol|svg)$/.test(copy.localName) ? inlineSymbol(document, use, copy) : copy);
            }
            use.replaceWith(group);
        }
    }
};

/** El navegador da url(#degradado) o un color: de un degradado solo importa que pinta. */
const toPaint = (value: string) => {
    if (!value.startsWith("url(")) return value;
    return /\)\s*(none|transparent)\s*$/.test(value) ? "none" : "#000000";
};

/**
 * Abre el SVG en un iframe aislado, sin scripts, para que el navegador calcule el estilo final de
 * cada figura (clases, herencia, currentColor…) y lo escribe como atributos simples.
 */
const resolveStyles = async (xml: string, warn: (text: string) => void) => {
    const frame = document.createElement("iframe");
    frame.setAttribute("sandbox", "allow-same-origin");
    frame.setAttribute("aria-hidden", "true");
    frame.style.cssText = "position:fixed;left:-10000px;top:0;width:300px;height:300px;border:0;visibility:hidden";
    const loaded = new Promise((resolve) => { frame.onload = resolve; });
    frame.srcdoc = `<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0;color:#000">${xml}</body></html>`;
    document.body.append(frame);
    try {
        await loaded;
        const inner = frame.contentDocument!;
        const svg = inner.querySelector("svg");
        if (!svg) throw new Error(t("No es un SVG válido."));
        inlineUses(inner, svg);

        let hasDashes = false;
        for (const element of [...svg.querySelectorAll("*")]) {
            if (!element.isConnected || element.closest(NOT_PAINTED)) continue;
            const style = frame.contentWindow!.getComputedStyle(element);
            const isShape = element.matches(SHAPES);
            if (style.display === "none" || (isShape && style.visibility !== "visible")) {
                element.remove();
                continue;
            }
            if (isShape) {
                element.setAttribute("fill", toPaint(style.fill));
                element.setAttribute("fill-opacity", style.fillOpacity);
                element.setAttribute("fill-rule", style.fillRule);
                element.setAttribute("stroke", toPaint(style.stroke));
                element.setAttribute("stroke-opacity", style.strokeOpacity);
                element.setAttribute("stroke-width", String(parseFloat(style.strokeWidth) || 0));
                if (style.strokeDasharray && style.strokeDasharray !== "none") hasDashes = true;
            }
            if (style.opacity !== "1") element.setAttribute("opacity", style.opacity);
            element.removeAttribute("style");
            element.removeAttribute("class");
        }
        if (hasDashes) warn(t("Los trazos discontinuos salen como línea continua."));
        svg.querySelectorAll("style").forEach((element) => element.remove());
        svg.removeAttribute("style");
        svg.removeAttribute("class");
        return new XMLSerializer().serializeToString(svg);
    } finally {
        frame.remove();
    }
};

const isVisible = (color: paper.Color | null) => Boolean(color && color.alpha > 0.05);
const isWhite = (color: paper.Color | null) =>
    Boolean(color && color.red > 0.94 && color.green > 0.94 && color.blue > 0.94);

/** De "evenodd" a "nonzero": cada figura gira según cuántas la contienen (par, relleno; impar, hueco). */
const toNonZero = (shape: Shape) => {
    const paths = [...(shape.children ?? [])] as paper.Path[];
    if (paths.length < 2) return;
    const depths = paths.map((path) => paths.filter((other) =>
        other !== path && Math.abs(other.area) > Math.abs(path.area) &&
        other.contains(path.getPointAt(path.length / 3))).length);
    paths.forEach((path, i) => {
        if ((path.area > 0) !== (depths[i] % 2 === 0)) path.reverse();
    });
};

/** Las figuras visibles, en orden de pintado y con las coordenadas del SVG. */
const readPieces = (paper: Paper, xml: string): Piece[] => {
    const root = paper.project.importSVG(xml, { expandShapes: true, insert: false, applyMatrix: true });
    const isClip = (item: paper.Item | null): boolean => Boolean(item && (item.clipMask || isClip(item.parent)));
    const shapes = root.getItems({
        match: (item: paper.Item) =>
            (item instanceof paper.Path || item instanceof paper.CompoundPath) && !(item.parent instanceof paper.CompoundPath),
    }) as Shape[];

    return shapes.flatMap((original): Piece[] => {
        if (isClip(original)) return [];
        let opacity = 1;
        for (let item: paper.Item | null = original; item; item = item.parent) opacity *= item.visible ? item.opacity : 0;
        if (opacity < 0.05) return [];

        const matrix = original.parent?.globalMatrix ?? new paper.Matrix();
        const shape = original.clone({ insert: false }) as Shape;
        shape.transform(matrix);

        const clips: Shape[] = [];
        // El recorte del propio <svg>, que es su viewBox, no cuenta
        for (let group = original.parent; group && group !== root; group = group.parent) {
            const mask = (group as paper.Group).clipped && group.children.find((child) => child.clipMask);
            if (!mask) continue;
            const clip = mask instanceof paper.Shape ? mask.toPath(false) : mask.clone({ insert: false });
            clip.transform(group.globalMatrix);
            clips.push(clip as Shape);
        }

        const pieces: Piece[] = [];
        if (isVisible(original.fillColor)) {
            if (original.fillRule === "evenodd") toNonZero(shape);
            pieces.push({ type: "fill", isEraser: isWhite(original.fillColor), shape, width: 0, clips });
        }
        if (isVisible(original.strokeColor) && original.strokeWidth > 0) {
            const scale = Math.sqrt(Math.abs(matrix.a * matrix.d - matrix.b * matrix.c));
            pieces.push({ type: "stroke", isEraser: isWhite(original.strokeColor), shape, width: original.strokeWidth * scale, clips });
        }
        return pieces;
    });
};

const getArea = (shape: Shape) => Math.abs(shape.area || 0);
const getBounds = (shapes: Shape[]) => shapes.map(({ bounds }) => bounds).reduce((all, bounds) => all.unite(bounds));
const round = (value: number) => Math.round(value * 100) / 100;

export const readSvg = async (text: string): Promise<SvgReader> => {
    if (text.length > MAX_LENGTH) throw new Error(t("El SVG es demasiado grande (máx. 400 KB)."));
    const parsed = new DOMParser().parseFromString(text, "image/svg+xml");
    const root = parsed.documentElement;
    if (root?.localName !== "svg" || parsed.querySelector("parsererror")) throw new Error(t("No es un SVG válido."));

    const warnings = new Set<string>();
    const warn = (warning: string) => { warnings.add(warning); };
    sanitize(root, warn);
    const [boxX, boxY, boxWidth, boxHeight] = readViewBox(root);
    const xml = await resolveStyles(new XMLSerializer().serializeToString(root), warn);
    const paper = await loadPaper();

    const pieces = readPieces(paper, xml);
    const drawn = pieces.filter(({ isEraser }) => !isEraser);
    if (!drawn.length) throw new Error(t("No se encontraron formas en el SVG (¿todo es blanco o texto?)."));
    if (drawn.length < pieces.length) warn(t("Las partes blancas se han convertido en huecos (los iconos son de un solo color)."));

    const widths = pieces.filter(({ type }) => type === "stroke").map(({ width }) => width).sort((a, b) => a - b);
    const usualWidth = widths[Math.floor(widths.length / 2)] ?? 0;
    const widest = widths.at(-1) ?? 0;
    const bounds = getBounds(drawn.map(({ shape }) => shape));

    /** De las coordenadas del SVG a la cuadrícula. Al ajustar, el dibujo con sus trazos ocupa 20. */
    const getScale = (fit: boolean, strokeWidth = 0) => {
        if (!fit) return 24 / Math.max(boxWidth, boxHeight);
        const size = Math.max(bounds.width, bounds.height, 1e-6);
        // Con un grosor elegido, el trazo no cambia con la escala: se reserva su sitio
        if (strokeWidth && usualWidth) return (20 - Math.min(4, (strokeWidth * widest) / usualWidth)) / size;
        return 20 / (size + widest);
    };

    const toOutline = (shape: Shape, width: number) => {
        const d = strokeElement({ type: "path", commands: parsePath(shape.pathData) }, width).map(({ start, segments }) =>
            `M${start}${segments.map((points) => (points.length === 2 ? "Q" : "L") + points.join(" ")).join("")}Z`).join("");
        return new paper.CompoundPath({ pathData: d, insert: false }).unite(undefined!, { insert: false }) as Shape;
    };

    const build: SvgReader["build"] = ({ fit, strokeWidth = 0 }) => {
        const scale = getScale(fit, strokeWidth);
        const shift = fit
            ? [12 - bounds.center.x * scale, 12 - bounds.center.y * scale]
            : [(24 - boxWidth * scale) / 2 - boxX * scale, (24 - boxHeight * scale) / 2 - boxY * scale];
        const matrix = new paper.Matrix(scale, 0, 0, scale, shift[0], shift[1]);
        const place = (shape: Shape) => {
            const copy = shape.clone({ insert: false }) as Shape;
            copy.transform(matrix);
            return copy;
        };
        const toWidth = (width: number) =>
            round(Math.min(4, Math.max(0.5, strokeWidth && usualWidth ? (strokeWidth * width) / usualWidth : width * scale)));

        const fills: Shape[] = [];
        const strokes: { shape: Shape; width: number }[] = [];
        for (const piece of pieces) {
            const shape = place(piece.shape);
            const width = toWidth(piece.width);
            const clips = piece.clips.map(place);
            const clip = (target: Shape) =>
                clips.reduce((result, other) => result.intersect(other, { insert: false }) as Shape, target);

            if (piece.isEraser) {
                const eraser = clip(piece.type === "fill" ? shape : toOutline(shape, width));
                fills.forEach((fill, i) => {
                    if (fill.bounds.intersects(eraser.bounds)) fills[i] = fill.subtract(eraser, { insert: false }) as Shape;
                });
                // Un trazo solo pasa a ser relleno si la goma se lleva una parte
                for (let i = strokes.length - 1; i >= 0; i--) {
                    const stroke = strokes[i];
                    if (!stroke.shape.bounds.expand(stroke.width).intersects(eraser.bounds)) continue;
                    const outline = toOutline(stroke.shape, stroke.width);
                    const rest = outline.subtract(eraser, { insert: false }) as Shape;
                    if (getArea(outline) - getArea(rest) <= 0.05) continue;
                    strokes.splice(i, 1);
                    fills.push(rest);
                }
            } else if (piece.type === "fill") {
                fills.push(clip(shape));
            } else {
                const outline = clips.length ? toOutline(shape, width) : undefined;
                const clipped = outline && clip(outline);
                if (clipped && getArea(outline) - getArea(clipped) > 0.05) fills.push(clipped);
                else strokes.push({ shape, width });
            }
        }

        // A los tipos de paper les faltan estos dos argumentos: la matriz y los decimales
        const toPath = (shape: Shape) =>
            (shape as unknown as { getPathData(matrix: null, decimals: number): string }).getPathData(null, 2);
        const sketch = cleanSketch({
            fills: fills.filter((shape) => getArea(shape) > 0.02).map(toPath),
            strokes: strokes.map(({ shape, width }) => ({ d: toPath(shape), w: width })),
        });
        const count = sketch.fills.length + sketch.strokes.length;
        if (!count) throw new Error(t("No quedó ninguna forma visible."));
        if (count > MAX_SHAPES) throw new Error(t("Demasiadas formas (máx. 60). Une las formas en tu editor."));

        const all = getBounds([...fills, ...strokes.map(({ shape }) => shape)]);
        const isOutside = !fit && (all.left < -0.2 || all.top < -0.2 || all.right > 24.2 || all.bottom > 24.2);
        return {
            ...sketch,
            warnings: [...warnings, ...(isOutside ? [t("Parte del dibujo se sale del cuadro: activa «Ajustar al cuadro».")] : [])],
        };
    };

    return { hasStrokes: drawn.some(({ type }) => type === "stroke"), strokeWidth: round(usualWidth * getScale(true)), build };
};

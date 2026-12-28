import { bodyArea, SCALE, strokeArea, subtract, union, type Area } from "../../src/cli/font/glyphs.ts";
import { createDrawing } from "../../src/core/engine.ts";
import { ROLE_CODES } from "../../src/core/roles.ts";
import type { Role } from "../../src/core/icons/types.ts";
import { distanceToSegment, length, sub, toPolylines, type Point } from "../../src/utils/geometry.ts";
import { parsePath, type PathCommand } from "../../src/utils/parseSvg.ts";
import { toShortPath } from "../../scripts/icons/encode.ts";

/** Lo que se guarda de un SVG subido: solo su geometría, en la cuadrícula de 24. */
export type Sketch = { fills: string[]; strokes: { d: string; w: number }[] };

/** Un trazo del dibujo. `area` es lo que cubre y `body`, si está cerrado, lo que cubre relleno. */
type Part = { d: string; width: number; isFill: boolean; area: Area; body?: Area };

const measure = (area: Area) =>
    Math.abs(area.reduce((sum, path) =>
        sum + path.reduce((part, { X, Y }, i) => {
            const next = path[(i + 1) % path.length];
            return part + X * next.Y - next.X * Y;
        }, 0) / 2, 0)) / SCALE ** 2;

/** Qué parte de `area` cae dentro de `other`, de 0 a 1. */
const overlap = (area: Area, other: Area) => {
    const total = measure(area);
    return total && other.length ? 1 - measure(subtract(area, other)) / total : 0;
};
const isInside = (area: Area, other: Area) => overlap(area, other) > 0.55;

/** Cada "M" empieza una figura: en un trazo, cada una tiene su papel. */
const splitPath = (commands: PathCommand[]) => {
    const figures: PathCommand[][] = [];
    for (const command of commands) {
        if (command.type === "M") figures.push([command]);
        else figures.at(-1)!.push(command);
    }
    return figures.filter((figure) => figure.length > 1);
};

const getPoints = (commands: PathCommand[]) =>
    commands.flatMap((command): [number, number][] => (command.type === "Z" ? [] : [[command.x, command.y]]));

const isClosed = (commands: PathCommand[]) => {
    if (commands.at(-1)?.type === "Z") return true;
    const points = getPoints(commands);
    const [first, last] = [points[0], points.at(-1)!];
    return points.length > 2 && Math.hypot(first[0] - last[0], first[1] - last[1]) < 0.05;
};

/** Una línea que acaba tocándose a sí misma por los dos extremos, como una taza con su asa, encierra un cuerpo. */
const isLoop = (commands: PathCommand[]) => {
    const { points } = toPolylines(commands, 0.2)[0];
    const touches = ([end, ...rest]: Point[]) => {
        // El tramo pegado al extremo no cuenta
        const far = rest.slice(Math.max(0, rest.findIndex((point) => length(sub(point, end)) > 1.5)));
        return far.length > 1 && far.slice(1).some((point, i) => distanceToSegment(end, far[i], point) < 0.6);
    };
    return touches(points) && touches(points.toReversed());
};

/** Los hombros de una persona: una curva abierta que empieza y acaba abajo, a la misma altura. */
const isShoulders = (commands: PathCommand[]) => {
    const points = getPoints(commands);
    const [[startX, startY], [endX, endY]] = [points[0], points.at(-1)!];
    return commands.some(({ type }) => type === "C" || type === "A") && startY >= 18 &&
        Math.abs(startY - endY) < 0.3 && Math.abs(startX - endX) >= 6 &&
        points.every(([, y]) => y <= startY + 0.1) && Math.min(...points.map(([, y]) => y)) < startY - 2.5;
};

const encode = (role: Role, { d, width }: Pick<Part, "d" | "width">) =>
    ROLE_CODES[role] + (width === 2 ? "" : width) + d;

const toPart = (commands: PathCommand[], width: number, isFill: boolean): Part => {
    const d = toShortPath(commands);
    const asLine = createDrawing(encode("line", { d, width }), {});
    const isBody = isFill || isClosed(commands) || isLoop(commands) || isShoulders(commands);
    const body = isBody ? bodyArea(createDrawing(encode("fill", { d, width }), {})) : undefined;
    return { d, width, isFill, body, area: body ?? strokeArea(asLine, asLine.shapes) };
};

/**
 * Convierte un dibujo en un icono compilado, como los de la librería. Decide el papel de cada
 * trazo según cómo se colocan unos sobre otros, y con eso el icono tiene todos los estilos.
 */
export const toIcon = ({ fills, strokes }: Sketch): string => {
    // La misma figura con relleno y borde es una sola
    const borders = new Map(strokes.map(({ d, w }) => [d, w]));
    const parts = [
        ...fills.map((d) => toPart(parsePath(d), borders.get(d) ?? 0, true)),
        ...strokes.filter(({ d }) => !fills.includes(d))
            .flatMap(({ d, w }) => splitPath(parsePath(d)).map((figure) => toPart(figure, w, false))),
    ].filter(({ area }) => area.length);

    const getRole = (part: Part, index: number): Role => {
        const size = measure(part.area);
        const hosts = parts.filter((other, i) => {
            if (i === index || !other.body) return false;
            const otherSize = measure(other.body);
            return otherSize > size * 1.05 || (i < index && otherSize >= size * 0.95);
        });
        const inside = isInside(part.area, union(...hosts.map(({ body }) => body!)));
        if (part.isFill) {
            const isOnFill = hosts.some((host) => host.isFill && isInside(part.area, host.body!));
            return inside && !isOnFill ? "inlay" : "solid";
        }
        if (inside) return "cut";
        return part.body ? "fill" : "line";
    };
    return parts.map((part, i) => encode(getRole(part, i), part)).join("");
};

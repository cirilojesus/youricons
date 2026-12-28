import ClipperLib from "clipper-lib";
import { add, toPolylines, type Point } from "../../utils/geometry.ts";
import { toPixels, toSketch } from "../../utils/handmade.ts";
import { parsePath, type PathCommand } from "../../utils/parseSvg.ts";
import {
    bodyShapes,
    drawInk,
    BUBBLE_GROWTH,
    FRAMES,
    GLARE_ANGLE,
    GLARES,
    isFilledDetail,
    INK_WIDTHS,
    LINE_ONLY_WIDTH,
    pixelAreas,
    placeGlares,
    SHINE_WIDTH,
    SKETCH,
    solidsOf,
    toSteps,
    tubes,
    visible,
    withRole,
    type Drawing,
    type Glare,
    type Shape,
} from "../../core/variants.ts";
import { createDrawing } from "../../core/engine.ts";
import type { Role } from "../../core/icons/types.ts";
import { fitRing } from "./fit.ts";
import { strokeElement, type Contour, type LineStyle } from "./stroke.ts";

export const GRID = 24;
export const SCALE = 40;
/** Las áreas se recortan con más detalle que el de la fuente, para no deformar las curvas. */
const DETAIL = 16;
export const AREA_SCALE = SCALE * DETAIL;

/** "text" es el color del texto; lo demás, un color fijo con su opacidad. */
export type LayerColor = "text" | { rgb: number; opacity: number };

/** Trazado de un glifo, en unidades de la fuente. */
export type Outline = string;

export type Layer = { color: LayerColor; outline: Outline };

/** Un glifo de un solo color, o con varias capas de color. */
export type Part = Outline | Layer[];

/** Lo que necesita un estilo: un glifo delante, si no es el de "outline", y los que hagan falta detrás. */
export type Glyph = { front?: Part; backs?: Part[] };

/** Áreas rellenas, en enteros de `AREA_SCALE` y con el eje Y hacia abajo. */
export type Area = { X: number; Y: number }[][];

const toInt = ([x, y]: Point) => ({ X: Math.round(x * AREA_SCALE), Y: Math.round(y * AREA_SCALE) });

const clip = (operation: number, subject: Area, other: Area): Area => {
    const clipper = new ClipperLib.Clipper();
    clipper.AddPaths(subject, ClipperLib.PolyType.ptSubject, true);
    clipper.AddPaths(other, ClipperLib.PolyType.ptClip, true);
    const result: Area = [];
    const { pftNonZero } = ClipperLib.PolyFillType;
    clipper.Execute(operation, result, pftNonZero, pftNonZero);
    return result;
};

/** Largo de cada recta al aplanar un relleno, en puntos de la cuadrícula. */
const FINE = 0.1;

const isClockwise = (path: Area[number]) =>
    path.reduce((sum, { X, Y }, i) => {
        const next = path[(i + 1) % path.length];
        return sum + X * next.Y - next.X * Y;
    }, 0) > 0;

export const union = (...areas: Area[]) =>
    // Con todas las figuras en el mismo sentido, encimarlas nunca crea huecos
    clip(ClipperLib.ClipType.ctUnion, areas.flat(), []);
export const subtract = (area: Area, holes: Area) => clip(ClipperLib.ClipType.ctDifference, area, holes);

/** Cambia curvas por rectas con un error mucho menor que una unidad de la fuente. */
const flatten = ({ start, segments }: Contour): Area[number] => {
    const points: Point[] = [start];
    for (const segment of segments) {
        const from = points.at(-1)!;
        if (segment.length === 1) {
            points.push(segment[0]);
            continue;
        }
        const [control, to] = segment;
        const bend = Math.hypot(from[0] - 2 * control[0] + to[0], from[1] - 2 * control[1] + to[1]);
        const count = Math.max(1, Math.ceil(Math.sqrt(bend * SCALE * 8)));
        for (let i = 1; i <= count; i++) {
            const t = i / count;
            const s = 1 - t;
            points.push([
                s * s * from[0] + 2 * s * t * control[0] + t * t * to[0],
                s * s * from[1] + 2 * s * t * control[1] + t * t * to[1],
            ]);
        }
    }
    return points.map(toInt);
};

const strokeCommands = (commands: PathCommand[], width: number, style: LineStyle = "round") =>
    strokeElement({ type: "path", commands }, width, style);

const styleOf = ({ line }: Drawing): LineStyle =>
    line.strokeLinejoin === "miter" ? "sharp" : "round";

export const strokeArea = (drawing: Drawing, shapes: Shape[], width = drawing.width): Area =>
    // Cada trazo por separado: el hueco de un círculo no debe anular otra línea
    union(...shapes.filter(({ scale }) => scale > 0).map(({ commands, scale }) =>
        union(strokeCommands(commands, width * scale, styleOf(drawing)).map(flatten))));

const fillArea = (shapes: Shape[]): Area =>
    // Cada figura por separado, para respetar los huecos que tenga
    union(...shapes.map(({ commands }) =>
        union(toPolylines(commands, FINE).map(({ points }) => points.map(toInt)))));

const close = (shape: Shape): Shape =>
    shape.commands.at(-1)?.type === "Z"
        ? shape
        : { ...shape, commands: [...shape.commands, { type: "Z" }] };

/** Figuras rellenas, con su borde. */
const filledArea = (drawing: Drawing, shapes: Shape[], width = drawing.width): Area =>
    union(fillArea(shapes), strokeArea(drawing, shapes.map(close), width));

/** Lo que recorta un detalle: su trazo o, si no tiene, su interior. */
export const detailArea = (drawing: Drawing, shapes: Shape[]): Area =>
    union(
        strokeArea(drawing, shapes),
        fillArea(shapes.filter(isFilledDetail)),
    );

export const bodyArea = (drawing: Drawing, width = drawing.width, erasers: Role[] = ["gap"]): Area => {
    const lineWidth = bodyShapes(drawing).length ? width : width * LINE_ONLY_WIDTH;
    return toSteps(drawing.shapes, erasers).reduce<Area>((area, { shapes, eraser }) => {
        const step = { ...drawing, shapes };
        const painted = union(
            area,
            filledArea(drawing, bodyShapes(step), width),
            strokeArea(drawing, withRole(step, "line"), lineWidth),
        );
        return eraser ? subtract(painted, detailArea(drawing, [eraser])) : painted;
    }, []);
};

/** Los rellenos fijos, que se ven igual en los estilos de línea. */
const solidsArea = (drawing: Drawing): Area => bodyArea(solidsOf(drawing), drawing.width, ["hole", "gap"]);

/** El área que barre al moverse en diagonal, de `from` a `depth`. `from` evita que asome por el borde del frente. */
export const extrude = (area: Area, depth: number, from = 0): Area => {
    const [near, far] = [from, depth].map((distance) => Math.round(distance * AREA_SCALE));
    const move = ({ X, Y }: Area[number][number], shift: number) => ({ X: X + shift, Y: Y + shift });
    return union(
        ...[near, far].map((shift) => area.map((path) => path.map((point) => move(point, shift)))),
        // Cada borde deja a su paso un paralelogramo
        area.flatMap((path) => path.map((point, i) => {
            const next = path[(i + 1) % path.length];
            const side = [move(point, near), move(next, near), move(next, far), move(point, far)];
            return isClockwise(side) ? side : side.reverse();
        })),
    );
};

/** Los reflejos; `grow` los agranda para que no asome un borde entre capas. */
export const glareArea = (drawing: Drawing, glare: Glare, grow = 0): Area => {
    const angle = (GLARE_ANGLE * Math.PI) / 180;
    return placeGlares(drawing, glare).map(({ rx, ry, center }) => Array.from({ length: 48 }, (_, i) => {
        const t = (i / 48) * 2 * Math.PI;
        const x = Math.cos(t) * (rx + grow);
        const y = Math.sin(t) * (ry + grow);
        return toInt(add(center, [
            x * Math.cos(angle) - y * Math.sin(angle),
            x * Math.sin(angle) + y * Math.cos(angle),
        ]));
    }));
};

export type Frame = { scale: number; shift: number };
export const FULL: Frame = { scale: 1, shift: 0 };

/** Cuánto se puede separar una curva del dibujo, en unidades de la fuente: 40 son un punto de la cuadrícula. */
const PRECISE = 0.5;
/** En un trazo a mano no se nota y pesa bastante menos. */
const LOOSE = 1;
/** En los estilos a mano, el pulso disimula una curva menos exacta, y la fuente pesa bastante menos. */
const HANDMADE = 3;

/** Al formato de la fuente: curvas, enteros y eje Y hacia arriba. */
export const fromArea = (area: Area, { scale, shift } = FULL, tolerance = PRECISE): Outline =>
    area.map((path) => fitRing(path.map(({ X, Y }): Point => [
        (X * scale) / DETAIL + shift * SCALE,
        GRID * SCALE - ((Y * scale) / DETAIL + shift * SCALE),
    ]), tolerance)).join("");

export const outline = (
    drawing: Drawing,
    width = drawing.width,
    frame = FULL,
    isTubes = false,
): Outline => {
    const shapes = isTubes ? tubes(drawing) : visible(drawing);
    const solids = isTubes ? [] : solidsArea(drawing);
    return fromArea(union(solids, strokeArea(drawing, shapes, width)), frame);
};

/** Lo que hay que añadir a un estilo hecho a mano para que tenga los rellenos fijos. */
export const withSolids = (drawing: Drawing, handmade: () => Area): Outline =>
    fromArea(union(handmade(), solidsArea(drawing)), FULL, HANDMADE);

/** El mismo dibujo con más grosor, para que al encogerlo quede como estaba. */
export const thicken = (drawing: Drawing, { scale }: Frame): Drawing =>
    ({ ...drawing, width: drawing.width / scale });

export const solidArea = (drawing: Drawing): Area =>
    subtract(bodyArea(drawing, drawing.width, ["hole", "gap"]), union(
        detailArea(drawing, withRole(drawing, "cut", "inlay")),
        strokeArea(drawing, withRole(drawing, "shine"), drawing.width * SHINE_WIDTH),
    ));

export const WHITE = 0xffffff;
export const BLACK = 0x000000;
/** La luz y la sombra que el SVG pone sobre el color del icono. */
export const GLARE_OPACITY = 0.9;
export const SIDE_SHADE = 0.45;

/** Los detalles de "bubble" y "3d" son huecos que lo atraviesan todo. */
export const openDetails = (drawing: Drawing, area: Area): Area => {
    const details = detailArea(drawing, withRole(drawing, "cut", "inlay"));
    return details.length ? subtract(area, details) : area;
};
export const openBody = (drawing: Drawing, width = drawing.width): Area => bodyArea(drawing, width, ["hole", "gap"]);

/** Cuerpo con reflejo. El frente lleva su hueco y el color asoma desde el glifo de atrás. */
const glossy = (drawing: Drawing, face: Area, glare: Glare, frame: Frame, base: Layer[] = []): Glyph => {
    const holes = glareArea(drawing, glare);
    const layers: Layer[] = [
        ...base,
        { color: "text", outline: fromArea(glareArea(drawing, glare, 0.45), frame) },
        { color: { rgb: WHITE, opacity: GLARE_OPACITY }, outline: fromArea(glareArea(drawing, glare, 0.1), frame) },
    ];
    return { front: fromArea(holes.length ? subtract(face, holes) : face, frame), backs: [layers] };
};

export const sketchArea = (drawing: Drawing): Area =>
    union(strokeCommands(
        parsePath(toSketch(visible(drawing).map(({ commands }) => commands), drawing.icon)),
        drawing.width * SKETCH.width,
    ).map(flatten));

/** La sombra de "shadow". Es suave: no necesita curvas tan exactas. */
export const shadowOf = (thick: Drawing): Outline =>
    fromArea(extrude(union(
        strokeArea(thick, visible(thick)),
        filledArea(thick, withRole(thick, "solid", "inlay")),
    ), FRAMES.shadow.depth), FRAMES.shadow, LOOSE);

/** Si en "neon" se dibuja distinto que su contorno. */
export const hasOwnTubes = (icon: string) =>
    withRole(createDrawing(icon, {}), "solid", "hole", "inlay").length > 0;

/** Cómo se dibuja cada estilo en la fuente, para la web. "gradient" es "solid" coloreado con CSS. */
export const GLYPHS = {
    outline: (drawing: Drawing): Glyph => ({ front: outline(drawing) }),

    solid: (drawing: Drawing): Glyph => ({ front: fromArea(solidArea(drawing)) }),

    // Delante va el glifo de "outline": lo pone el CSS
    duotone: (drawing: Drawing): Glyph => ({
        backs: [fromArea(bodyArea({
            ...drawing,
            // Solo el interior: el borde lo ponen las líneas
            shapes: withRole(drawing, "fill", "area", "gap")
                .map((shape) => (shape.role === "gap" ? shape : { ...shape, scale: 0 })),
        }))],
    }),

    pixel: (drawing: Drawing): Glyph => {
        const d = toPixels(
            visible(drawing).map((shape) => shape.commands),
            drawing.width,
            pixelAreas(drawing),
        );
        return {
            front: fromArea(union(toPolylines(parsePath(d)).map(({ points }) => points.map(toInt)))),
        };
    },

    // Un solo trazo: el segundo lo repite el CSS
    sketch: (drawing: Drawing): Glyph => ({ front: withSolids(drawing, () => sketchArea(drawing)) }),

    ink: (drawing: Drawing): Glyph => {
        const passes = drawInk(drawing).map((d, i) => strokeCommands(parsePath(d), drawing.width * INK_WIDTHS[i]).map(flatten));
        return { front: withSolids(drawing, () => union(...passes.map((pass) => union(pass)))) };
    },

    bubble: (drawing: Drawing): Glyph =>
        glossy(drawing, openDetails(drawing, openBody(drawing, drawing.width + BUBBLE_GROWTH)), GLARES.bubble, FULL),

    // Delante va el contorno, encogido con CSS
    shadow: (drawing: Drawing): Glyph => {
        const thick = thicken(drawing, FRAMES.shadow);
        return { backs: [shadowOf(thick)] };
    },

    "3d": (drawing: Drawing): Glyph => {
        const frame = FRAMES["3d"];
        const thick = thicken(drawing, frame);
        const face = openBody(thick);
        const side = fromArea(openDetails(thick, extrude(face, frame.depth, 0.5)), frame, LOOSE);
        return glossy(thick, openDetails(thick, face), GLARES["3d"], frame, [
            { color: "text", outline: side },
            { color: { rgb: BLACK, opacity: SIDE_SHADE }, outline: side },
        ]);
    },

    // El tubo y su luz los pone el CSS sobre el contorno. Aquí van solo los iconos con rellenos, que en neón son tubos
    neon: (drawing: Drawing): Glyph => ({ front: outline(drawing, drawing.width, FULL, true) }),
};

export type GlyphVariant = keyof typeof GLYPHS;

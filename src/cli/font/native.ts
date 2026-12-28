import type { Point } from "../../utils/geometry.ts";
import {
    BUBBLE_GROWTH,
    FRAMES,
    GLARES,
    NEON_CORE,
    NEON_HALOS,
    NEON_TUBE,
    SHADES,
    SKETCH,
    tubes,
    type Drawing,
    type Glare,
    type Shade,
} from "../../core/variants.ts";
import {
    AREA_SCALE,
    BLACK,
    extrude,
    fromArea,
    FULL,
    GLARE_OPACITY,
    glareArea,
    GLYPHS,
    openBody,
    openDetails,
    outline,
    shadowOf,
    sketchArea,
    solidArea,
    strokeArea,
    subtract,
    thicken,
    union,
    WHITE,
    withSolids,
    type Area,
    type Frame,
    type Glyph,
    type Layer,
} from "./glyphs.ts";

/** Cuánto cambia la opacidad de una franja a la siguiente. Menos es más suave y más pesado. */
const FADE_STEP = 0.04;

/** Opacidad de un color en un punto del degradado. */
const opacityAt = (shade: Shade, rgb: number, position: number) => {
    const stops = shade.stops.map(([offset, light, dark]) => [offset, rgb === WHITE ? light : dark] as const);
    const next = stops.findIndex(([offset]) => offset > position);
    if (next === 0) return stops[0][1];
    if (next === -1) return stops.at(-1)![1];
    const [from, a] = stops[next - 1];
    const [to, b] = stops[next];
    return a + ((b - a) * (position - from)) / (to - from);
};

/** El lado del plano donde el degradado va de `from` a `to`. */
const strip = ([start, end]: [Point, Point], from: number, to: number): Area => {
    const axis: Point = [end[0] - start[0], end[1] - start[1]];
    const size = Math.hypot(...axis);
    const side: Point = [(-axis[1] / size) * 60, (axis[0] / size) * 60];
    const at = (t: number, way: number) => ({
        X: Math.round((start[0] + axis[0] * t + side[0] * way) * AREA_SCALE),
        Y: Math.round((start[1] + axis[1] * t + side[1] * way) * AREA_SCALE),
    });
    return [[at(from, 1), at(from, -1), at(to, -1), at(to, 1)]];
};

/**
 * Las fuentes de color no tienen degradados que funcionen en Android y iOS. Se imitan con
 * franjas casi transparentes, cada una dentro de la anterior para que no se noten las uniones.
 */
const fade = (area: Area, shade: Shade, rgb: number, frame: Frame): Layer[] => {
    const positions = Array.from({ length: 401 }, (_, i) => i / 400);
    const opacities = positions.map((position) => opacityAt(shade, rgb, position));
    const max = Math.max(...opacities);
    const count = Math.ceil(max / FADE_STEP);

    return Array.from({ length: count }, (_, i): Layer => {
        const level = ((i + 0.5) * max) / count;
        // Puede haber varios tramos: la sombra está bajo el reflejo y también al final
        const isIn = (j: number) => opacities[j] >= level;
        const starts = positions.filter((_, j) => isIn(j) && !isIn(j - 1));
        const ends = positions.filter((_, j) => isIn(j) && !isIn(j + 1));
        const region = starts.flatMap((start, j) =>
            // Los extremos siguen hasta fuera del icono
            strip(shade.line, start === 0 ? -3 : start, ends[j] === 1 ? 4 : ends[j]));
        const before = (i * max) / count;
        const after = ((i + 1) * max) / count;
        return {
            color: { rgb, opacity: 1 - (1 - after) / (1 - before) },
            outline: fromArea(subtract(area, subtract(area, region)), frame),
        };
    });
};

const shaded = (area: Area, shade: Shade, frame = FULL): Layer[] => [
    { color: "text", outline: fromArea(area, frame) },
    ...fade(area, shade, WHITE, frame),
    ...fade(area, shade, BLACK, frame),
];

const glossy = (drawing: Drawing, face: Area, shade: Shade, glare: Glare, frame = FULL): Layer[] => [
    ...shaded(face, shade, frame),
    { color: { rgb: WHITE, opacity: GLARE_OPACITY }, outline: fromArea(glareArea(drawing, glare), frame) },
];

/**
 * React Native no tiene los efectos de CSS que usa la web, así que aquí los colores van
 * dentro de los glifos. Los estilos de un solo color son los mismos.
 */
export const NATIVE_GLYPHS = {
    ...GLYPHS,

    // Cada icono sale de una sola fuente
    duotone: (drawing: Drawing): Glyph => ({ ...GLYPHS.duotone(drawing), front: outline(drawing) }),

    bubble: (drawing: Drawing): Glyph => ({
        front: glossy(drawing, openDetails(drawing, openBody(drawing, drawing.width + BUBBLE_GROWTH)), SHADES.bubble, GLARES.bubble),
    }),

    "3d": (drawing: Drawing): Glyph => {
        const frame = FRAMES["3d"];
        const thick = thicken(drawing, frame);
        const face = openBody(thick);
        return {
            front: glossy(thick, openDetails(thick, face), SHADES["3d"], GLARES["3d"], frame),
            backs: [fromArea(openDetails(thick, extrude(face, frame.depth, 0.5)), frame)],
        };
    },

    sketch: (drawing: Drawing): Glyph => ({
        front: withSolids(drawing, () => {
            const line = sketchArea(drawing);
            const { angle, shift: [x, y] } = SKETCH;
            const [cos, sin] = [Math.cos((angle * Math.PI) / 180), Math.sin((angle * Math.PI) / 180)];
            const center = 12 * AREA_SCALE;
            return union(line, line.map((path) => path.map(({ X, Y }) => ({
                X: Math.round((X - center) * cos - (Y - center) * sin + center + x * AREA_SCALE),
                Y: Math.round((X - center) * sin + (Y - center) * cos + center + y * AREA_SCALE),
            }))));
        }),
    }),

    shadow: (drawing: Drawing): Glyph => {
        const thick = thicken(drawing, FRAMES.shadow);
        return { front: outline(thick, thick.width, FRAMES.shadow), backs: [shadowOf(thick)] };
    },

    // Delante, el centro blanco. Detrás, el tubo y, desde el más ancho, los halos
    neon: (drawing: Drawing): Glyph => {
        const frame = FRAMES.neon;
        const thick = thicken(drawing, frame);
        const halo = { ...thick, line: { strokeLinecap: "round", strokeLinejoin: "round" } as const };
        return {
            front: outline(thick, thick.width * NEON_CORE, frame, true),
            backs: [
                outline(thick, thick.width * NEON_TUBE, frame, true),
                ...NEON_HALOS.map(({ width }) =>
                    fromArea(union(strokeArea(halo, tubes(halo), thick.width + width)), frame)),
            ],
        };
    },

    gradient: (drawing: Drawing): Glyph => ({
        front: shaded(solidArea(drawing), SHADES.gradient),
    }),
} satisfies Record<string, (drawing: Drawing) => Glyph>;

export type NativeVariant = keyof typeof NATIVE_GLYPHS;

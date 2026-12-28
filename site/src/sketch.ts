import type { Sketch } from "./toIcon.ts";

const PATH = /^[-+\s\d.,aAcCeEhHlLmMqQsStTvVzZ]+$/;
const isPath = (d: unknown): d is string => typeof d === "string" && d.length < 20_000 && PATH.test(d);

/** Solo deja pasar datos de path y grosores: nada de etiquetas ni atributos. */
export const cleanSketch = ({ fills, strokes }: { fills?: unknown; strokes?: unknown }): Sketch => ({
    fills: (Array.isArray(fills) ? fills : []).filter(isPath),
    strokes: (Array.isArray(strokes) ? strokes : [])
        .filter((stroke) => isPath(stroke?.d))
        .map(({ d, w }) => ({ d, w: Math.min(6, Math.max(0.25, Number(w) || 2)) })),
});

/** El dibujo tal como se subió, sin estilos: no necesita cargar nada más. */
export const sketchToSvg = (value: { fills?: unknown; strokes?: unknown }, size: number) => {
    const { fills, strokes } = cleanSketch(value);
    return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" aria-hidden="true">` +
        fills.map((d) => `<path fill="currentColor" d="${d}"/>`).join("") +
        strokes.map(({ d, w }) => `<path stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`).join("") +
        "</svg>";
};

/** Un icono compilado que llega de la base de datos: nada que no sea un papel, un grosor y un path. */
export const isCompiledIcon = (icon: unknown): icon is string =>
    typeof icon === "string" && /^(?:[bfgiknorw][\d.]*M[-\s\d.,aAcCehHlLmMqQsStTvVzZ]+)+$/.test(icon);

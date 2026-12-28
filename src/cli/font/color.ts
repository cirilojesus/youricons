import type { LayerColor } from "./glyphs.ts";

const TEXT_COLOR = 0xffff;

export type ColorGlyph = { glyphId: number; layers: { glyphId: number; color: LayerColor }[] };

/** Azul, verde, rojo y opacidad, como los guarda la fuente. */
const toBytes = ({ rgb, opacity }: Exclude<LayerColor, "text">) =>
    [rgb & 255, (rgb >> 8) & 255, rgb >> 16, Math.round(opacity * 255)];

const toPalette = (glyphs: ColorGlyph[]) => [...new Set(
    glyphs.flatMap(({ layers }) => layers)
        .flatMap(({ color }) => (color === "text" ? [] : [toBytes(color).join()])),
)];

/** Qué capas, y de qué color, forman cada glifo. */
export const createColr = (glyphs: ColorGlyph[]) => {
    const palette = toPalette(glyphs);
    // Los navegadores buscan aquí por número de glifo: deben ir en orden
    const sorted = [...glyphs].sort((a, b) => a.glyphId - b.glyphId);
    const layers = sorted.flatMap((glyph) => glyph.layers);
    const buffer = Buffer.alloc(14 + sorted.length * 6 + layers.length * 4);
    buffer.writeUInt16BE(sorted.length, 2);
    buffer.writeUInt32BE(14, 4);
    buffer.writeUInt32BE(14 + sorted.length * 6, 8);
    buffer.writeUInt16BE(layers.length, 12);

    let first = 0;
    sorted.forEach((glyph, i) => {
        buffer.writeUInt16BE(glyph.glyphId, 14 + i * 6);
        buffer.writeUInt16BE(first, 16 + i * 6);
        buffer.writeUInt16BE(glyph.layers.length, 18 + i * 6);
        first += glyph.layers.length;
    });
    layers.forEach(({ glyphId, color }, i) => {
        const offset = 14 + sorted.length * 6 + i * 4;
        buffer.writeUInt16BE(glyphId, offset);
        buffer.writeUInt16BE(color === "text" ? TEXT_COLOR : palette.indexOf(toBytes(color).join()), offset + 2);
    });
    return buffer;
};

/** Los colores que usan las capas. */
export const createCpal = (glyphs: ColorGlyph[]) => {
    const palette = toPalette(glyphs);
    const header = Buffer.alloc(14);
    header.writeUInt16BE(palette.length, 2);
    header.writeUInt16BE(1, 4);
    header.writeUInt16BE(palette.length, 6);
    header.writeUInt32BE(14, 8);
    return Buffer.concat([header, Buffer.from(palette.flatMap((color) => color.split(",").map(Number)))]);
};

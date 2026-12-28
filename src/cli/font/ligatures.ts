/** Lo que se escribe para que salga un icono, y su glifo. */
export type Ligature = { text: string; glyphId: number };

/** Los estilos que son un solo glifo, sin nada detrás: se pueden escribir como texto. */
export const TEXT_VARIANTS = ["outline", "solid", "pixel", "sketch", "ink"] as const;

/** Las letras con las que se escriben los nombres. */
export const LETTERS = "abcdefghijklmnopqrstuvwxyz0123456789-";

const u16 = (...values: number[]) => {
    const buffer = Buffer.alloc(values.length * 2);
    values.forEach((value, i) => buffer.writeUInt16BE(value, i * 2));
    return buffer;
};
const u32 = (value: number) => {
    const buffer = Buffer.alloc(4);
    buffer.writeUInt32BE(value);
    return buffer;
};

/** Pone delante de los bloques sus posiciones, contadas desde el principio de la cabecera. */
const withOffsets = (header: number[], blocks: Buffer[]) => {
    let offset = (header.length + blocks.length) * 2;
    const offsets = blocks.map((block) => (offset += block.length) - block.length);
    return Buffer.concat([u16(...header, ...offsets), ...blocks]);
};

/** La tabla "GSUB": convierte el nombre de un icono, escrito como texto, en su dibujo. */
export const createGsub = (ligatures: Ligature[], letterIds: Map<string, number>) => {
    const byLetter = new Map<string, Ligature[]>();
    // Gana la primera que coincide: "arrow-left" tiene que ir antes que "arrow"
    for (const ligature of [...ligatures].sort((a, b) => b.text.length - a.text.length)) {
        const letter = ligature.text[0];
        byLetter.set(letter, [...(byLetter.get(letter) ?? []), ligature]);
    }
    // Una parte por letra inicial, en orden, para que las posiciones quepan en 16 bits
    const parts = [...byLetter].map(([letter, list]) => {
        const set = withOffsets([list.length], list.map(({ text, glyphId }) =>
            u16(glyphId, text.length, ...[...text].slice(1).map((other) => letterIds.get(other)!))));
        const coverage = u16(1, 1, letterIds.get(letter)!);
        return Buffer.concat([u16(1, 8, 1, 8 + coverage.length), coverage, set]);
    });

    // Cada parte se señala con una posición de 32 bits (tipo 7), contada desde la propia señal
    const POINTER = 8;
    let offset = parts.length * POINTER;
    const pointers = parts.map((part, i) => {
        const pointer = Buffer.concat([u16(1, 4), u32(offset - i * POINTER)]);
        offset += part.length;
        return pointer;
    });
    const lookup = Buffer.concat([withOffsets([7, 0, parts.length], pointers), ...parts]);

    const language = u16(4, 0, 0, 0xffff, 1, 0);
    const scripts = Buffer.concat([
        u16(2), Buffer.from("DFLT"), u16(14), Buffer.from("latn"), u16(14), language,
    ]);
    const features = Buffer.concat([u16(1), Buffer.from("liga"), u16(8), u16(0, 1, 0)]);
    const lookups = withOffsets([1], [lookup]);
    return withOffsets([1, 0], [scripts, features, lookups]);
};

import { brotliCompressSync, constants } from "node:zlib";
import type { FontPoint } from "./ttf.ts";

// El orden importa: cada etiqueta conocida se guarda con su posición en esta lista
const KNOWN_TAGS = ["cmap", "head", "hhea", "hmtx", "maxp", "name", "OS/2", "post", "cvt ", "fpgm", "glyf", "loca"];
const UNKNOWN_TAG = 63;

/** Un entero en grupos de 7 bits. */
const toBase128 = (value: number) => {
    const bytes = [value & 127];
    while ((value = Math.floor(value / 128)) > 0) bytes.unshift((value & 127) | 128);
    return Buffer.from(bytes);
};

/** Un entero que casi siempre cabe en un byte. */
const toShort = (value: number) => {
    if (value < 253) return [value];
    if (value < 506) return [255, value - 253];
    if (value < 762) return [254, value - 506];
    return [253, value >> 8, value & 255];
};

/** Cuánto se mueve un punto respecto al anterior: un byte que dice cómo leerlo y de 1 a 4 más. */
const toTriplet = (dx: number, dy: number, isOnCurve: boolean): [flag: number, bytes: number[]] => {
    const [x, y] = [Math.abs(dx), Math.abs(dy)];
    const [right, up] = [dx > 0 ? 1 : 0, dy > 0 ? 1 : 0];
    const base = isOnCurve ? 0 : 128;
    const signs = right + 2 * up;
    if (x === 0 && y < 1280) return [base + ((y & 0xf00) >> 7) + up, [y & 255]];
    if (y === 0 && x < 1280) return [base + 10 + ((x & 0xf00) >> 7) + right, [x & 255]];
    if (x < 65 && y < 65) {
        return [base + 20 + ((x - 1) & 0x30) + (((y - 1) & 0x30) >> 2) + signs, [(((x - 1) & 15) << 4) | ((y - 1) & 15)]];
    }
    if (x < 769 && y < 769) {
        return [base + 84 + 12 * ((x - 1) >> 8) + 4 * ((y - 1) >> 8) + signs, [(x - 1) & 255, (y - 1) & 255]];
    }
    if (x < 4096 && y < 4096) return [base + 120 + signs, [x >> 4, ((x & 15) << 4) | (y >> 8), y & 255]];
    return [base + 124 + signs, [x >> 8, x & 255, y >> 8, y & 255]];
};

/** La tabla "glyf" ordenada como pide WOFF2, con lo parecido junto, para que se comprima mejor. */
const transformGlyphs = (glyphs: FontPoint[][][], indexFormat: number) => {
    const counts = Buffer.alloc(glyphs.length * 2);
    const sizes: number[] = [];
    const flags: number[] = [];
    const moves: number[] = [];
    glyphs.forEach((contours, i) => {
        counts.writeUInt16BE(contours.length, i * 2);
        if (contours.length === 0) return;
        let [x, y] = [0, 0];
        for (const contour of contours) {
            for (const byte of toShort(contour.length)) sizes.push(byte);
            for (const point of contour) {
                const [flag, bytes] = toTriplet(point.x - x, point.y - y, point.isOnCurve);
                flags.push(flag);
                for (const byte of bytes) moves.push(byte);
                [x, y] = [point.x, point.y];
            }
        }
        // Sin instrucciones
        moves.push(0);
    });
    // Ningún glifo guarda su caja: sale de sus puntos
    const boxes = Buffer.alloc(((glyphs.length + 31) >> 5) << 2);
    const streams = [counts, Buffer.from(sizes), Buffer.from(flags), Buffer.from(moves), Buffer.alloc(0), boxes, Buffer.alloc(0)];
    const header = Buffer.alloc(8 + streams.length * 4);
    header.writeUInt16BE(glyphs.length, 4);
    header.writeUInt16BE(indexFormat, 6);
    streams.forEach((stream, i) => header.writeUInt32BE(stream.length, 8 + i * 4));
    return Buffer.concat([header, ...streams]);
};

/** Comprime las tablas de una fuente TrueType en un archivo .woff2. */
export const toWoff2File = (tables: Map<string, Buffer>, contours: FontPoint[][][]): Buffer => {
    const transformed = new Map([
        ["glyf", transformGlyphs(contours, tables.get("head")!.readUInt16BE(50))],
        // Se reconstruye a partir de "glyf"
        ["loca", Buffer.alloc(0)],
    ]);
    // "loca" tiene que ir justo detrás de "glyf"
    const ordered = [...tables].filter(([tag]) => !transformed.has(tag));
    ordered.push(["glyf", tables.get("glyf")!], ["loca", tables.get("loca")!]);
    const directory = ordered.map(([tag, table]) => {
        const known = KNOWN_TAGS.indexOf(tag);
        const body = transformed.get(tag);
        return Buffer.concat([
            Buffer.from([known < 0 ? UNKNOWN_TAG : known]),
            Buffer.from(known < 0 ? tag : "", "latin1"),
            toBase128(table.length),
            ...(body ? [toBase128(body.length)] : []),
        ]);
    });
    const data = brotliCompressSync(Buffer.concat(ordered.map(([tag, table]) => transformed.get(tag) ?? table)), {
        params: {
            [constants.BROTLI_PARAM_MODE]: constants.BROTLI_MODE_FONT,
            [constants.BROTLI_PARAM_QUALITY]: constants.BROTLI_MAX_QUALITY,
        },
    });
    const fontSize = [...tables.values()]
        .reduce((size, table) => size + Math.ceil(table.length / 4) * 4, 12 + tables.size * 16);

    const header = Buffer.alloc(48);
    const body = Buffer.concat([header, ...directory, data]);
    const file = Buffer.concat([body, Buffer.alloc((4 - (body.length % 4)) % 4)]);
    file.write("wOF2", 0, "latin1");
    file.writeUInt32BE(0x10000, 4);
    file.writeUInt32BE(file.length, 8);
    file.writeUInt16BE(tables.size, 12);
    file.writeUInt32BE(fontSize, 16);
    file.writeUInt32BE(data.length, 20);
    file.writeUInt16BE(1, 24);
    return file;
};

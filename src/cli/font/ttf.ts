import { createColr, createCpal, type ColorGlyph } from "./color.ts";
import { createGsub, LETTERS, type Ligature } from "./ligatures.ts";

/** Un glifo: sus códigos de Unicode, si se puede escribir, y su trazado con el eje Y hacia arriba. */
export type FontGlyph = { code?: number; outline: string };

export type FontPoint = { x: number; y: number; isOnCurve: boolean };

const u16 = (...values: number[]) => {
    const buffer = Buffer.alloc(values.length * 2);
    values.forEach((value, i) => buffer.writeUInt16BE(value & 0xffff, i * 2));
    return buffer;
};
const u32 = (...values: number[]) => {
    const buffer = Buffer.alloc(values.length * 4);
    values.forEach((value, i) => buffer.writeUInt32BE(value >>> 0, i * 4));
    return buffer;
};
const pad = (buffer: Buffer) => Buffer.concat([buffer, Buffer.alloc((4 - (buffer.length % 4)) % 4)]);

const checksum = (buffer: Buffer) => {
    let sum = 0;
    for (let i = 0; i < buffer.length; i += 4) sum = (sum + buffer.readUInt32BE(i)) >>> 0;
    return sum;
};

/** Para las tablas que se buscan por mitades: la mayor potencia de 2 que cabe, y lo que falta. */
const searchFields = (count: number, size: number) => {
    const power = Math.floor(Math.log2(count));
    return [2 ** power * size, power, (count - 2 ** power) * size];
};

/** Los contornos de un trazado hecho solo con M, L, Q y Z, y números enteros. */
const toContours = (outline: string): FontPoint[][] =>
    outline.split("M").slice(1).map((contour) => {
        const points: FontPoint[] = [];
        for (const [, type, text] of `L${contour}`.matchAll(/([LQ])([^LQZ]*)/g)) {
            const values = text.trim().split(/[\s,]+/).map(Number);
            for (let i = 0; i < values.length; i += 2) {
                const isOnCurve = type === "L" || i % 4 === 2;
                points.push({ x: values[i], y: values[i + 1], isOnCurve });
            }
        }
        const [first, last] = [points[0], points.at(-1)!];
        // El contorno ya se cierra solo
        if (points.length > 1 && last.isOnCurve && last.x === first.x && last.y === first.y) points.pop();
        // Entre dos puntos de control, el de en medio se sobrentiende
        return points.filter(({ x, y, isOnCurve }, i) => {
            if (!isOnCurve || i === 0) return true;
            const [before, after] = [points[i - 1], points[(i + 1) % points.length]];
            return before.isOnCurve || after.isOnCurve ||
                Math.abs(before.x + after.x - 2 * x) > 1 || Math.abs(before.y + after.y - 2 * y) > 1;
        });
    }).filter((points) => points.length > 1);

const ON_CURVE = 1;
const REPEAT = 8;

/** Un glifo de la tabla "glyf", con las coordenadas en el menor número de bytes. */
const createGlyph = (contours: FontPoint[][]) => {
    const points = contours.flat();
    if (points.length === 0) return { data: Buffer.alloc(0), left: 0, box: [0, 0, 0, 0], points: 0, contours: 0 };

    const xs = points.map(({ x }) => x);
    const ys = points.map(({ y }) => y);
    const min = (values: number[]) => values.reduce((a, b) => Math.min(a, b));
    const max = (values: number[]) => values.reduce((a, b) => Math.max(a, b));
    const box = [min(xs), min(ys), max(xs), max(ys)];

    const flags: number[] = points.map(({ isOnCurve }) => (isOnCurve ? ON_CURVE : 0));
    const encode = (values: number[], shortFlag: number, sameFlag: number) => {
        const bytes: number[] = [];
        values.forEach((value, i) => {
            const delta = value - (values[i - 1] ?? 0);
            if (delta === 0) {
                flags[i] |= sameFlag;
            } else if (Math.abs(delta) < 256) {
                flags[i] |= shortFlag | (delta > 0 ? sameFlag : 0);
                bytes.push(Math.abs(delta));
            } else {
                bytes.push((delta >> 8) & 255, delta & 255);
            }
        });
        return bytes;
    };
    const xBytes = encode(xs, 2, 16);
    const yBytes = encode(ys, 4, 32);

    const flagBytes: number[] = [];
    for (let i = 0; i < flags.length;) {
        let repeats = 0;
        while (repeats < 255 && flags[i + repeats + 1] === flags[i]) repeats++;
        if (repeats > 1) flagBytes.push(flags[i] | REPEAT, repeats);
        else flagBytes.push(...Array<number>(repeats + 1).fill(flags[i]));
        i += repeats + 1;
    }

    let end = -1;
    const ends = contours.map((contour) => (end += contour.length));
    const data = pad(Buffer.concat([
        u16(contours.length, ...box, ...ends, 0),
        Buffer.from([...flagBytes, ...xBytes, ...yBytes]),
    ]));
    return { data, left: box[0], box, points: points.length, contours: contours.length };
};

type Mapping = { code: number; id: number };

/** Une los códigos seguidos que apuntan a glifos seguidos. */
const toRanges = (mappings: Mapping[]) => {
    const ranges: { start: number; end: number; id: number }[] = [];
    for (const { code, id } of [...mappings].sort((a, b) => a.code - b.code)) {
        const last = ranges.at(-1);
        if (last && code === last.end + 1 && id === last.id + code - last.start) last.end = code;
        else ranges.push({ start: code, end: code, id });
    }
    return ranges;
};

const createCmap = (mappings: Mapping[]) => {
    const all = toRanges(mappings);
    const long = Buffer.concat([
        u16(12, 0), u32(16 + all.length * 12, 0, all.length),
        ...all.map(({ start, end, id }) => u32(start, end, id)),
    ]);
    // Hay sistemas que solo leen la tabla corta, que no llega a los códigos de los glifos de atrás
    const basic = [...toRanges(mappings.filter(({ code }) => code < 0xffff)), { start: 0xffff, end: 0xffff, id: 0 }];
    const short = Buffer.concat([
        u16(4, 16 + basic.length * 8, 0, basic.length * 2, ...searchFields(basic.length, 2)),
        u16(...basic.map(({ end }) => end), 0),
        u16(...basic.map(({ start }) => start)),
        u16(...basic.map(({ start, id }) => id - start)),
        u16(...basic.map(() => 0)),
    ]);
    const header = 4 + 3 * 8;
    return Buffer.concat([
        u16(0, 3),
        u16(0, 3), u32(header),
        u16(3, 1), u32(header),
        u16(3, 10), u32(header + short.length),
        short,
        long,
    ]);
};

const createName = (family: string) => {
    const texts: [id: number, text: string][] = [
        [1, family], [2, "Regular"], [3, family], [4, family], [5, "Version 1.0"], [6, family],
    ];
    const bodies = texts.map(([, text]) => Buffer.from(text, "utf16le").swap16());
    let offset = 0;
    const records = texts.map(([id], i) => {
        const record = u16(3, 1, 0x409, id, bodies[i].length, offset);
        offset += bodies[i].length;
        return record;
    });
    return Buffer.concat([u16(0, texts.length, 6 + texts.length * 12), ...records, ...bodies]);
};

/** Una fuente TrueType en la que todos los glifos miden lo mismo: `em` por `em`. */
export const createTtf = (
    family: string,
    em: number,
    glyphs: FontGlyph[],
    colorGlyphs: ColorGlyph[],
    ligatures: Ligature[] = [],
): { tables: Map<string, Buffer>; contours: FontPoint[][][] } => {
    // Las letras no se ven: solo sirven para escribir el nombre de un icono
    const letterIds = new Map<string, number>();
    if (ligatures.length) {
        glyphs = [...glyphs, ...[...LETTERS].map((letter, i) => {
            letterIds.set(letter, glyphs.length + 1 + i);
            return { code: letter.charCodeAt(0), outline: "" };
        })];
    }
    // El primero es el de "carácter desconocido", vacío
    const contours = [{ outline: "" }, ...glyphs].map(({ outline }) => toContours(outline));
    const drawn = contours.map(createGlyph);
    const filled = drawn.filter(({ data }) => data.length);
    const mappings = glyphs.flatMap(({ code }, i) => (code === undefined ? [] : [{ code, id: i + 1 }]));

    const offsets = [0];
    for (const { data } of drawn) offsets.push(offsets.at(-1)! + data.length);
    const isShort = offsets.at(-1)! < 0x1c000;

    const largest = (values: number[]) => values.reduce((a, b) => Math.max(a, b), 0);
    const smallest = (values: number[]) => values.reduce((a, b) => Math.min(a, b), em);
    const box = [
        smallest(filled.map((glyph) => glyph.box[0])),
        smallest(filled.map((glyph) => glyph.box[1])),
        largest(filled.map((glyph) => glyph.box[2])),
        largest(filled.map((glyph) => glyph.box[3])),
    ];
    const basicCodes = mappings.map(({ code }) => Math.min(code, 0xffff));

    const tables = new Map<string, Buffer>([
        ["OS/2", Buffer.concat([
            u16(4, em, 400, 5, 0),
            // Subíndices, superíndices y tachado: no se usan en iconos, pero tienen que estar
            u16(em / 2, em / 2, 0, 0, em / 2, em / 2, 0, em / 2, em / 20, em / 4, 0),
            Buffer.alloc(10),
            u32(0, 0, 0, 0),
            Buffer.from("yico", "latin1"),
            u16(0x40, basicCodes.reduce((a, b) => Math.min(a, b), 0xffff), largest(basicCodes)),
            u16(em, 0, 0, em, 0),
            u32(1, 0),
            u16(0, 0, 0, 32, 1),
        ])],
        ["cmap", createCmap(mappings)],
        ["glyf", Buffer.concat(drawn.map(({ data }) => data))],
        ["head", Buffer.concat([
            u32(0x10000, 0x10000, 0, 0x5f0f3cf5), u16(0b1011, em), u32(0, 0, 0, 0),
            u16(...box, 0, 8, 2, isShort ? 0 : 1, 0),
        ])],
        ["hhea", Buffer.concat([
            u32(0x10000),
            u16(
                em, 0, 0, em, smallest(filled.map(({ left }) => left)),
                smallest(filled.map((glyph) => em - glyph.box[2])), box[2], 1, 0, 0, 0, 0, 0, 0, 0, 1,
            ),
        ])],
        // Un solo ancho para todos y, después, solo el margen izquierdo de cada uno
        ["hmtx", u16(em, ...drawn.map(({ left }) => left))],
        ["loca", isShort ? u16(...offsets.map((offset) => offset / 2)) : u32(...offsets)],
        ["maxp", Buffer.concat([
            u32(0x10000),
            u16(
                drawn.length, largest(drawn.map(({ points }) => points)),
                largest(drawn.map(({ contours }) => contours)), 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0,
            ),
        ])],
        ["name", createName(family)],
        ["post", Buffer.concat([u32(0x30000, 0), u16(0, 0), u32(1, 0, 0, 0, 0)])],
    ]);
    if (colorGlyphs.length) {
        tables.set("COLR", createColr(colorGlyphs));
        tables.set("CPAL", createCpal(colorGlyphs));
    }
    if (ligatures.length) tables.set("GSUB", createGsub(ligatures, letterIds));
    return { tables: new Map([...tables].sort(([a], [b]) => (a < b ? -1 : 1))), contours };
};

/** Junta las tablas en un archivo .ttf. */
export const toTtfFile = (tables: Map<string, Buffer>): Buffer => {
    let offset = 12 + tables.size * 16;
    let headOffset = 0;
    const records: Buffer[] = [];
    const bodies: Buffer[] = [];
    for (const [tag, table] of tables) {
        const body = pad(table);
        records.push(Buffer.from(tag, "latin1"), u32(checksum(body), offset, table.length));
        if (tag === "head") headOffset = offset;
        bodies.push(body);
        offset += body.length;
    }
    const file = Buffer.concat([
        u32(0x10000), u16(tables.size, ...searchFields(tables.size, 16)), ...records, ...bodies,
    ]);
    // La suma de control del archivo se calcula con este campo a cero
    file.writeUInt32BE((0xb1b0afba - checksum(file)) >>> 0, headOffset + 8);
    return file;
};

// Utilidades de fuente propias (sin dependencias externas):
//  - buildSvgFont: genera la fuente SVG intermedia que svg2ttf convierte a TTF
//  - ttfToWoff2:   empaqueta un TTF en WOFF2 usando Brotli de node:zlib
//  - readSfnt:     lector mínimo de TTF (tablas, nº de glifos, cmap) para verificar el resultado
import { brotliCompressSync, constants as Z } from 'node:zlib';

export { buildSvgFont } from './svgfont.mjs';

// ---------------------------------------------------------------- lectura de TTF
export function readSfnt(buf) {
  const v = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  const numTables = v.getUint16(4);
  const tables = [];
  for (let i = 0; i < numTables; i++) {
    const o = 12 + i * 16;
    tables.push({
      tag: String.fromCharCode(buf[o], buf[o + 1], buf[o + 2], buf[o + 3]),
      offset: v.getUint32(o + 8),
      length: v.getUint32(o + 12),
    });
  }
  const byTag = Object.fromEntries(tables.map((t) => [t.tag, t]));
  const flavor = v.getUint32(0);
  const numGlyphs = byTag.maxp ? v.getUint16(byTag.maxp.offset + 4) : 0;
  // cmap formato 12 (o 4) -> mapa codepoint -> glifo
  const cmap = new Map();
  if (byTag.cmap) {
    const base = byTag.cmap.offset;
    const n = v.getUint16(base + 2);
    for (let i = 0; i < n; i++) {
      const sub = base + v.getUint32(base + 4 + i * 8 + 4);
      const format = v.getUint16(sub);
      if (format === 12) {
        const groups = v.getUint32(sub + 12);
        for (let g = 0; g < groups; g++) {
          const o = sub + 16 + g * 12;
          const start = v.getUint32(o), end = v.getUint32(o + 4), gid = v.getUint32(o + 8);
          for (let c = start; c <= end; c++) cmap.set(c, gid + c - start);
        }
      } else if (format === 4 && cmap.size === 0) {
        const segX2 = v.getUint16(sub + 6);
        const ends = sub + 14, starts = ends + segX2 + 2, deltas = starts + segX2, ranges = deltas + segX2;
        for (let s = 0; s < segX2 / 2; s++) {
          const end = v.getUint16(ends + s * 2), start = v.getUint16(starts + s * 2);
          const delta = v.getInt16(deltas + s * 2), ro = v.getUint16(ranges + s * 2);
          for (let c = start; c <= end && c !== 0xffff; c++) {
            const gid = ro === 0 ? (c + delta) & 0xffff : v.getUint16(ranges + s * 2 + ro + (c - start) * 2);
            cmap.set(c, gid);
          }
        }
      }
    }
  }
  return { flavor, tables, byTag, numGlyphs, cmap };
}

// ---------------------------------------------------------------- WOFF2
// Etiquetas conocidas del formato WOFF2 (índice = posición)
const KNOWN = ['cmap', 'head', 'hhea', 'hmtx', 'maxp', 'name', 'OS/2', 'post', 'cvt ', 'fpgm', 'glyf', 'loca', 'prep', 'CFF ', 'VORG', 'EBDT', 'EBLC', 'gasp', 'hdmx', 'kern', 'LTSH', 'PCLT', 'VDMX', 'vhea', 'vmtx', 'BASE', 'GDEF', 'GPOS', 'GSUB', 'EBSC', 'JSTF', 'MATH', 'CBDT', 'CBLC', 'COLR', 'CPAL', 'SVG ', 'sbix', 'acnt', 'avar', 'bdat', 'bloc', 'bsln', 'cvar', 'fdsc', 'feat', 'fmtx', 'fvar', 'gvar', 'hsty', 'just', 'lcar', 'mort', 'morx', 'opbd', 'prop', 'trak', 'Zapf', 'Silf', 'Glat', 'Gloc', 'Feat', 'Sill'];

function base128(n) {
  const out = [];
  do { out.unshift(n & 0x7f); n >>>= 7; } while (n > 0);
  for (let i = 0; i < out.length - 1; i++) out[i] |= 0x80;
  return out;
}

/**
 * Convierte TTF -> WOFF2. Usa la "transformación nula" para glyf/loca (versión 3 del spec WOFF2),
 * así no hace falta reescribir los contornos: solo se comprimen las tablas con Brotli.
 */
export function ttfToWoff2(ttf) {
  const { flavor, tables } = readSfnt(ttf);
  // orden de las tablas: el de la fuente, pero loca justo después de glyf
  const ordered = tables.filter((t) => t.tag !== 'loca');
  const loca = tables.find((t) => t.tag === 'loca');
  if (loca) ordered.splice(ordered.findIndex((t) => t.tag === 'glyf') + 1, 0, loca);

  const dir = [];
  const chunks = [];
  for (const t of ordered) {
    const idx = KNOWN.indexOf(t.tag);
    const nullTransform = t.tag === 'glyf' || t.tag === 'loca' ? 3 : 0;
    dir.push(((nullTransform << 6) | (idx >= 0 ? idx : 63)) & 0xff);
    if (idx < 0) for (let i = 0; i < 4; i++) dir.push(t.tag.charCodeAt(i));
    dir.push(...base128(t.length)); // origLength (sin transformLength: transformación nula)
    chunks.push(ttf.subarray(t.offset, t.offset + t.length));
  }
  const data = Buffer.concat(chunks);
  const compressed = brotliCompressSync(data, {
    params: { [Z.BROTLI_PARAM_QUALITY]: 11, [Z.BROTLI_PARAM_MODE]: Z.BROTLI_MODE_FONT, [Z.BROTLI_PARAM_SIZE_HINT]: data.length },
  });
  const headerLen = 48;
  const pad4 = (n) => (n + 3) & ~3;
  const total = pad4(headerLen + dir.length + compressed.length);
  const sfntSize = 12 + 16 * tables.length + tables.reduce((a, t) => a + pad4(t.length), 0);

  const out = Buffer.alloc(total);
  let o = 0;
  const u32 = (n) => { out.writeUInt32BE(n >>> 0, o); o += 4; };
  const u16 = (n) => { out.writeUInt16BE(n, o); o += 2; };
  u32(0x774f4632); // 'wOF2'
  u32(flavor);
  u32(total);
  u16(tables.length);
  u16(0);
  u32(sfntSize);
  u32(compressed.length);
  u16(1); u16(0); // versión
  u32(0); u32(0); u32(0); // metadatos
  u32(0); u32(0); // datos privados
  Buffer.from(dir).copy(out, o); o += dir.length;
  compressed.copy(out, o);
  return out;
}

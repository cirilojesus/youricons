// TTF para apps nativas (Android, iOS, React Native, Flutter): allí los iconos se piden por su código, así que
// sobra lo que solo usa la web. Se quitan las ligaduras (GSUB), los nombres de los glifos (post pasa a formato 3)
// y la tabla cmap de formato 12 (todos los códigos caben en la de formato 4). ~70 KB menos por fuente.

const sum = (b) => {
  let s = 0;
  for (let i = 0; i < b.length; i += 4) s = (s + ((b[i] << 24) | (b[i + 1] << 16) | (b[i + 2] << 8) | (b[i + 3] | 0))) >>> 0;
  return s;
};
const pad4 = (b) => (b.length % 4 ? Buffer.concat([b, Buffer.alloc(4 - (b.length % 4))]) : b);

/** Buffer TTF -> Buffer TTF sin ligaduras ni nombres de glifos (mismo dibujo y mismos códigos). */
export function nativeTtf(ttf) {
  const n = ttf.readUInt16BE(4);
  const tables = {};
  for (let i = 0; i < n; i++) {
    const p = 12 + i * 16;
    const off = ttf.readUInt32BE(p + 8);
    tables[ttf.toString('latin1', p, p + 4)] = ttf.subarray(off, off + ttf.readUInt32BE(p + 12));
  }
  delete tables.GSUB;

  // post formato 3: misma cabecera (32 bytes), sin nombres
  const post = Buffer.from(tables.post.subarray(0, 32));
  post.writeUInt32BE(0x00030000, 0);
  tables.post = post;

  // cmap: solo la subtabla de formato 4 (Windows Unicode BMP), compartida por las dos plataformas
  const cmap = tables.cmap;
  let f4 = null;
  for (let i = 0, nt = cmap.readUInt16BE(2); i < nt && !f4; i++) {
    const so = cmap.readUInt32BE(4 + i * 8 + 4);
    if (cmap.readUInt16BE(so) === 4) f4 = cmap.subarray(so, so + cmap.readUInt16BE(so + 2));
  }
  if (!f4) throw new Error('nativeTtf: la fuente no tiene cmap de formato 4');
  const head = Buffer.alloc(4 + 2 * 8);
  head.writeUInt16BE(0, 0);
  head.writeUInt16BE(2, 2);
  [[0, 3], [3, 1]].forEach(([pl, enc], i) => {
    head.writeUInt16BE(pl, 4 + i * 8);
    head.writeUInt16BE(enc, 6 + i * 8);
    head.writeUInt32BE(head.length, 8 + i * 8);
  });
  tables.cmap = Buffer.concat([head, f4]);

  // montar la fuente de nuevo (tablas en orden alfabético, alineadas a 4 bytes)
  tables.head = Buffer.from(tables.head);
  tables.head.writeUInt32BE(0, 8); // checkSumAdjustment se calcula al final
  const tags = Object.keys(tables).sort();
  const nt = tags.length;
  const es = Math.floor(Math.log2(nt));
  const dir = Buffer.alloc(12 + nt * 16);
  dir.writeUInt32BE(0x00010000, 0);
  dir.writeUInt16BE(nt, 4);
  dir.writeUInt16BE(16 * 2 ** es, 6);
  dir.writeUInt16BE(es, 8);
  dir.writeUInt16BE(nt * 16 - 16 * 2 ** es, 10);
  let off = dir.length;
  const body = tags.map((t, i) => {
    const data = pad4(tables[t]);
    const p = 12 + i * 16;
    dir.write(t, p, 4, 'latin1');
    dir.writeUInt32BE(sum(data), p + 4);
    dir.writeUInt32BE(off, p + 8);
    dir.writeUInt32BE(tables[t].length, p + 12);
    off += data.length;
    return data;
  });
  const out = Buffer.concat([dir, ...body]);
  const headOff = dir.readUInt32BE(12 + tags.indexOf('head') * 16 + 8);
  out.writeUInt32BE((0xb1b0afba - sum(out)) >>> 0, headOff + 8);
  return out;
}

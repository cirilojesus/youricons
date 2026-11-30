// Genera la marca de youricons a partir de brand/brand.mjs:
//   brand/guia/*.svg      símbolo, logos (horizontal / vertical, claro / oscuro), letras e icono de app
//   brand/guia/png/*.png  favicon, iconos de app y tarjeta para redes (si hay Chrome instalado)
//   brand/guia/index.html guía de marca (se abre en local, no se publica)
// Las letras se convierten en contornos leyendo la fuente TTF (glyf), así los SVG no dependen de fuentes.
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { paper, opts } from './lib/geometry.mjs';
import { readSfnt } from './lib/font.mjs';
import { palette, modes, fonts, logoSpec, symbol, gradient } from '../brand/brand.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BRAND = join(ROOT, 'brand');
const OUT = join(BRAND, 'guia');
const f = (n) => +n.toFixed(2);

// ---------------------------------------------------------------- fuente TTF -> contornos
function loadFont(file) {
  const buf = readFileSync(file);
  const v = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  const { byTag, cmap, numGlyphs } = readSfnt(buf);
  const head = byTag.head.offset;
  const upm = v.getUint16(head + 18);
  const longLoca = v.getInt16(head + 50) === 1;
  const nh = v.getUint16(byTag.hhea.offset + 34);
  const loca = (i) => (longLoca ? v.getUint32(byTag.loca.offset + i * 4) : v.getUint16(byTag.loca.offset + i * 2) * 2);
  const advance = (g) => v.getUint16(byTag.hmtx.offset + 4 * Math.min(g, nh - 1));

  // contornos de un glifo: lista de listas de puntos {x, y, on}
  function contours(g, dx = 0, dy = 0) {
    if (g >= numGlyphs) return [];
    const start = byTag.glyf.offset + loca(g), end = byTag.glyf.offset + loca(g + 1);
    if (start === end) return [];
    const nc = v.getInt16(start);
    let p = start + 10;
    if (nc < 0) {
      // compuesto: solo desplazamientos (suficiente para letras como la i)
      const out = [];
      let flags;
      do {
        flags = v.getUint16(p); const gi = v.getUint16(p + 2); p += 4;
        let a, b;
        if (flags & 1) { a = v.getInt16(p); b = v.getInt16(p + 2); p += 4; } else { a = v.getInt8(p); b = v.getInt8(p + 1); p += 2; }
        if (flags & 8) p += 2; else if (flags & 0x40) p += 4; else if (flags & 0x80) p += 8;
        out.push(...contours(gi, dx + (flags & 2 ? a : 0), dy + (flags & 2 ? b : 0)));
      } while (flags & 0x20);
      return out;
    }
    const ends = [];
    for (let i = 0; i < nc; i++) ends.push(v.getUint16(p + i * 2));
    p += nc * 2;
    p += 2 + v.getUint16(p);
    const n = ends[nc - 1] + 1;
    const fl = [];
    while (fl.length < n) {
      const b = buf[p++]; fl.push(b);
      if (b & 8) { const r = buf[p++]; for (let k = 0; k < r; k++) fl.push(b); }
    }
    const coord = (short, same) => {
      const out = []; let c = 0;
      for (let i = 0; i < n; i++) {
        const b = fl[i];
        if (b & short) { const d = buf[p++]; c += b & same ? d : -d; }
        else if (!(b & same)) { c += v.getInt16(p); p += 2; }
        out.push(c);
      }
      return out;
    };
    const xs = coord(2, 16), ys = coord(4, 32);
    const out = []; let s = 0;
    for (const e of ends) {
      const c = [];
      for (let i = s; i <= e; i++) c.push({ x: xs[i] + dx, y: ys[i] + dy, on: !!(fl[i] & 1) });
      out.push(c); s = e + 1;
    }
    return out;
  }

  /** Path SVG de un texto: origen en (x, baseline), tamaño en px. */
  function text(str, size, x = 0, baseline = 0, tracking = 0) {
    const k = size / upm;
    const X = (u) => f(x + u * k), Y = (u) => f(baseline - u * k);
    let pen = 0, d = '';
    const glyphs = [];
    for (const ch of str) {
      const g = cmap.get(ch.codePointAt(0)) || 0;
      const at = pen;
      for (const c of contours(g)) {
        const pts = c.map((q) => ({ x: q.x + at, y: q.y, on: q.on }));
        // empieza en un punto "on" (o el medio de dos "off")
        let i0 = pts.findIndex((q) => q.on);
        let first;
        if (i0 < 0) { first = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2, on: true }; i0 = 0; }
        else first = pts[i0];
        d += `M${X(first.x)} ${Y(first.y)}`;
        let ctrl = null;
        for (let j = 1; j <= pts.length; j++) {
          const q = pts[(i0 + j) % pts.length];
          if (q.on) { d += ctrl ? `Q${X(ctrl.x)} ${Y(ctrl.y)} ${X(q.x)} ${Y(q.y)}` : `L${X(q.x)} ${Y(q.y)}`; ctrl = null; }
          else if (ctrl) {
            const mx = (ctrl.x + q.x) / 2, my = (ctrl.y + q.y) / 2;
            d += `Q${X(ctrl.x)} ${Y(ctrl.y)} ${X(mx)} ${Y(my)}`; ctrl = q;
          } else ctrl = q;
        }
        if (ctrl) d += `Q${X(ctrl.x)} ${Y(ctrl.y)} ${X(first.x)} ${Y(first.y)}`;
        d += 'Z';
      }
      glyphs.push({ ch, x: x + at * k, w: advance(g) * k });
      pen += advance(g) + tracking * upm;
    }
    return { d, width: (pen - tracking * upm) * k, glyphs };
  }
  /** Caja del punto de la i (diferencia entre "i" y "ı") en unidades de la fuente. */
  function iDot() {
    const all = contours(cmap.get(0x69)), stem = contours(cmap.get(0x131));
    const ys = (cs) => cs.flat().map((q) => q.y);
    const top = Math.max(...ys(stem));
    const dot = all.flat().filter((q) => q.y > top + 10);
    const bx = all.flat().map((q) => q.x);
    return {
      x0: Math.min(...dot.map((q) => q.x)), x1: Math.max(...dot.map((q) => q.x)),
      y0: Math.min(...dot.map((q) => q.y)), y1: Math.max(...dot.map((q) => q.y)),
      stemTop: top, mid: (Math.min(...bx) + Math.max(...bx)) / 2,
    };
  }
  const metric = (ch) => { const ys = contours(cmap.get(ch.codePointAt(0))).flat().map((q) => q.y); return [Math.min(...ys), Math.max(...ys)]; };
  return { upm, text, iDot, xHeight: metric('x')[1], descender: metric('y')[0] };
}

const font = loadFont(join(BRAND, 'fonts', fonts.logo));

// ---------------------------------------------------------------- primitivas -> paths
function roundedPoly(pts, r) {
  const n = pts.length, K = 0.5523;
  let d = '';
  for (let i = 0; i < n; i++) {
    const p = pts[i], a0 = pts[(i - 1 + n) % n], b0 = pts[(i + 1) % n];
    const la = Math.hypot(a0[0] - p[0], a0[1] - p[1]), lb = Math.hypot(b0[0] - p[0], b0[1] - p[1]);
    const ra = Math.min(r, la / 2), rb = Math.min(r, lb / 2);
    const a = [p[0] + ((a0[0] - p[0]) * ra) / la, p[1] + ((a0[1] - p[1]) * ra) / la];
    const b = [p[0] + ((b0[0] - p[0]) * rb) / lb, p[1] + ((b0[1] - p[1]) * rb) / lb];
    const c1 = [a[0] + (p[0] - a[0]) * K, a[1] + (p[1] - a[1]) * K], c2 = [b[0] + (p[0] - b[0]) * K, b[1] + (p[1] - b[1]) * K];
    d += `${i ? 'L' : 'M'}${f(a[0])} ${f(a[1])}C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(b[0])} ${f(b[1])}`;
  }
  return d + 'Z';
}
const rectPts = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
function capsule([x1, y1], [x2, y2], w) {
  const r = w / 2, L = Math.hypot(x2 - x1, y2 - y1);
  if (L < 1e-6) return `M${f(x1 - r)} ${f(y1)}A${r} ${r} 0 1 0 ${f(x1 + r)} ${f(y1)}A${r} ${r} 0 1 0 ${f(x1 - r)} ${f(y1)}Z`;
  const nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r;
  return `M${f(x1 + nx)} ${f(y1 + ny)}L${f(x2 + nx)} ${f(y2 + ny)}A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)}L${f(x1 - nx)} ${f(y1 - ny)}A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)}Z`;
}

/** Concepto -> capas [{ d, color }] en el lienzo de 512, ya unidas por color. */
function draw(shapes) {
  const layers = [];
  let textInfo = null;
  for (const s of shapes) {
    let d;
    if (s.type === 'poly') d = roundedPoly(s.pts, s.r);
    else if (s.type === 'rect') d = roundedPoly(rectPts(s.x, s.y, s.w, s.h), s.r);
    else if (s.type === 'line') d = capsule(s.from, s.to, s.w);
    else if (s.type === 'text') {
      // centrado en el lienzo: el ojo de la "y" y la "ı" en el centro óptico
      const t = font.text(s.text, s.size, 0, 0, -0.02);
      const k = s.size / font.upm;
      const dot = font.iDot();
      const top = (dot.y1 + 40) * k, bottom = -font.descender * k;
      const x = 256 - t.width / 2, base = 256 + (top - bottom) / 2;
      d = font.text(s.text, s.size, x, base, -0.02).d;
      textInfo = { x: x + t.glyphs[1].x, base, k, dot };
    } else if (s.type === 'dotI') {
      const { x, base, k, dot } = textInfo;
      const size = (dot.x1 - dot.x0) * k * s.scale;
      const cx = x + dot.mid * k, cy = base - ((dot.y0 + dot.y1) / 2) * k - size * 0.1;
      d = roundedPoly(rectPts(cx - size / 2, cy - size / 2, size, size), size * 0.2);
    }
    if (s.offset) { const it = new paper.CompoundPath({ pathData: d, insert: false }); it.translate(new paper.Point(s.offset)); d = it.getPathData(null, 2); }
    const last = layers[layers.length - 1];
    if (last && last.color === s.color && !s.offset === !last.offset && s.type !== 'text') last.parts.push(d);
    else layers.push({ color: s.color, offset: !!s.offset, parts: [d] });
  }
  return layers.map((l) => {
    if (l.parts.length === 1) return { color: l.color, d: l.parts[0] };
    let acc = null;
    for (const p of l.parts) { const it = new paper.CompoundPath({ pathData: p, insert: false }); acc = acc ? acc.unite(it, opts) : it; }
    return { color: l.color, d: acc.getPathData(null, 2) };
  });
}

function bounds(layers) {
  let b = null;
  for (const l of layers) {
    const r = new paper.CompoundPath({ pathData: l.d, insert: false }).bounds;
    b = b ? b.unite(r) : r;
  }
  return { x: b.x, y: b.y, w: b.width, h: b.height };
}

// ---------------------------------------------------------------- letras
function wordmark(size, { iSquare = false } = {}) {
  const word = iSquare ? 'yourıcons' : 'youricons';
  const t = font.text(word, size, 0, 0, logoSpec.letterSpacing);
  const layers = [{ color: 'text', d: t.d }];
  if (iSquare) {
    const k = size / font.upm, dot = font.iDot(), g = t.glyphs[4];
    const s = (dot.x1 - dot.x0) * k * 1.2;
    const cx = g.x + dot.mid * k, cy = -((dot.y0 + dot.y1) / 2) * k;
    layers.push({ color: 'accent', d: roundedPoly(rectPts(cx - s / 2, cy - s / 2, s, s), s * 0.22) });
  }
  return { layers, width: t.width, xh: font.xHeight * (size / font.upm), desc: -font.descender * (size / font.upm) };
}

// ---------------------------------------------------------------- SVG
const colorOf = (mode, role) => (role === 'text' ? modes[mode].text : modes[mode][role]);
function svg(view, body, defs = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view.map(f).join(' ')}">${defs ? `<defs>${defs}</defs>` : ''}${body}</svg>\n`;
}
const paths = (layers, mode, tf = '') =>
  `<g${tf ? ` transform="${tf}"` : ''}>${layers.map((l) => `<path fill="${colorOf(mode, l.color)}" d="${l.d}"/>`).join('')}</g>`;

function symbolSvg(layers, mode, pad = 0) {
  const b = bounds(layers);
  return svg([b.x - pad, b.y - pad, b.w + 2 * pad, b.h + 2 * pad], paths(layers, mode));
}

function horizontal(layers, mode, iSquare) {
  const b = bounds(layers), H = b.h;
  const wm = wordmark(H * logoSpec.horizontal.fontSize, { iSquare });
  const x = b.x + b.w + H * logoSpec.horizontal.gap;
  const base = b.y + H / 2 + wm.xh / 2;
  const w = x + wm.width - b.x;
  return svg([b.x, b.y, w, Math.max(H, base + wm.desc - b.y)], paths(layers, mode) + paths(wm.layers, mode, `translate(${f(x)} ${f(base)})`));
}

function vertical(layers, mode, iSquare) {
  const b = bounds(layers), H = b.h;
  const target = b.w * logoSpec.vertical.wordmarkWidth;
  const probe = wordmark(100, { iSquare });
  const size = (100 * target) / probe.width;
  const wm = wordmark(size, { iSquare });
  const cx = b.x + b.w / 2;
  const x = cx - wm.width / 2;
  const top = b.y + H + H * logoSpec.vertical.gap;
  const base = top + wm.xh * 1.35; // deja sitio al punto de la i
  const x0 = Math.min(b.x, x), x1 = Math.max(b.x + b.w, x + wm.width);
  return svg([x0, b.y, x1 - x0, base + wm.desc - b.y], paths(layers, mode) + paths(wm.layers, mode, `translate(${f(x)} ${f(base)})`));
}

function appIcon(layers, { square = false } = {}) {
  const b = bounds(layers);
  const s = (512 * logoSpec.appIcon.symbolScale) / Math.max(b.w, b.h);
  const tx = 256 - (b.x + b.w / 2) * s, ty = 256 - (b.y + b.h / 2) * s;
  const r = square ? 0 : 512 * logoSpec.appIcon.radius;
  const defs = `<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${gradient.ink[0]}"/><stop offset="1" stop-color="${gradient.ink[1]}"/></linearGradient>`;
  const body = `<rect width="512" height="512" rx="${f(r)}" fill="url(#bg)"/>` + paths(layers, 'dark', `translate(${f(tx)} ${f(ty)}) scale(${f(s * 1000) / 1000})`);
  return svg([0, 0, 512, 512], body, defs);
}

// ---------------------------------------------------------------- salida
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
const write = (p, s) => { mkdirSync(dirname(join(OUT, p)), { recursive: true }); writeFileSync(join(OUT, p), s); };

const L = draw(symbol.shapes);
const files = {
  'simbolo.svg': symbolSvg(L, 'light'),
  'simbolo-dk.svg': symbolSvg(L, 'dark'),
  'logo.svg': horizontal(L, 'light', false),
  'logo-dk.svg': horizontal(L, 'dark', false),
  'logo-i.svg': horizontal(L, 'light', true),
  'logo-i-dk.svg': horizontal(L, 'dark', true),
  'logo-vertical.svg': vertical(L, 'light', false),
  'logo-vertical-dk.svg': vertical(L, 'dark', false),
  'icono-app.svg': appIcon(L),
  'icono-app-cuadrado.svg': appIcon(L, { square: true }),
};
// favicon: el símbolo con un poco de aire, y en oscuro se aclara solo
{
  const b = bounds(L), side = Math.max(b.w, b.h) * 1.08;
  const view = [b.x + b.w / 2 - side / 2, b.y + b.h / 2 - side / 2, side, side];
  const style = `<style>.i{fill:${palette.ink}}.a{fill:${palette.accent}}@media (prefers-color-scheme:dark){.i{fill:${palette.moon}}.a{fill:${palette.accentLight}}}</style>`;
  files['favicon.svg'] = svg(view, style + L.map((l) => `<path class="${l.color === 'accent' ? 'a' : 'i'}" d="${l.d}"/>`).join(''));
}
for (const [name, iSquare] of [['wordmark', false], ['wordmark-i', true]]) {
  const wm = wordmark(200, { iSquare });
  const top = -font.iDot().y1 * (200 / font.upm) - 4;
  for (const mode of ['light', 'dark']) files[`${name}${mode === 'dark' ? '-dk' : ''}.svg`] = svg([0, top, wm.width, wm.desc - top + 4], paths(wm.layers, mode));
}
for (const [p, s] of Object.entries(files)) write(p, s);

// ---------------------------------------------------------------- PNG (Chrome headless)
const CHROME = ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(existsSync);
function shot(name, w, h, body, bg = 'transparent') {
  const tmp = join(OUT, `_${name}.html`);
  writeFileSync(tmp, `<!doctype html><html><head><meta charset="utf-8"><style>@font-face{font-family:Outfit;src:url(../fonts/${fonts.logo});font-weight:600}html,body{margin:0;width:${w}px;height:${h}px;overflow:hidden;background:${bg}}</style></head><body>${body}</body></html>`);
  mkdirSync(join(OUT, 'png'), { recursive: true });
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', '--default-background-color=00000000',
    `--window-size=${w},${h}`, `--screenshot=${join(OUT, 'png', name)}`, 'file://' + tmp], { stdio: 'ignore' });
  rmSync(tmp);
}
const img = (src, css) => `<img src="${src}" style="display:block;${css}">`;
if (CHROME) {
  for (const s of [32, 192, 512]) shot(`icon-${s}.png`, s, s, img('icono-app.svg', `width:${s}px;height:${s}px`));
  shot('apple-touch-icon.png', 180, 180, img('icono-app-cuadrado.svg', 'width:180px;height:180px'));
  shot('favicon-32.png', 32, 32, img('simbolo.svg', 'width:30px;height:30px;object-fit:contain;margin:1px'));
  shot('og.png', 1200, 630,
    `<div style="height:100%;display:grid;place-items:center;align-content:center;gap:34px;background:radial-gradient(700px 360px at 85% 0%,#E8078F1f,transparent),${palette.lavender};font-family:Outfit,sans-serif">` +
    img('logo-vertical.svg', 'height:300px') +
    `<div style="font-size:34px;font-weight:600;color:${palette.muted}">Iconos para web y apps · SVG y fuente · 11 estilos</div></div>`);
} else console.warn('marca: sin Chrome, no se generan los PNG');

// ---------------------------------------------------------------- guía
const sw = (name, hex, note = '') => `<div class="sw"><i style="background:${hex}"></i><b>${name}</b><code>${hex}</code>${note ? `<small>${note}</small>` : ''}</div>`;
const pane = (cls, src, imgCls, tag = '') => `<div class="pane ${cls}">${tag ? `<span class="tag">${tag}</span>` : ''}<img src="${src}" alt="" class="${imgCls}"></div>`;
const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>youricons · marca</title>
<link rel="icon" href="favicon.svg">
<style>
  @font-face { font-family: Outfit; src: url(../fonts/${fonts.logo}); font-weight: 600; }
  @font-face { font-family: Outfit; src: url(../fonts/${fonts.bold}); font-weight: 700; }
  :root { --ink: ${palette.ink}; --accent: ${palette.accent}; --lav: ${palette.lavender}; --night: ${palette.night}; --muted: ${palette.muted}; }
  * { box-sizing: border-box; }
  body { margin: 0; padding: 40px 32px 80px; background: #F6F6FB; color: var(--ink); font: 15px/1.5 -apple-system, "Segoe UI", sans-serif; }
  .wrap { max-width: 1200px; margin: 0 auto; }
  h1 { font: 700 38px Outfit, sans-serif; margin: 0 0 6px; }
  h2 { font: 700 26px Outfit, sans-serif; margin: 56px 0 6px; }
  h2 + p, .sub { color: var(--muted); margin: 0 0 22px; }
  code { font: 12.5px ui-monospace, Menlo, monospace; background: #0000000d; padding: 1px 5px; border-radius: 5px; }
  img { display: block; max-width: 100%; }
  .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .grid4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
  .pane { border-radius: 20px; min-height: 230px; display: grid; place-items: center; padding: 28px; position: relative; }
  .lt { background: var(--lav); } .dk { background: var(--night); } .wh { background: #fff; outline: 1px solid #E6E6F0; }
  .tag { position: absolute; top: 12px; left: 14px; font-size: 11px; font-weight: 700; letter-spacing: .5px; text-transform: uppercase; color: var(--muted); }
  .dk .tag { color: #9A9BC0; }
  .vert { height: 190px; } .hz { height: 80px; } .sym { height: 150px; } .wm { height: 60px; } .app { width: 150px; filter: drop-shadow(0 8px 18px #25264f33); }
  .sizes { display: flex; align-items: flex-end; justify-content: center; gap: 26px; }
  .sizes figure { margin: 0; text-align: center; } .sizes figcaption { font-size: 11px; color: var(--muted); margin-top: 6px; }
  .rules { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
  .rule { background: #fff; border-radius: 18px; padding: 18px 20px; } .rule b { font-family: Outfit, sans-serif; font-size: 17px; } .rule p { margin: 4px 0 0; color: var(--muted); }
  .sws { display: flex; flex-wrap: wrap; gap: 14px; }
  .sw { background: #fff; border-radius: 16px; padding: 10px; width: 170px; display: grid; gap: 2px; box-shadow: 0 1px 2px #25264f14; }
  .sw i { height: 70px; border-radius: 10px; margin-bottom: 6px; outline: 1px solid #0000000f; }
  .sw small { color: var(--muted); font-size: 12px; }
  .type { background: #fff; border-radius: 22px; padding: 26px; display: grid; gap: 6px; }
  .type .big { font: 600 64px/1 Outfit, sans-serif; letter-spacing: -0.01em; }
  .type .abc { font: 600 22px Outfit, sans-serif; color: var(--muted); }
  .og { border-radius: 18px; overflow: hidden; box-shadow: 0 8px 30px #25264f1a; max-width: 600px; }
  ul.files { columns: 2; padding-left: 18px; color: var(--muted); } ul.files code { color: var(--ink); }
  @media (max-width: 900px) { .grid2, .grid4, .rules { grid-template-columns: 1fr; } body { padding: 24px 16px; } ul.files { columns: 1; } }
</style>
</head>
<body><div class="wrap">
<h1>youricons · guía de marca</h1>
<p class="sub">Se genera con <code>npm run brand</code> desde <code>brand/brand.mjs</code>. Archivo local.</p>

<h2>Logo</h2>
<p>La Y de barra larga y brazo corto, con el pixel magenta como punto final.</p>
<div class="grid2">
  ${pane('lt', 'logo-vertical.svg', 'vert', 'vertical · claro')}${pane('dk', 'logo-vertical-dk.svg', 'vert', 'vertical · oscuro')}
  ${pane('lt', 'logo.svg', 'hz', 'horizontal · claro')}${pane('dk', 'logo-dk.svg', 'hz', 'horizontal · oscuro')}
  ${pane('wh', 'logo-i.svg', 'hz', 'horizontal · i con pixel')}${pane('dk', 'logo-i-dk.svg', 'hz', 'horizontal · i con pixel')}
</div>

<h2>Símbolo e icono de app</h2>
<p>El símbolo solo para espacios pequeños; el icono de app con el fondo tinta en degradado.</p>
<div class="grid4">
  ${pane('lt', 'simbolo.svg', 'sym')}${pane('dk', 'simbolo-dk.svg', 'sym')}
  <div class="pane wh"><img src="icono-app.svg" alt="" class="app"></div>
  <div class="pane wh sizes">${[64, 32, 24, 16].map((s) => `<figure><img src="favicon.svg" alt="" style="height:${s}px;width:${s}px"><figcaption>${s}</figcaption></figure>`).join('')}</div>
</div>

<h2>Qué versión usar</h2>
<div class="rules">
  <div class="rule"><b>Horizontal</b><p>Cabeceras de la web, README, barras de navegación.</p></div>
  <div class="rule"><b>Vertical</b><p>Portadas, splash, tarjetas para redes.</p></div>
  <div class="rule"><b>Símbolo</b><p>Favicon, avatar, icono de app y tamaños menores de 32 px.</p></div>
</div>

<h2>Letras</h2>
<p>${fonts.family} SemiBold con un poco menos de espacio entre letras. La variante con la i del pixel es opcional.</p>
<div class="grid2">
  ${pane('lt', 'wordmark.svg', 'wm', 'normal')}${pane('lt', 'wordmark-i.svg', 'wm', 'i con pixel')}
  ${pane('dk', 'wordmark-dk.svg', 'wm')}${pane('dk', 'wordmark-i-dk.svg', 'wm')}
</div>

<h2>Colores</h2>
<p>Tinta y magenta. El lavanda es el fondo claro de la marca; el noche, el oscuro.</p>
<div class="sws">
  ${sw('Tinta', palette.ink, 'Y y letras')}${sw('Magenta', palette.accent, 'el pixel, acentos')}${sw('Magenta claro', palette.accentLight, 'acento en oscuro')}${sw('Lavanda', palette.lavender, 'fondo claro')}${sw('Noche', palette.night, 'fondo oscuro')}${sw('Luna', palette.moon, 'Y y letras en oscuro')}${sw('Gris', palette.muted, 'textos secundarios')}
</div>

<h2>Tipografía</h2>
<p>${fonts.family} (${fonts.license}). Los SVG llevan las letras convertidas en contornos.</p>
<div class="type"><div class="big">youricons</div><div class="abc">Aa Bb Cc 0123456789 · iconos para web y apps</div></div>

<h2>Tarjeta para redes</h2>
<p><code>png/og.png</code> (1200 × 630), la imagen que sale al compartir el enlace.</p>
<img class="og" src="png/og.png" alt="">

<h2>Archivos</h2>
<p>En <code>brand/guia/</code>, vectoriales salvo la carpeta <code>png/</code>:</p>
<ul class="files">
  <li><code>logo.svg</code> / <code>logo-dk.svg</code> · horizontal</li>
  <li><code>logo-i.svg</code> / <code>logo-i-dk.svg</code> · horizontal, i con pixel</li>
  <li><code>logo-vertical.svg</code> / <code>logo-vertical-dk.svg</code></li>
  <li><code>simbolo.svg</code> / <code>simbolo-dk.svg</code></li>
  <li><code>favicon.svg</code> · se aclara solo en modo oscuro</li>
  <li><code>icono-app.svg</code> / <code>icono-app-cuadrado.svg</code></li>
  <li><code>wordmark*.svg</code> · solo letras</li>
  <li><code>png/</code> · favicon-32, apple-touch-icon, icon-192, icon-512, og</li>
</ul>
</div></body>
</html>
`;
write('index.html', html);
console.log(`marca -> ${OUT}`);

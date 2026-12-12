// @ts-nocheck
// generado por scripts/build.mjs desde scripts/runtime/render.mjs - no editar
// Renderer en tiempo real de youricons (sin dependencias).
// Convierte los datos de un icono en un árbol SVG simple: [etiqueta, atributos, hijos?].
// Lo usan youricons/react, /vue, /react-native, /angular, el web component y toSvg().
//
// Datos de un icono:
//   n: nombre   o: ops (outline)   s?: ops solid   k?: ops sketch   t?: silueta (duotone)
//   h?: brillo (bubble)   p: pixel (bitmaps 24x24 en base64, uno por grosor)   f?: 1 = logo fijo

/** Grosores con nombre (ancho del trazo en la cuadrícula de 24). También se acepta un número. */
export const WEIGHTS = { thin: 1, light: 1.5, regular: 2, bold: 2.5, heavy: 3 };
/** Redondez de esquinas. */
export const CORNERS = { sharp: 0, round: 0, soft: 1.5, rounder: 3 };
/** Estilos. */
export const VARIANTS = ['outline', 'solid', 'duotone', 'pixel', 'sketch', 'ink', 'bubble', 'shadow', '3d', 'neon', 'gradient'];

const CUT = { x: 1, X: 1, xd: 1, xo: 1, xb: 1, xr: 1 };
const r3 = (n) => Math.round(n * 1000) / 1000;
const strokeWidth = (w) => (typeof w === 'number' ? w : WEIGHTS[w] || WEIGHTS.regular);

// ---------------------------------------------------------------- datos compactos
// El paquete guarda los números de los paths y de los bocetos como enteros en base 32 (un carácter por cada 5 bits;
// los 32 primeros símbolos cierran el número y los 32 siguientes indican que sigue). Un path empieza por "~" y la
// cantidad de decimales ("~2M...", "~3M..."); un boceto, por "~". Los datos sin "~" (p. ej. los iconos de la
// comunidad) se usan tal cual.
const DIG = '0123456789BDEFGIJKNOPRUWXYbdefgijknopruwxy!#$%()*+,-./:;=?@[]^_|';
function nums(str, i, out) {
  let v = 0, sh = 0;
  for (; i < str.length; i++) {
    const d = DIG.indexOf(str[i]);
    if (d < 0) break;
    if (d < 32) { v += d * 2 ** sh; out.push(v % 2 ? -(v + 1) / 2 : v / 2); v = 0; sh = 0; } else { v += (d - 32) * 2 ** sh; sh += 5; }
  }
  return i;
}
function unpath(d) {
  if (typeof d !== 'string' || d[0] !== '~') return d;
  const k = 10 ** +d[1];
  let s = '';
  for (let i = 2; i < d.length;) {
    const c = d[i++];
    const v = [];
    i = nums(d, i, v);
    s += c + v.map((n) => r3(n / k)).join(' ').replace(/ -/g, '-');
  }
  return s;
}
const unpoints = (p) => {
  if (typeof p !== 'string' || p[0] !== '~') return p;
  const v = [];
  nums(p, 1, v);
  return v.join(' ');
};
const STROKES = { s: 1, S: 1, X: 1 };
// ops del solid: ["=T", i] es la op i del outline con el tipo T (si pasa de trazo a relleno, sin el grosor)
const unops = (ops, base) => ops && ops.map((op) => {
  if (op[0][0] === '=') {
    const t = op[0].slice(1), src = base[op[1]];
    return [t].concat(STROKES[src[0]] && !STROKES[t] ? [src[1]].concat(src.slice(3)) : src.slice(1));
  }
  return op.map((v, i) => (i && typeof v === 'string' ? (op[0] === 'P' && i === 1 ? unpoints(v) : unpath(v)) : v));
});
const unpacked = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
/** Datos de un icono listos para dibujar (descomprime los del paquete una sola vez). */
export function unpack(icon) {
  if (!icon || !unpacked) return icon;
  let u = unpacked.get(icon);
  if (!u) {
    u = Object.assign({}, icon);
    u.o = unops(icon.o);
    if (icon.s) u.s = unops(icon.s, u.o);
    if (icon.k) u.k = unops(icon.k, u.o);
    if (typeof icon.t === 'string') u.t = unpath(icon.t);
    unpacked.set(icon, u);
  }
  return u;
}

// ---------------------------------------------------------------- pixel
// Bitmaps de 16x16 en base64. Grosor -> [bitmap, tamaño del píxel]: los finos encogen el píxel (dejando hueco)
// y los gruesos usan bitmaps con líneas de 2 píxeles.
const PX = 16, CELL = 24 / PX;
const PIXEL_BY_WEIGHT = { thin: [0, 0.68], light: [0, 0.84], regular: [0, 1], bold: [1, 1], heavy: [2, 1] };
const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
function bits(str) {
  const out = [];
  for (let i = 0; i < str.length; i++) {
    const v = B64.indexOf(str[i]);
    for (let b = 5; b >= 0; b--) out.push((v >> b) & 1);
  }
  return out;
}
// engorda el bitmap: 1 = un píxel a la derecha (bold), 2 = a la derecha y abajo (heavy, líneas de 2 píxeles)
function dilate(px, n) {
  if (!n) return px;
  const out = px.slice();
  const dirs = n === 1 ? [[1, 0]] : [[1, 0], [0, 1], [1, 1]];
  for (let y = 0; y < PX; y++) {
    for (let x = 0; x < PX; x++) {
      if (!px[y * PX + x]) continue;
      for (let i = 0; i < dirs.length; i++) {
        const X = x + dirs[i][0], Y = y + dirs[i][1];
        if (X < PX && Y < PX) out[Y * PX + X] = 1;
      }
    }
  }
  return out;
}
function pixelPath(px, corners, scale) {
  const s = r3(CELL * scale), pad = r3((CELL - s) / 2), r = r3(s / 2), rr = r3(s * 0.28);
  let d = '';
  for (let y = 0; y < PX; y++) {
    for (let x = 0; x < PX; x++) {
      if (!px[y * PX + x]) continue;
      const X = r3(x * CELL + pad), Y = r3(y * CELL + pad);
      if (corners === 'rounder') d += 'M' + X + ' ' + r3(Y + r) + 'a' + r + ' ' + r + ' 0 1 0 ' + s + ' 0a' + r + ' ' + r + ' 0 1 0-' + s + ' 0z';
      else if (corners === 'soft') d += 'M' + r3(X + rr) + ' ' + Y + 'h' + r3(s - 2 * rr) + 'a' + rr + ' ' + rr + ' 0 0 1 ' + rr + ' ' + rr + 'v' + r3(s - 2 * rr) + 'a' + rr + ' ' + rr + ' 0 0 1-' + rr + ' ' + rr + 'h-' + r3(s - 2 * rr) + 'a' + rr + ' ' + rr + ' 0 0 1-' + rr + '-' + rr + 'v-' + r3(s - 2 * rr) + 'a' + rr + ' ' + rr + ' 0 0 1 ' + rr + '-' + rr + 'z';
      else if (scale < 1) d += 'M' + X + ' ' + Y + 'h' + s + 'v' + s + 'h-' + s + 'z';
      else {
        let e = x;
        while (e + 1 < PX && px[y * PX + e + 1]) e++;
        d += 'M' + r3(x * CELL) + ' ' + r3(y * CELL) + 'h' + r3((e - x + 1) * CELL) + 'v' + CELL + 'h-' + r3((e - x + 1) * CELL) + 'z';
        x = e;
      }
    }
  }
  return d || 'M0 0';
}

// ---------------------------------------------------------------- sketch
function seeded(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return function () {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f1 = (n) => Math.round(n * 10) / 10;
// puntos (diferencias en décimas) -> path con temblor de amplitud `amp`
function wobble(enc, closed, rand, amp) {
  const v = enc.split(' ');
  const pts = [];
  let x = 0, y = 0;
  for (let i = 0; i + 1 < v.length; i += 2) { x += +v[i]; y += +v[i + 1]; pts.push([x / 10, y / 10]); }
  const n = pts.length;
  if (n < 2) return '';
  const q = pts.map(function (p, i) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    let nx = -(b[1] - a[1]), ny = b[0] - a[0];
    const l = Math.sqrt(nx * nx + ny * ny) || 1;
    const j = (rand() * 2 - 1) * amp;
    return [p[0] + (nx / l) * j, p[1] + (ny / l) * j];
  });
  if (!closed) {
    // se pasa un poco de largo en los extremos, como al dibujar a mano
    const ext = function (p, o) { const dx = p[0] - o[0], dy = p[1] - o[1], l = Math.sqrt(dx * dx + dy * dy) || 1, e = 0.3 + rand() * 0.4; return [p[0] + (dx / l) * e, p[1] + (dy / l) * e]; };
    q[0] = ext(q[0], q[1]);
    q[n - 1] = ext(q[n - 1], q[n - 2]);
  } else q.push([q[0][0] + (rand() - 0.5) * amp * 2, q[0][1] + (rand() - 0.5) * amp * 2]);
  let d = 'M' + f1(q[0][0]) + ' ' + f1(q[0][1]);
  for (let i = 1; i < q.length - 1; i++) {
    d += 'Q' + f1(q[i][0]) + ' ' + f1(q[i][1]) + ' ' + f1((q[i][0] + q[i + 1][0]) / 2) + ' ' + f1((q[i][1] + q[i + 1][1]) / 2);
  }
  const L = q[q.length - 1];
  return d + 'L' + f1(L[0]) + ' ' + f1(L[1]);
}

function decode(enc) {
  const v = enc.split(' ');
  const pts = [];
  let x = 0, y = 0;
  for (let i = 0; i + 1 < v.length; i += 2) { x += +v[i]; y += +v[i + 1]; pts.push([x / 10, y / 10]); }
  return pts;
}
function encode(pts) {
  let s = '', px = 0, py = 0;
  for (let i = 0; i < pts.length; i++) {
    const x = Math.round(pts[i][0] * 10), y = Math.round(pts[i][1] * 10);
    s += (s ? ' ' : '') + (x - px) + ' ' + (y - py); px = x; py = y;
  }
  return s;
}
// estilo "ink": devuelve [trazos principales, acentos]
function inkStrokes(enc, closed, rand) {
  const pts = decode(enc);
  const main = [];
  const acc = [];
  if (pts.length >= 7 && rand() < 0.55) {
    // pausa de pluma: un pequeño hueco en mitad del trazo
    const cut = 2 + Math.floor(rand() * (pts.length - 4));
    main.push(wobble(encode(pts.slice(0, cut)), 0, rand, 0.12));
    main.push(wobble(encode(pts.slice(cut + 1)), 0, rand, 0.12));
  } else main.push(wobble(enc, closed, rand, 0.12));
  if (closed && pts.length >= 6) {
    let x0 = 99, y0 = 99, x1 = -99, y1 = -99;
    for (let i = 0; i < pts.length; i++) { x0 = Math.min(x0, pts[i][0]); y0 = Math.min(y0, pts[i][1]); x1 = Math.max(x1, pts[i][0]); y1 = Math.max(y1, pts[i][1]); }
    const w = x1 - x0, h = y1 - y0;
    if (w > 5 && h > 5) {
      // brillo: un arco corto dentro de la forma, arriba a la izquierda
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rx = w * 0.3, ry = h * 0.3;
      const a0 = 3.6, a1 = 4.4;
      acc.push('M' + f1(cx + rx * Math.cos(a0)) + ' ' + f1(cy + ry * Math.sin(a0)) + 'A' + f1(rx) + ' ' + f1(ry) + ' 0 0 1 ' + f1(cx + rx * Math.cos(a1)) + ' ' + f1(cy + ry * Math.sin(a1)));
    }
  }
  return [main, acc];
}

/**
 * Pinta una lista de operaciones. Devuelve { defs, nodes }.
 * K = grosor / 2. Los rellenos también crecen o se estrechan con el grosor (delta = K - 1).
 */
function paint(ops, K, corners, color, prefix, seed, mode) {
  const rand = seeded(seed || prefix);
  const sharp = corners === 'sharp';
  const extra = (CORNERS[corners] || 0) * 0.6;
  const delta = r3(K - 1), deltaK = delta;
  // K < 0 solo se usa para encoger la forma (máscara del brillo): los rellenos con trazo se encogen lo que falte
  const shrink = (w) => (K < 0 ? r3(((w == null ? 2 : w) * K) / 2) : 0);
  const W = (w) => r3(Math.max(0, (w == null ? 2 : w) * K));
  const R = (v, w, h) => (sharp ? 0 : r3(Math.max(0, Math.min(v + extra, w / 2, h / 2))));
  // trazos: a = [d, w, dSoft, dRounder, dSharp];  rellenos: a = [d, dSoft, dRounder, dSharp]
  const pick = (a, i) => (corners === 'soft' && a[i]) || (corners === 'rounder' && (a[i + 1] || a[i])) || (sharp && a[i + 2]) || a[0];
  const D = (a) => pick(a, 2);
  const DF = (a) => pick(a, 1);
  const join = sharp ? 'miter' : 'round';
  const stroke = (w, c) => {
    const s = { fill: 'none', stroke: c, 'stroke-width': W(w), 'stroke-linecap': sharp ? 'square' : 'round', 'stroke-linejoin': join };
    if (sharp) s['stroke-miterlimit'] = 4;
    return s;
  };
  const both = (w, c) => Object.assign(stroke(w, c), { fill: c });
  const defs = [];
  const newId = () => prefix + defs.length;
  // relleno de un path que crece (delta > 0) o se estrecha (delta < 0) con el grosor
  const fillPath = (d, c, dl) => {
    const delta = dl == null ? deltaK : dl;
    if (delta > 0) return ['path', { d: d, fill: c, stroke: c, 'stroke-width': r3(2 * delta), 'stroke-linejoin': join }];
    if (delta < 0) {
      const id = newId();
      defs.push(['mask', { id: id, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 24, height: 24 }, [
        ['path', { d: d, fill: '#fff' }], ['path', { d: d, fill: 'none', stroke: '#000', 'stroke-width': r3(-2 * delta), 'stroke-linejoin': join }]]]);
      return ['g', { mask: 'url(#' + id + ')' }, [['path', { d: d, fill: c }]]];
    }
    return ['path', { d: d, fill: c }];
  };
  const box = (x, y, w, h, rx, grow, c) => {
    const g = grow;
    const rr = rx ? R(rx, w, h) : 0;
    return ['rect', { x: r3(x - g), y: r3(y - g), width: r3(Math.max(0, w + 2 * g)), height: r3(Math.max(0, h + 2 * g)), rx: sharp ? 0 : r3(Math.max(0, rr + (rr || g > 0 ? g : 0))), fill: c }];
  };
  const el = (op, c, isCut) => {
    const t = op[0], a = op.slice(1);
    switch (t) {
      case 's': case 'X': return ['path', Object.assign({ d: D(a) }, stroke(a[1], c))];
      case 'P': {
        const sw = a[1];
        if (mode === 'ink') {
          const r = inkStrokes(a[0], a[2], rand);
          return r[0].map(function (d) { return ['path', Object.assign({ d: d }, stroke(sw, c))]; })
            .concat(r[1].map(function (d) { return ['path', Object.assign({ d: d }, stroke((sw == null ? 2 : sw) * 0.6, c))]; }));
        }
        // trazo de boceto: dos pasadas temblorosas (una principal y otra más fina)
        return [
          ['path', Object.assign({ d: wobble(a[0], a[2], rand, 0.45) }, stroke(sw, c))],
          ['path', Object.assign({ d: wobble(a[0], a[2], rand, 0.7) }, stroke((sw == null ? 2 : sw) * 0.5, c))],
        ];
      }
      case 'S': return shrink(a[1]) ? fillPath(D(a), c, shrink(a[1])) : ['path', Object.assign({ d: D(a) }, both(a[1], c))];
      case 'f': return fillPath(DF(a), c);
      case 'x': {
        // recorte con forma: en la máscara, el hueco se estrecha si el trazo engorda (y al revés)
        const d = DF(a);
        const out = [['path', { d: d, fill: c }]];
        if (delta) out.push(['path', { d: d, fill: 'none', stroke: delta > 0 ? '#fff' : '#000', 'stroke-width': r3(Math.abs(2 * delta)), 'stroke-linejoin': join }]);
        return out;
      }
      case 'c': case 'xr': return ['circle', Object.assign({ cx: a[0], cy: a[1], r: a[2] }, stroke(a[3], c))];
      case 'C': return shrink(a[3]) ? ['circle', { cx: a[0], cy: a[1], r: r3(Math.max(0.1, a[2] + shrink(a[3]))), fill: c }] : ['circle', Object.assign({ cx: a[0], cy: a[1], r: a[2] }, both(a[3], c))];
      case 'd': return ['circle', { cx: a[0], cy: a[1], r: r3(Math.max(0.1, a[2] + delta)), fill: c }];
      case 'xd': return ['circle', { cx: a[0], cy: a[1], r: r3(Math.max(0.1, a[2] - delta)), fill: c }];
      case 'o': case 'xo': return ['circle', { cx: a[0], cy: a[1], r: r3(Math.max(0, a[2] * K)), fill: c }];
      case 'r': case 'R': if (t === 'R' && shrink(a[5])) return box(a[0], a[1], a[2], a[3], a[4], shrink(a[5]), c);
        return ['rect', Object.assign({ x: a[0], y: a[1], width: a[2], height: a[3], rx: R(a[4], a[2], a[3]) }, t === 'R' ? both(a[5], c) : stroke(a[5], c))];
      case 'b': return box(a[0], a[1], a[2], a[3], a[4], delta, c);
      case 'xb': return box(a[0], a[1], a[2], a[3], a[4], -delta, c);
    }
    return null;
  };
  // pintor: cada grupo de recortes enmascara lo dibujado hasta ese momento
  let cur = [];
  let mask = null;
  for (let i = 0; i < ops.length; i++) {
    const op = ops[i];
    if (CUT[op[0]]) {
      if (!mask) {
        const id = newId();
        mask = ['mask', { id: id, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 24, height: 24 }, [['rect', { width: 24, height: 24, fill: '#fff' }]]];
        defs.push(mask);
        cur = [['g', { mask: 'url(#' + id + ')' }, cur]];
      }
      const e = el(op, '#000', true);
      if (e && Array.isArray(e[0])) mask[2].push.apply(mask[2], e); else mask[2].push(e);
    } else {
      mask = null;
      const e = el(op, color);
      if (e && Array.isArray(e[0])) cur.push.apply(cur, e); else cur.push(e);
    }
  }
  return { defs: defs, nodes: cur };
}

/**
 * Árbol SVG de un icono.
 * @param icon datos del icono
 * @param o { variant, weight, corners, color, secondaryColor, secondaryOpacity, idPrefix }
 */
export function renderIcon(icon, o) {
  o = o || {};
  icon = unpack(icon);
  let variant = o.variant || 'outline';
  if (variant === 'depth') variant = 'shadow'; // nombre antiguo
  const color = o.color || 'currentColor';
  const fixed = !!icon.f;
  const w = strokeWidth(o.weight);
  const K = fixed ? 1 : w / 2;
  let corners = fixed ? 'round' : o.corners || 'round';
  const prefix = (o.idPrefix || 'yi-' + icon.n + '-' + variant + '-' + K + '-' + corners + '-').replace(/[^\w-]/g, '_');
  const sec = o.secondaryColor || color;
  const secOp = o.secondaryOpacity == null ? 0.4 : o.secondaryOpacity;

  if (variant === 'pixel') {
    const pw = PIXEL_BY_WEIGHT[fixed ? 'regular' : nearestWeight(w)];
    // datos nuevos: un solo bitmap (se engorda aquí); antiguos: un bitmap por grosor
    const px = typeof icon.p === 'string' ? dilate(bits(icon.p), fixed ? 0 : pw[0]) : bits(icon.p[pw[0]]);
    return [['path', { d: pixelPath(px, corners, pw[1]), fill: color }]];
  }
  const solidOps = icon.s || icon.o;
  const layer = (ops, k, c, p) => paint(ops, k, corners, c, prefix + (p || ''));
  const out = [];
  const defs = [];
  const add = (r, wrap) => {
    defs.push.apply(defs, r.defs);
    if (wrap) out.push(['g', wrap, r.nodes]); else out.push.apply(out, r.nodes);
  };
  // brillo de bubble y 3d: blanco sobre colores oscuros y negro sobre colores claros (p. ej. en modo oscuro)
  const shine = (bk, dark, light) => {
    const h = icon.h;
    if (!h || !h.length) return;
    const c = shineColor(color);
    const a = { fill: c, opacity: c === '#000' ? dark : light };
    if (typeof h === 'string' || typeof h[0] === 'string') { out.push(['path', Object.assign({ d: typeof h === 'string' ? h : h[0] }, a)]); return; }
    // datos compactos: elipse [cx, cy, rx, ry, e] recortada con la forma encogida e unidades
    const id = prefix + 'hl';
    const r = paint(solidOps, bk - h[4], corners, '#fff', id);
    defs.push.apply(defs, r.defs);
    defs.push(['mask', { id: id, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 24, height: 24 }, r.nodes]);
    out.push(['g', { mask: 'url(#' + id + ')' }, [['path', Object.assign({ d: ellipseD(h[0], h[1], h[2], h[3], -30) }, a)]]]);
  };

  switch (variant) {
    case 'solid':
      add(layer(solidOps, K, color));
      break;
    case 'duotone':
      // capa secundaria: la silueta (forma solid sin recortes, con trazo fino)
      if (icon.t) out.push(['path', { d: icon.t, fill: sec, opacity: secOp }]);
      else if (!fixed) add(layer(solidOps.filter((op) => !CUT[op[0]]), 0.5, sec, 't'), { opacity: secOp });
      add(layer(icon.o, K, color));
      break;
    case 'sketch':
      // trazo a mano alzada: líneas dobles y temblorosas
      add(paint(icon.k || icon.o, K * 0.85, corners === 'sharp' ? 'sharp' : 'round', color, prefix, icon.n));
      break;
    case 'bubble': {
      // burbuja: formas rellenas e infladas con un brillo arriba a la izquierda
      corners = corners === 'sharp' ? 'round' : corners === 'round' ? 'soft' : 'rounder';
      add(paint(solidOps, Math.max(K, 1.1), corners, color, prefix));
      shine(Math.max(K, 1.1), 0.4, 0.6);
      break;
    }
    case 'ink':
      // línea artística: trazo fino e irregular, con pausas de pluma y brillos
      add(paint(icon.k || icon.o, K * 0.55, corners === 'sharp' ? 'sharp' : 'round', color, prefix, icon.n + 'ink', 'ink'));
      break;
    case '3d': {
      // 3D = shadow + bubble + gradient, todo sutil: sombra extruida suave, forma inflada con degradado y brillo
      corners = corners === 'sharp' ? 'round' : corners === 'round' ? 'soft' : 'rounder';
      const bk = Math.max(K, 1.1);
      const sh = [];
      for (let i = 4; i >= 1; i--) {
        const r = paint(solidOps, bk, corners, sec, prefix + 'e' + i);
        defs.push.apply(defs, r.defs);
        sh.push(['g', { transform: 'translate(' + r3(i * 0.45) + ' ' + r3(i * 0.45) + ')' }, r.nodes]);
      }
      out.push(['g', { opacity: 0.28 }, sh]);
      add(paint(solidOps, bk, corners, color, prefix + 'f'), { mask: fadeMask(defs, prefix + 'fm', 1, 0.42) });
      shine(bk, 0.3, 0.5);
      break;
    }
    case 'shadow': {
      // sombra: extrusión suave y semitransparente hacia abajo a la derecha
      const steps = [];
      const dd = [];
      for (let i = 5; i >= 1; i--) {
        const r = layer(icon.o, K, sec, 'e' + i);
        dd.push.apply(dd, r.defs);
        steps.push(['g', { transform: 'translate(' + r3(i * 0.4) + ' ' + r3(i * 0.4) + ')' }, r.nodes]);
      }
      defs.push.apply(defs, dd);
      out.push(['g', { opacity: o.secondaryOpacity == null ? 0.42 : o.secondaryOpacity }, steps]);
      add(layer(icon.o, K, color, 'c'));
      break;
    }
    case 'neon': {
      // neón: halo difuso alrededor del trazo (sin filtros, funciona en React Native)
      add(layer(icon.o, K * 4.2, sec, 'a'), { opacity: 0.14 });
      add(layer(icon.o, K * 2.8, sec, 'b'), { opacity: 0.24 });
      add(layer(icon.o, K * 1.8, sec, 'd'), { opacity: 0.4 });
      add(layer(icon.o, K, color, 'c'));
      // núcleo del tubo de neón, más claro
      add(layer(icon.o, K * 0.4, '#fff', 'w'), { opacity: 0.7 });
      break;
    }
    case 'gradient': {
      if (o.secondaryColor) {
        // de un color a otro (colores literales: el id incluye los colores para no mezclarse con otros iconos)
        const id = (prefix + 'g' + color + o.secondaryColor).replace(/[^\w-]/g, '_');
        defs.push(['linearGradient', { id: id, x1: 0, y1: 0, x2: 24, y2: 24, gradientUnits: 'userSpaceOnUse' }, [
          ['stop', { offset: 0.05, 'stop-color': color }], ['stop', { offset: 1, 'stop-color': o.secondaryColor }],
        ]]);
        add(layer(solidOps, K, 'url(#' + id + ')'));
      } else add(layer(solidOps, K, color), { mask: fadeMask(defs, prefix + 'gm', 1, 0.3) });
      break;
    }
    default:
      add(layer(icon.o, K, color));
  }
  return defs.length ? [['defs', {}, defs]].concat(out) : out;
}

// Elipse girada `rot` grados como path (react-native-svg no tiene <ellipse> en todas las versiones)
function ellipseD(cx, cy, rx, ry, rot) {
  const a = (rot * Math.PI) / 180, dx = rx * Math.cos(a), dy = rx * Math.sin(a);
  const arc = 'A' + rx + ' ' + ry + ' ' + rot + ' 1 1 ';
  return 'M' + r3(cx + dx) + ' ' + r3(cy + dy) + arc + r3(cx - dx) + ' ' + r3(cy - dy) + arc + r3(cx + dx) + ' ' + r3(cy + dy) + 'Z';
}

// Máscara de opacidad en diagonal (de `from` a `to`): no depende del color, así que puede compartir id.
function fadeMask(defs, id, from, to) {
  defs.push(['linearGradient', { id: id + 'w', x1: 0, y1: 0, x2: 24, y2: 24, gradientUnits: 'userSpaceOnUse' }, [
    ['stop', { offset: 0.1, 'stop-color': '#fff', 'stop-opacity': from }],
    ['stop', { offset: 1, 'stop-color': '#fff', 'stop-opacity': to }],
  ]]);
  defs.push(['mask', { id: id, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 24, height: 24 }, [['rect', { width: 24, height: 24, fill: 'url(#' + id + 'w)' }]]]);
  return 'url(#' + id + ')';
}

// Mezcla un color con negro (k = proporción del color). Literales en JS; currentColor con color-mix de CSS.
function mixColor(color, k) {
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color);
  if (m) {
    const h = m[1].length === 3 ? m[1].replace(/./g, '$&$&') : m[1];
    const c = [0, 2, 4].map((i) => Math.round(parseInt(h.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0'));
    return '#' + c.join('');
  }
  return 'color-mix(in oklab, ' + color + ' ' + Math.round(k * 100) + '%, #000)';
}

// Color del brillo: blanco o negro según lo claro que sea el color del icono.
// Con colores literales se calcula aquí; con currentColor lo decide el navegador (color relativo de CSS).
function shineColor(color) {
  let r, g, b;
  let m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color);
  if (m) {
    const h = m[1].length === 3 ? m[1].replace(/./g, '$&$&') : m[1];
    r = parseInt(h.slice(0, 2), 16); g = parseInt(h.slice(2, 4), 16); b = parseInt(h.slice(4, 6), 16);
  } else if ((m = /^rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)/i.exec(color))) {
    r = +m[1]; g = +m[2]; b = +m[3];
  } else if (/^(white|#fff)$/i.test(color)) return '#000';
  else return 'oklch(from currentColor calc((0.7 - l) * 1000) 0 0)';
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 165 ? '#000' : '#fff';
}

function nearestWeight(w) {
  let best = 'regular', diff = 99;
  for (const k in WEIGHTS) {
    const dd = Math.abs(WEIGHTS[k] - w);
    if (dd < diff) { diff = dd; best = k; }
  }
  return best;
}

const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
/** Serializa un árbol SVG a texto. */
export function serialize(nodes) {
  let s = '';
  for (let i = 0; i < nodes.length; i++) {
    const n = nodes[i];
    if (!n) continue;
    s += '<' + n[0];
    for (const k in n[1]) if (n[1][k] != null) s += ' ' + k + '="' + esc(n[1][k]) + '"';
    s += n[2] && n[2].length ? '>' + serialize(n[2]) + '</' + n[0] + '>' : '/>';
  }
  return s;
}

/** SVG completo como texto. opts: { size, color, variant, weight, corners, title, className } */
export function toSvg(icon, o) {
  o = o || {};
  const size = o.size == null ? 24 : o.size;
  const title = o.title ? '<title>' + esc(o.title) + '</title>' : '';
  return '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="0 0 24 24"' +
    (o.className ? ' class="' + esc(o.className) + '"' : '') + (o.title ? ' role="img"' : ' aria-hidden="true"') + '>' +
    title + serialize(renderIcon(icon, o)) + '</svg>';
}

/** kebab-case -> camelCase (para React y React Native). */
export function camelAttrs(a) {
  const out = {};
  for (const k in a) out[k.indexOf('-') < 0 ? k : k.replace(/-(\w)/g, (_, c) => c.toUpperCase())] = a[k];
  return out;
}

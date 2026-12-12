// Representación de un icono como lista de operaciones ("trazos vivos") y sus derivados.
//
// La función draw() de cada icono se ejecuta UNA vez en modo grabación y produce `ops`.
// A partir de ops:
//   compile(ops, {stroke, corners}) -> path relleno (para fuentes y SVG estáticos)
//   solidify(ops)                   -> ops del estilo "solid" (formas cerradas rellenas, detalles recortados)
//   silhouette(ops)                 -> capa secundaria del estilo "duotone"
//   pixelate(d)                     -> estilo "pixel" (rasterizado a la cuadrícula 24x24)
//   encodeOps(ops)                  -> datos compactos para el render en tiempo real (JS)
import {
  paper, opts, toItem, circlePath, rrect, strokeToOutline, unite, fillet, sharpen, pathData, STROKE, GRID, CORNERS,
} from './geometry.mjs';

// Tipos de operación (mismo código que usa el renderer en tiempo real):
//  s  trazo          [d, w]          S  relleno+trazo  [d, w]        f  relleno   [d]
//  c  circunferencia [cx,cy,r,w]     C  círculo relleno+trazo [cx,cy,r,w]
//  d  disco          [cx,cy,r]       o  punto (escala con el grosor) [cx,cy,r]
//  r  rect. trazo    [x,y,w,h,rx,sw] R  rect. relleno+trazo [x,y,w,h,rx,sw]   b  rect. relleno [x,y,w,h,rx]
//  recortes: x [d]  X [d,w]  xd [cx,cy,r]  xo [cx,cy,r]  xb [x,y,w,h,rx]  xr [cx,cy,r,w]
export const CUTS = new Set(['x', 'X', 'xd', 'xo', 'xb', 'xr']);

/** Ejecuta draw() y devuelve la lista de operaciones. */
export function record(draw) {
  const ops = [];
  const op = (t) => (...a) => ops.push([t, ...a]);
  draw({
    s: op('s'), fill: op('f'), solid: op('S'), circle: op('c'), disc: op('d'), dot: (cx, cy, r = 1.25) => ops.push(['o', cx, cy, r]),
    rect: (x, y, w, h, rx = 2, sw) => ops.push(['r', x, y, w, h, rx, sw]),
    box: (x, y, w, h, rx = 0) => ops.push(['b', x, y, w, h, rx]),
    cut: op('x'), cutS: op('X'), cutDisc: op('xd'), cutBox: (x, y, w, h, rx = 0) => ops.push(['xb', x, y, w, h, rx]), cutRing: op('xr'),
  });
  if (!ops.length) throw new Error('icono vacío');
  return ops;
}

const rxFor = (rx, corners) => (corners === 'sharp' ? 0 : rx + (CORNERS[corners] || 0) * 0.6);
const dFor = (d, corners) => (CORNERS[corners] ? fillet(d, CORNERS[corners]) || d : d);

/** Geometría (paper item) de una operación. */
function geom(op, { stroke = STROKE, corners = 'round', fixed = false } = {}) {
  const K = fixed ? 1 : stroke / STROKE;
  const cr = fixed ? 'round' : corners;
  const W = (w) => (w ?? STROKE) * K;
  const P = (x, y) => new paper.Point(x, y);
  const ring = (cx, cy, r, w) => circlePath(P(cx, cy), r + w / 2).subtract(circlePath(P(cx, cy), Math.max(0.01, r - w / 2)), opts);
  const [t, ...a] = op;
  // los rellenos crecen (o se estrechan) con el grosor, igual que en el renderer en tiempo real
  const delta = K - 1;
  const grow = (item, d, dl) => {
    if (Math.abs(dl) < 1e-6) return item;
    const band = strokeToOutline(d, Math.abs(2 * dl), cr);
    return dl > 0 ? item.unite(band, opts) : item.subtract(band, opts);
  };
  switch (t) {
    case 'f': return grow(toItem(a[0]), a[0], delta);
    case 'x': return grow(toItem(a[0]), a[0], -delta);
    case 'd': return circlePath(P(a[0], a[1]), Math.max(0.1, a[2] + delta));
    case 'xd': return circlePath(P(a[0], a[1]), Math.max(0.1, a[2] - delta));
    case 'b': case 'xb': {
      const g = t === 'b' ? delta : -delta;
      const [x, y, w, h, rx] = a;
      const rr = cr === 'sharp' ? 0 : rx ? rxFor(rx, cr) + g : Math.max(0, g);
      return rrect(x - g, y - g, Math.max(0.01, w + 2 * g), Math.max(0.01, h + 2 * g), Math.max(0, rr));
    }
    case 's': case 'X': return strokeToOutline(dFor(a[0], cr), W(a[1]), cr);
    case 'S': { const d = dFor(a[0], cr); return toItem(d).unite(strokeToOutline(d, W(a[1]), cr), opts); }
    case 'c': case 'xr': return ring(a[0], a[1], a[2], W(a[3]));
    case 'C': return circlePath(P(a[0], a[1]), a[2] + W(a[3]) / 2);
    case 'o': case 'xo': return circlePath(P(a[0], a[1]), a[2] * K);
    case 'r': case 'R': {
      const [x, y, w, h, rx] = a, sw = W(a[5]), k = sw / 2, rr = rxFor(rx, cr);
      const outer = rrect(x - k, y - k, w + sw, h + sw, cr === 'sharp' ? 0 : rr + k);
      return t === 'R' ? outer : outer.subtract(rrect(x + k, y + k, w - sw, h - sw, cr === 'sharp' ? 0 : rr - k), opts);
    }
    default: throw new Error('operación desconocida: ' + t);
  }
}

/** Compila las operaciones a un único path relleno. */
export function compile(ops, o = {}) {
  let acc = null;
  for (const op of ops) {
    const g = geom(op, o);
    if (CUTS.has(op[0])) { if (acc) acc = acc.subtract(g, opts); } else acc = acc ? acc.unite(g, opts) : g;
  }
  const frame = rrect(0, 0, GRID, GRID, 0);
  const result = acc.intersect(frame, opts);
  result.reorient(true, true);
  return { item: result, d: pathData(result) };
}

const area = (it) => Math.abs(it.area || 0);
const isClosedD = (d) => /z\s*$/i.test(d.trim()) || /z\s*m/i.test(d);

/**
 * Deriva el estilo "solid": las formas cerradas que no están dentro de otra se rellenan;
 * lo que queda dentro de una forma rellena se convierte en recorte (como en los iconos solid habituales).
 */
export function solidify(ops) {
  let acc = null;
  const out = [];
  for (const op of ops) {
    const [t, ...a] = op;
    if (CUTS.has(t)) { out.push(op); if (acc) acc = acc.subtract(geom(op), opts); continue; }
    const closable = t === 'c' || t === 'r' || (t === 's' && isClosedD(a[0])) || t === 'S';
    // versión rellena de la operación
    const filledOp = t === 'c' ? ['C', ...a] : t === 'r' ? ['R', ...a] : t === 's' && closable ? ['S', ...a] : op;
    const g = geom(filledOp);
    const inside = acc ? area(g.intersect(acc, opts)) / Math.max(1e-6, area(g)) > 0.55 : false;
    if (!inside) { out.push(filledOp); acc = acc ? acc.unite(g, opts) : g; continue; }
    // dentro de una forma rellena -> recorte
    let cut;
    if (t === 'c') cut = ['xd', a[0], a[1], a[2]];
    else if (t === 'r') cut = ['xb', a[0], a[1], a[2], a[3], a[4]];
    else if (t === 'S' || (t === 's' && closable)) cut = ['x', a[0]];
    else if (t === 's') cut = ['X', a[0], a[1]];
    else if (t === 'f') cut = ['x', a[0]];
    else if (t === 'd') cut = ['xd', ...a];
    else if (t === 'o') cut = ['xo', ...a];
    else if (t === 'b') cut = ['xb', ...a];
    else cut = null;
    if (cut) { out.push(cut); acc = acc.subtract(geom(cut), opts); } else out.push(op);
  }
  return out;
}

/** Silueta (contorno exterior relleno, sin huecos) para la capa secundaria del duotone. */
export function silhouette(ops, fixed) {
  const { item } = compile(ops, { stroke: 1, fixed });
  const kids = item.children ? item.children : [item];
  const outer = kids.filter((k) => k.clockwise).map((k) => new paper.Path({ segments: k.segments.map((s) => s.clone()), closed: true, insert: false }));
  const u = unite(outer);
  return u ? pathData(u) : null;
}

/** Rasteriza un path a la cuadrícula 24x24 (estilo pixel). */
export function pixelate(item, res = 24, ss = 3, threshold = 4) {
  // aplana a polígonos y calcula la cobertura por celda con scanlines (regla nonzero)
  const flat = item.clone({ insert: false });
  const kids = flat.children ? flat.children : [flat];
  const edges = [];
  for (const k of kids) {
    k.flatten(0.05);
    const pts = k.segments.map((s) => s.point);
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i], q = pts[(i + 1) % pts.length];
      if (p.y !== q.y) edges.push([p.x, p.y, q.x, q.y]);
    }
  }
  const cell = GRID / res;
  const count = new Uint8Array(res * res);
  for (let row = 0; row < res; row++) {
    for (let sy = 0; sy < ss; sy++) {
      const y = row * cell + ((sy + 0.5) / ss) * cell;
      const xs = [];
      for (const [x1, y1, x2, y2] of edges) {
        if ((y1 <= y && y2 > y) || (y2 <= y && y1 > y)) xs.push([x1 + ((y - y1) / (y2 - y1)) * (x2 - x1), y2 > y1 ? 1 : -1]);
      }
      xs.sort((u, v) => u[0] - v[0]);
      let wind = 0, k = 0;
      for (let col = 0; col < res; col++) {
        for (let sx = 0; sx < ss; sx++) {
          const x = col * cell + ((sx + 0.5) / ss) * cell;
          while (k < xs.length && xs[k][0] <= x) { wind += xs[k][1]; k++; }
          if (wind !== 0) count[row * res + col]++;
        }
      }
    }
  }
  // tramos horizontales por fila -> rectángulos; y bitmap compacto (base64) para el render en tiempo real
  const on = (i) => count[i] >= threshold;
  let d = '';
  for (let row = 0; row < res; row++) {
    let col = 0;
    while (col < res) {
      if (on(row * res + col)) {
        const start = col;
        while (col < res && on(row * res + col)) col++;
        d += `M${start * cell} ${row * cell}h${(col - start) * cell}v${cell}h-${(col - start) * cell}z`;
      } else col++;
    }
  }
  let b64 = '';
  for (let i = 0; i < res * res; i += 6) {
    let v = 0;
    for (let b = 0; b < 6; b++) v = (v << 1) | (i + b < res * res && on(i + b) ? 1 : 0);
    b64 += B64[v];
  }
  return { d: d || 'M0 0', b64 };
}
const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

/**
 * Codifica las operaciones para el render en tiempo real.
 * Los trazos con esquinas llevan además sus variantes redondeadas (soft / rounder).
 */
export function encodeOps(ops, fixed) {
  return ops.map((op) => {
    const [t, ...a] = op;
    const out = [t, ...a];
    // variantes de esquinas: [suave, muy redonda, afilada]
    const variants = (d) => [fillet(d, CORNERS.soft), fillet(d, CORNERS.rounder), sharpen(d)];
    if (!fixed && (t === 's' || t === 'S' || t === 'X')) {
      const v = variants(a[0]);
      if (v.some(Boolean)) { while (out.length < 3) out.push(null); out.push(...v); }
    }
    if (!fixed && (t === 'f' || t === 'x')) {
      const v = variants(a[0]);
      if (v.some(Boolean)) out.push(...v);
    }
    while (out.length > 1 && out[out.length - 1] == null) out.pop();
    return out.map((v) => (typeof v === 'number' ? Math.round(v * 1000) / 1000 : v));
  });
}

// ---------------------------------------------------------------- sketch (a mano alzada)
// Se guardan solo los puntos de muestra de cada trazo (en décimas, como diferencias). El temblor lo añade
// el renderer al dibujar, con una semilla fija por icono, así que siempre sale igual y pesa poco.
function samplePoints(d, step = 2.2) {
  const src = toItem(d);
  const paths = src.children ? src.children : [src];
  const out = [];
  for (const path of paths) {
    const L = path.length;
    if (L < 0.05) continue;
    const offs = new Set([0, L]);
    let acc = 0;
    for (const c of path.curves) { acc += c.length; offs.add(Math.min(acc, L)); }
    const n = Math.max(2, Math.ceil(L / step));
    for (let i = 1; i < n; i++) offs.add((i / n) * L);
    const sorted = [...offs].sort((a, b) => a - b).filter((v, i, arr) => i === 0 || v - arr[i - 1] > 0.6);
    const pts = sorted.map((off) => path.getPointAt(Math.min(off, L - 1e-6)) || path.getPointAt(L));
    let enc = '', px = 0, py = 0;
    for (const p of pts) {
      const x = Math.round(p.x * 10), y = Math.round(p.y * 10);
      enc += (enc ? ' ' : '') + (x - px) + ' ' + (y - py);
      px = x; py = y;
    }
    out.push([enc, path.closed ? 1 : 0]);
  }
  return out;
}
const circleD = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
const rectD = (x, y, w, h, rx) => pathData(rrect(x, y, w, h, rx));

/** Estilo "sketch": cada trazo pasa a ser una polilínea de muestra ('P') que el renderer dibuja temblorosa. */
export function sketchOps(ops) {
  const out = [];
  for (const op of ops) {
    const [t, ...a] = op;
    let d = null, w = null;
    if (t === 's') { d = a[0]; w = a[1]; }
    else if (t === 'c') { d = circleD(a[0], a[1], a[2]); w = a[3]; }
    else if (t === 'r') { d = rectD(a[0], a[1], a[2], a[3], a[4] ?? 2); w = a[5]; }
    else if (t === 'S') { out.push(['f', a[0]]); d = a[0]; w = a[1]; }
    if (!d) { out.push(op); continue; }
    for (const [enc, closed] of samplePoints(d)) out.push(w == null && !closed ? ['P', enc] : ['P', enc, w ?? null, closed]);
  }
  return out;
}

/** Brillo (arriba a la izquierda) y sombra (abajo a la derecha) del estilo "bubble", dentro de la forma. */
export function highlight(ops, fixed) {
  const r = highlightSpot(ops, fixed);
  return r && r.d;
}

/**
 * Brillo como path (d) y como elipse ({cx, cy, rx, ry, e}: centro, radios y cuánto se encoge la forma). El paquete
 * guarda solo la elipse y el renderer la recorta con la forma encogida al dibujar (pesa mucho menos que el path).
 */
export function highlightSpot(ops, fixed) {
  const { item } = compile(ops, { fixed });
  const b = item.bounds;
  if (b.width < 4 || b.height < 4) return null;
  const erode = (e) => {
    let er = item.clone({ insert: false });
    for (const [dx, dy] of [[e, 0], [-e, 0], [0, e], [0, -e], [e * 0.7, e * 0.7], [-e * 0.7, -e * 0.7], [e * 0.7, -e * 0.7], [-e * 0.7, e * 0.7]]) {
      const moved = item.clone({ insert: false });
      moved.translate(new paper.Point(dx, dy));
      er = er.intersect(moved, opts);
    }
    return er;
  };
  const spot = (er, fx, fy, rx, ry, rot) => {
    const ell = new paper.Path.Ellipse({ center: [b.x + b.width * fx, b.y + b.height * fy], radius: [b.width * rx, b.height * ry], insert: false });
    ell.rotate(rot);
    const r = er.intersect(ell, opts);
    return Math.abs(r.area || 0) > 0.6 ? pathData(r) : null;
  };
  const r2 = (n) => Math.round(n * 100) / 100;
  for (const e of [1.6, 1.1]) {
    const d = spot(erode(e), 0.34, 0.3, 0.24, 0.15, -30);
    if (d) return { d, cx: r2(b.x + b.width * 0.34), cy: r2(b.y + b.height * 0.3), rx: r2(b.width * 0.24), ry: r2(b.height * 0.15), e };
  }
  return null;
}

// ---------------------------------------------------------------- pixel-art (líneas de 1 píxel)
// Rasteriza la LÍNEA CENTRAL de cada trazo en una rejilla res x res, quitando los escalones dobles
// ("pixel perfect"), como el pixel-art hecho a mano. Los rellenos se rellenan por celdas.
export function pixelArt(ops, res = 16) {
  const cell = GRID / res;
  const px = new Uint8Array(res * res);
  const idx = (x, y) => (x >= 0 && y >= 0 && x < res && y < res ? y * res + x : -1);
  const toCell = (p) => [Math.min(res - 1, Math.max(0, Math.floor(p.x / cell))), Math.min(res - 1, Math.max(0, Math.floor(p.y / cell)))];
  const centers = function* () { for (let y = 0; y < res; y++) for (let x = 0; x < res; x++) yield [x, y, new paper.Point((x + 0.5) * cell, (y + 0.5) * cell)]; };
  const fillItem = (item, v) => { for (const [x, y, c] of centers()) if (item.contains(c)) px[idx(x, y)] = v; };
  const line = (d, v, closed) => {
    const src = toItem(d);
    for (const path of src.children ? src.children : [src]) {
      const L = path.length;
      if (L < 0.01) { const c = toCell(path.firstSegment.point); px[idx(c[0], c[1])] = v; continue; }
      let cells = [];
      for (let o = 0; o <= L; o += 0.12) {
        const c = toCell(path.getPointAt(Math.min(o, L - 1e-6)));
        const last = cells[cells.length - 1];
        if (!last || last[0] !== c[0] || last[1] !== c[1]) cells.push(c);
      }
      // pixel perfect: quita el píxel de una esquina en L cuando la diagonal ya conecta
      const out = [];
      for (let i = 0; i < cells.length; i++) {
        const a = out[out.length - 1], b = cells[i], c = cells[i + 1];
        if (a && c && Math.abs(a[0] - c[0]) === 1 && Math.abs(a[1] - c[1]) === 1 && (a[0] === b[0] || a[1] === b[1])) continue;
        out.push(b);
      }
      for (const [x, y] of out) px[idx(x, y)] = v;
    }
  };
  const circleD = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
  for (const op of ops) {
    const [t, ...a] = op;
    const cut = CUTS.has(t) ? 0 : 1;
    switch (t) {
      case 's': line(a[0], 1); break;
      case 'c': line(circleD(a[0], a[1], a[2]), 1); break;
      case 'r': line(pathData(rrect(a[0], a[1], a[2], a[3], a[4] ?? 2)), 1); break;
      case 'o': { const c = toCell(new paper.Point(a[0], a[1])); px[idx(c[0], c[1])] = 1; break; }
      case 'xo': { const c = toCell(new paper.Point(a[0], a[1])); px[idx(c[0], c[1])] = 0; break; }
      // trazos de recorte anchos (huecos alrededor de una barra): se limpian las celdas que tapan
      case 'X': case 'xr': fillItem(geom(op), 0); break;
      default: fillItem(geom(op), cut); // rellenos y recortes con forma
    }
  }
  return px;
}

/** Bitmap -> base64 y path (rectángulos por tramos). dilate: engorda las líneas (grosores gruesos). */
export function encodePixels(px, res = 16, dilate = 0) {
  let bm = px;
  if (dilate) {
    const nb = new Uint8Array(bm);
    for (let y = 0; y < res; y++) for (let x = 0; x < res; x++) {
      if (!bm[y * res + x]) continue;
      // 1: negrita pixel (engorda a la derecha); 2: líneas de 2 píxeles (derecha y abajo)
      const dirs = dilate === 1 ? [[1, 0]] : [[1, 0], [0, 1], [1, 1]];
      for (const [dx, dy] of dirs) { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < res && Y < res) nb[Y * res + X] = 1; }
    }
    bm = nb;
  }
  const cell = GRID / res;
  let d = '', b64 = '';
  for (let y = 0; y < res; y++) {
    let x = 0;
    while (x < res) {
      if (bm[y * res + x]) { const s = x; while (x < res && bm[y * res + x]) x++; d += `M${s * cell} ${y * cell}h${(x - s) * cell}v${cell}h-${(x - s) * cell}z`; } else x++;
    }
  }
  for (let i = 0; i < res * res; i += 6) {
    let v = 0;
    for (let b = 0; b < 6; b++) v = (v << 1) | (i + b < res * res && bm[i + b] ? 1 : 0);
    b64 += B64[v];
  }
  return { d: d || 'M0 0', b64 };
}

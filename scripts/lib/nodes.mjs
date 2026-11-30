// Convierte el árbol SVG del renderer en tiempo real ([tag, attrs, children]) en un único contorno relleno
// (paper), para generar fuentes de los estilos que se dibujan en tiempo real (sketch, ink, bubble, pixel).
// Las capas semitransparentes (opacity < 1) se ignoran: van en fuentes aparte o en CSS.
import { paper, opts, toItem, circlePath, rrect, strokeToOutline, unite, pathData, GRID } from './geometry.mjs';

const P = (x, y) => new paper.Point(+x, +y);
const isNone = (v) => v == null || v === 'none';
const isBlack = (v) => v === '#000';

function shape(tag, a) {
  const join = a['stroke-linejoin'] === 'miter' ? 'sharp' : 'round';
  const sw = +a['stroke-width'] || 0;
  const filled = !isNone(a.fill);
  const stroked = !isNone(a.stroke) && sw > 0;
  const parts = [];
  if (tag === 'path') {
    if (filled) parts.push(toItem(a.d));
    if (stroked) parts.push(strokeToOutline(a.d, sw, join));
  } else if (tag === 'circle') {
    const c = P(a.cx, a.cy), r = +a.r;
    if (filled) parts.push(circlePath(c, r + (stroked ? sw / 2 : 0)));
    else if (stroked) parts.push(circlePath(c, r + sw / 2).subtract(circlePath(c, Math.max(0.01, r - sw / 2)), opts));
  } else if (tag === 'rect') {
    const x = +a.x || 0, y = +a.y || 0, w = +a.width, h = +a.height, rx = +a.rx || 0, k = stroked ? sw / 2 : 0;
    const outer = rrect(x - k, y - k, w + 2 * k, h + 2 * k, join === 'sharp' ? 0 : rx + k);
    if (filled) parts.push(outer);
    else if (stroked) parts.push(outer.subtract(rrect(x + k, y + k, w - 2 * k, h - 2 * k, Math.max(0, rx - k)), opts));
  }
  return unite(parts);
}

function walk(nodes, masks) {
  let acc = null;
  for (const n of nodes) {
    if (!n) continue;
    const [tag, a = {}, kids = []] = n;
    if (tag === 'defs' || tag === 'linearGradient' || tag === 'stop' || tag === 'mask') continue;
    if (a.opacity != null && +a.opacity < 1) continue;
    let item;
    if (tag === 'g') {
      item = walk(kids, masks);
      if (item && a.mask) {
        const id = a.mask.replace(/^url\(#|\)$/g, '');
        const m = masks[id];
        if (m) {
          // máscara: blanco = visible, negro = oculto. Si tiene un rect blanco de fondo, solo recortan las formas negras.
          let hasBg = false, whites = null, blacks = null;
          for (const [t2, a2] of m) {
            if (t2 === 'rect' && +a2.width === 24 && a2.fill === '#fff' && !a2.x) { hasBg = true; continue; }
            const g = shape(t2, a2);
            if (!g) continue;
            if (isBlack(a2.fill) || isBlack(a2.stroke)) blacks = blacks ? blacks.unite(g, opts) : g;
            else whites = whites ? whites.unite(g, opts) : g;
          }
          if (hasBg) { if (blacks) item = item.subtract(whites ? blacks.subtract(whites, opts) : blacks, opts); }
          else {
            item = whites ? item.intersect(whites, opts) : null;
            if (item && blacks) item = item.subtract(blacks, opts);
          }
        }
      }
      if (item && a.transform) {
        const m = /translate\(([-\d.]+)[ ,]+([-\d.]+)\)/.exec(a.transform);
        if (m) item.translate(P(m[1], m[2]));
      }
    } else item = shape(tag, a);
    if (item) acc = acc ? acc.unite(item, opts) : item;
  }
  return acc;
}

function collectMasks(nodes, out = {}) {
  for (const n of nodes) {
    if (!n) continue;
    if (n[0] === 'mask') out[n[1].id] = n[2] || [];
    if (n[2]) collectMasks(n[2], out);
  }
  return out;
}

/** Árbol del renderer -> path relleno (cuadrícula 24x24). */
export function nodesToD(nodes) {
  const item = walk(nodes, collectMasks(nodes));
  if (!item) return 'M0 0h0.01v0.01h-0.01z';
  const frame = rrect(0, 0, GRID, GRID, 0);
  const r = item.intersect(frame, opts);
  r.reorient(true, true);
  return pathData(r);
}

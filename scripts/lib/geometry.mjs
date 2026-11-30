// Motor de geometría de youricons (paper.js).
// - strokeToOutline: convierte un trazo en contorno relleno (uniones redondas o en inglete)
// - fillet: redondea las esquinas de un path
// - helpers para construir paths (estrellas, polígonos, engranajes, elipses...)
import paper from 'paper';

paper.setup(new paper.Size(24, 24));

export const GRID = 24;
export const STROKE = 2; // grosor de trazo base en la cuadrícula de 24
const PRECISION = 3;
export const opts = { insert: false };

/** Grosores (ancho de trazo en la cuadrícula de 24). */
export const WEIGHTS = { thin: 1, light: 1.5, regular: 2, bold: 2.5, heavy: 3 };
/** Redondez de esquinas: radio extra para el fillet de paths y para los rectángulos. */
export const CORNERS = { sharp: 0, round: 0, soft: 1.5, rounder: 3 };

export function toItem(d) {
  return new paper.CompoundPath({ pathData: d, insert: false });
}
export const circlePath = (c, r) => new paper.Path.Circle({ center: c, radius: r, insert: false });
export const rrect = (x, y, w, h, rx) =>
  new paper.Path.Rectangle({ point: [x, y], size: [w, h], radius: Math.max(0, Math.min(rx, w / 2, h / 2)), insert: false });

// Banda (trazo) de una curva, sin extremos
function curveBand(curve, r) {
  if (curve.length < 1e-6) return null;
  const p1 = curve.point1;
  const p2 = curve.point2;
  if (curve.isStraight()) {
    const n = p2.subtract(p1).normalize().rotate(90).multiply(r);
    return new paper.Path({ segments: [p1.add(n), p2.add(n), p2.subtract(n), p1.subtract(n)], closed: true, insert: false });
  }
  const steps = Math.max(12, Math.ceil(curve.length * 4));
  const left = [];
  const right = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const p = curve.getPointAtTime(t);
    let n = curve.getNormalAtTime(t);
    if (!n || n.length === 0 || Number.isNaN(n.x)) n = curve.getNormalAtTime(Math.min(0.999, Math.max(0.001, t)));
    n = n.normalize().multiply(r);
    left.push(p.add(n));
    right.push(p.subtract(n));
  }
  const l = new paper.Path({ segments: left, insert: false });
  const rr = new paper.Path({ segments: right.reverse(), insert: false });
  l.simplify(0.02);
  rr.simplify(0.02);
  const band = new paper.Path({ insert: false });
  band.addSegments(l.segments.map((s) => s.clone()));
  band.addSegments(rr.segments.map((s) => s.clone()));
  band.closed = true;
  return band;
}

const tangentIn = (c) => c.getTangentAtTime(1) || c.point2.subtract(c.point1);
const tangentOut = (c) => c.getTangentAtTime(0) || c.point2.subtract(c.point1);

// Unión en inglete (miter) entre dos curvas, con límite como SVG (stroke-miterlimit=4)
function miterJoin(P, tIn, tOut, r, limit = 4) {
  const a = tIn.normalize();
  const b = tOut.normalize();
  const turn = Math.abs(a.getDirectedAngle(b));
  if (turn < 2) return [];
  const out = [];
  for (const s of [1, -1]) {
    const n1 = a.rotate(90).multiply(r * s);
    const n2 = b.rotate(90).multiply(r * s);
    const bis = n1.add(n2);
    const half = ((180 - turn) / 2) * (Math.PI / 180);
    const ratio = 1 / Math.max(1e-6, Math.sin(half));
    const pts = ratio <= limit && bis.length > 1e-6 ? [P, P.add(n1), P.add(bis.normalize(r * ratio)), P.add(n2)] : [P, P.add(n1), P.add(n2)];
    out.push(new paper.Path({ segments: pts, closed: true, insert: false }));
  }
  return out;
}

/**
 * Convierte un path SVG (como si tuviera stroke) en contorno relleno.
 * corners = 'sharp' -> uniones en inglete y extremos cuadrados; resto -> redondos.
 */
export function strokeToOutline(d, width = STROKE, corners = 'round') {
  const r = width / 2;
  const src = toItem(d);
  const paths = src.children ? src.children : [src];
  const parts = [];
  const sharp = corners === 'sharp';
  for (const path of paths) {
    const curves = path.curves.filter((c) => c.length > 1e-6);
    for (const c of curves) parts.push(curveBand(c, r));
    if (!curves.length) {
      const p = path.segments[0].point;
      parts.push(sharp ? rrect(p.x - r, p.y - r, 2 * r, 2 * r, 0) : circlePath(p, r));
      continue;
    }
    if (!sharp) {
      for (const seg of path.segments) parts.push(circlePath(seg.point, r));
      continue;
    }
    // uniones en inglete
    const n = curves.length;
    for (let i = 0; i < n; i++) {
      const next = curves[i + 1] || (path.closed ? curves[0] : null);
      if (next) parts.push(...miterJoin(curves[i].point2, tangentIn(curves[i]), tangentOut(next), r));
    }
    // extremos cuadrados
    if (!path.closed) {
      const first = curves[0], last = curves[n - 1];
      const capAt = (P, t) => {
        const u = t.normalize(r), nn = u.rotate(90);
        return new paper.Path({ segments: [P.add(nn), P.add(nn).add(u), P.subtract(nn).add(u), P.subtract(nn)], closed: true, insert: false });
      };
      parts.push(capAt(first.point1, tangentOut(first).multiply(-1)));
      parts.push(capAt(last.point2, tangentIn(last)));
    }
  }
  return unite(parts);
}

export function unite(items) {
  let acc = null;
  for (const it of items) {
    if (!it) continue;
    acc = acc ? acc.unite(it, opts) : it;
  }
  return acc;
}

// Sustituye arcos cortos entre dos tramos rectos (esquinas ya redondeadas) por la esquina viva.
function collapseSmallArcs(path) {
  let changed = false;
  for (let guard = 0; guard < 50; guard++) {
    const curves = path.curves;
    let done = false;
    for (let i = 0; i < curves.length && !done; i++) {
      const c = curves[i];
      if (c.isStraight() || c.length < 1e-6) continue;
      // tramo de curvas cortas consecutivas
      let j = i, len = 0;
      while (j < curves.length && !curves[j].isStraight() && len < 4.8) { len += curves[j].length; j++; }
      if (len >= 4.8 || (j >= curves.length && !path.closed)) continue;
      const prev = i > 0 ? curves[i - 1] : path.closed ? curves[curves.length - 1] : null;
      const next = j < curves.length ? curves[j] : path.closed ? curves[0] : null;
      if (!prev || !next || prev === next || !prev.isStraight() || !next.isStraight() || prev.length < 0.5 || next.length < 0.5) continue;
      const t1 = prev.point2.subtract(prev.point1), t2 = next.point2.subtract(next.point1);
      const turn = Math.abs(t1.getDirectedAngle(t2));
      if (turn < 40 || turn > 150) continue;
      const l1 = new paper.Line(prev.point1, prev.point2), l2 = new paper.Line(next.point1, next.point2);
      const X = l1.intersect(l2, true);
      if (!X || X.getDistance(c.point1) > 4) continue;
      // el primer segmento del tramo pasa a ser la esquina; se quitan los intermedios
      const A = c.segment1;
      const B = curves[j - 1].segment2;
      A.point = X; A.handleIn = new paper.Point(0, 0); A.handleOut = new paper.Point(0, 0);
      let sgm = A.next;
      while (sgm && sgm !== B) { const nx = sgm.next; sgm.remove(); sgm = nx; }
      if (B && B !== A && B.path) B.remove();
      changed = done = true;
    }
    if (!done) break;
  }
  return changed;
}

/** Convierte en esquina viva los arcos pequeños entre tramos rectos (para el estilo de esquinas "sharp"). */
export function sharpen(d) {
  const src = toItem(d);
  const paths = src.children ? [...src.children] : [src];
  let changed = false;
  for (const path of paths) if (collapseSmallArcs(path)) changed = true;
  return changed ? compact(src.getPathData(null, PRECISION)) : null;
}

/**
 * Redondea TODAS las esquinas de un path (también entre curvas y arcos) con un radio aproximado R.
 * Una esquina es un vértice donde la tangente cambia de golpe (> 8°).
 * Devuelve el path nuevo o null si no hay esquinas.
 */
export function fillet(d, R) {
  if (!R) return null;
  const src = toItem(d);
  const paths = src.children ? [...src.children] : [src];
  let changed = false;
  for (const path of paths) {
    // quita segmentos de longitud cero (p. ej. el cierre duplicado de "Z")
    for (let i = path.curves.length - 1; i >= 0; i--) if (path.curves[i] && path.curves[i].length < 1e-6 && path.segments.length > 2) path.curves[i].remove?.() ?? path.removeSegment(i + 1);
    // esquinas que ya estaban redondeadas con un arco pequeño: se convierten en esquina viva para
    // poder redondearlas con el radio pedido
    if (collapseSmallArcs(path)) changed = true;
    const n = path.segments.length;
    if (n < 2) continue;
    // esquinas: offset a lo largo del path y vecinas
    const corners = [];
    for (let i = 0; i < n; i++) {
      const seg = path.segments[i];
      const cin = seg.curve && seg.previous ? seg.previous.curve : null; // curva que llega
      const cout = seg.curve; // curva que sale
      if (!path.closed && (i === 0 || i === n - 1)) continue;
      const inC = i === 0 ? path.lastCurve : path.curves[i - 1];
      const outC = path.closed ? path.curves[i] : path.curves[i];
      if (!inC || !outC || inC.length < 1e-6 || outC.length < 1e-6) continue;
      const tIn = inC.getTangentAtTime(1), tOut = outC.getTangentAtTime(0);
      if (!tIn || !tOut || Math.abs(tIn.getDirectedAngle(tOut)) < 8) continue;
      corners.push({ offset: i === 0 ? 0 : path.curves.slice(0, i).reduce((a, c) => a + c.length, 0), a: Math.min(R, inC.length / 2, outC.length / 2), P: seg.point.clone() });
    }
    if (!corners.length) continue;
    changed = true;
    // de atrás hacia delante para que los offsets anteriores sigan siendo válidos
    corners.sort((x, y) => y.offset - x.offset);
    for (const c of corners) {
      const offA = c.offset - c.a < 0 ? path.length - c.a + c.offset : c.offset - c.a;
      const offB = c.offset + c.a;
      const locB = path.getLocationAt(Math.min(offB, path.length - 1e-6));
      const segB = locB ? path.divideAt(locB) || locB.segment : null;
      const locA = path.getLocationAt(offA);
      const segA = locA ? path.divideAt(locA) || locA.segment : null;
      if (!segA || !segB) continue;
      // quita los segmentos entre A y B (el vértice) y suaviza con asas hacia el antiguo vértice
      let s = segA.next;
      while (s && s !== segB) { const nx = s.next; s.remove(); s = nx; }
      segA.handleOut = c.P.subtract(segA.point).multiply(0.55);
      segB.handleIn = c.P.subtract(segB.point).multiply(0.55);
    }
  }
  return changed ? compact(src.getPathData(null, PRECISION)) : null;
}

const fmt = (n) => {
  const v = Math.round(n * 10 ** PRECISION) / 10 ** PRECISION;
  return Object.is(v, -0) ? '0' : String(v);
};

// Compacta el pathData: menos decimales, sin espacios redundantes
export function compact(d) {
  return d
    .replace(/-?\d*\.?\d+(e-?\d+)?/gi, (m) => fmt(parseFloat(m)))
    .replace(/,/g, ' ')
    .replace(/\s*([a-zA-Z])\s*/g, '$1')
    .replace(/ -/g, '-')
    .trim();
}
export const pathData = (item) => compact(item.getPathData(null, PRECISION));

// ---------- helpers de construcción (devuelven strings de path) ----------
const r3 = (n) => Math.round(n * 1000) / 1000;
export const pt = (cx, cy, r, deg) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [r3(cx + r * Math.cos(a)), r3(cy + r * Math.sin(a))];
};
export const poly = (points, closed = true) =>
  'M' + points.map((p) => p.join(' ')).join('L') + (closed ? 'Z' : '');
export const star = (cx, cy, R, r, n = 5, rot = 0) => {
  const pts = [];
  for (let i = 0; i < n * 2; i++) pts.push(pt(cx, cy, i % 2 ? r : R, rot + (i * 180) / n));
  return poly(pts);
};
export const regular = (cx, cy, R, n, rot = 0) => {
  const pts = [];
  for (let i = 0; i < n; i++) pts.push(pt(cx, cy, R, rot + (i * 360) / n));
  return poly(pts);
};
export const gear = (cx, cy, R, r, teeth = 8, tw = 0.45) => {
  const pts = [];
  const step = 360 / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const h = (step * tw) / 2;
    const b = (step * (1 - tw)) / 2;
    pts.push(pt(cx, cy, r, a - h - b * 0.55));
    pts.push(pt(cx, cy, R, a - h * 0.8));
    pts.push(pt(cx, cy, R, a + h * 0.8));
    pts.push(pt(cx, cy, r, a + h + b * 0.55));
  }
  return poly(pts);
};
// rayos radiales (sol, carga, etc.)
export const rays = (cx, cy, r1, r2, n, rot = 0) => {
  const out = [];
  for (let i = 0; i < n; i++) {
    const a = rot + (i * 360) / n;
    out.push('M' + pt(cx, cy, r1, a).join(' ') + 'L' + pt(cx, cy, r2, a).join(' '));
  }
  return out;
};
// elipse (opcionalmente rotada) como path SVG cerrado
export const ellipse = (cx, cy, rx, ry, rot = 0) => {
  const a = (rot * Math.PI) / 180;
  const p1 = [r3(cx + rx * Math.cos(a)), r3(cy + rx * Math.sin(a))];
  const p2 = [r3(cx - rx * Math.cos(a)), r3(cy - rx * Math.sin(a))];
  return `M${p1.join(' ')}A${rx} ${ry} ${rot} 1 1 ${p2.join(' ')}A${rx} ${ry} ${rot} 1 1 ${p1.join(' ')}Z`;
};

// Pasa un path de la cuadrícula 24x24 (y hacia abajo) a coordenadas de fuente (y hacia arriba).
export function toFontPath(d, scale, ascent) {
  const item = toItem(d);
  item.transform(new paper.Matrix(scale, 0, 0, -scale, 0, ascent));
  return compact(item.getPathData(null, 2));
}

// Escala y desplaza un path SVG (para adaptar logos con otro viewBox a la cuadrícula 24x24).
export function fit(d, scale, dx = 0, dy = 0) {
  const item = toItem(d);
  item.transform(new paper.Matrix(scale, 0, 0, scale, dx, dy));
  return compact(item.getPathData(null, 3));
}

export { paper };

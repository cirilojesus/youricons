// Compacta los datos de los iconos para el paquete (solo en el build; la web usa los datos tal cual).
// El renderer (scripts/runtime/render.mjs, unpack) los descomprime al dibujar y acepta también los datos sin
// compactar (p. ej. los iconos de la comunidad).
//
// - Paths: redondeados a 2 decimales (3 si tienen arcos, que son muy sensibles) corrigiendo el error acumulado de
//   las coordenadas relativas, y con los números en base 32 ("~2M..."): ocupan ~40 % menos que el texto.
// - Puntos del boceto (sketch, ink): enteros en base 32 ("~...").
// - Solid: las operaciones iguales a una del outline se guardan como referencia ["=S", i].
// - Pixel: un solo bitmap; los de bold y heavy se engordan al dibujar.
// - Brillo de bubble y 3d: solo la elipse [cx, cy, rx, ry, e]; se recorta con la forma al dibujar.
// - Duotone: sin silueta; la capa secundaria se dibuja con la forma solid sin recortes.
import svgpath from 'svgpath';

const DIG = '0123456789BDEFGIJKNOPRUWXYbdefgijknopruwxy!#$%()*+,-./:;=?@[]^_|';
/** Entero -> base 32 (zigzag para el signo; los 32 últimos símbolos indican que el número sigue). */
function num(n) {
  let z = n >= 0 ? 2 * n : -2 * n - 1, s = '';
  while (z >= 32) { s += DIG[32 + (z % 32)]; z = Math.floor(z / 32); }
  return s + DIG[z];
}

/** Path SVG redondeado a `p` decimales y sin ceros iniciales. */
export function tight(d, p = 2) {
  if (typeof d !== 'string' || !d) return d;
  // los arcos (A) son muy sensibles: si un arco es media elipse justa, mover un extremo 0,005 cambia su forma,
  // así que esos paths conservan los 3 decimales
  if (/a/i.test(d)) p = Math.max(p, 3);
  return svgpath(d).round(p).toString()
    .replace(/(^|[^\d.])0\.(\d)/g, '$1.$2')
    .replace(/(^|[^\d.])-0\.(\d)/g, '$1-.$2');
}

/** Path -> "~<decimales><comandos y números en base 32>". */
export function packPath(d, p = 2) {
  if (typeof d !== 'string' || !d) return d;
  if (/a/i.test(d)) p = Math.max(p, 3);
  const k = 10 ** p;
  let out = '~' + p;
  for (const m of tight(d, p).matchAll(/([MmLlHhVvCcSsQqTtAaZz])|(-?(?:\d+\.?\d*|\.\d+))/g)) {
    out += m[1] || num(Math.round(parseFloat(m[2]) * k));
  }
  return out;
}

/** Puntos del boceto ("dx dy dx dy..." enteros) -> "~<base 32>". */
const packPoints = (p) => (typeof p === 'string' ? '~' + p.trim().split(/\s+/).map((v) => num(+v)).join('') : p);

const packOps = (ops) => ops && ops.map((op) => op.map((v, i) => {
  if (!i || typeof v !== 'string') return v;
  return op[0] === 'P' && i === 1 ? packPoints(v) : packPath(v);
}));

// misma regla que el renderer: de trazo (s, S, X) a relleno (f, x) se quita el grosor
const STROKES = { s: 1, S: 1, X: 1 };
const asType = (t, src) => [t].concat(STROKES[src[0]] && !STROKES[t] ? [src[1]].concat(src.slice(3)) : src.slice(1));
const J = JSON.stringify;
const refOps = (ops, base) => ops.map((op) => {
  const want = J(op);
  const i = base.findIndex((b) => J(asType(op[0], b)) === want);
  return i >= 0 ? ['=' + op[0], i] : op;
});

/**
 * Datos del renderer en tiempo real -> datos compactos.
 * extra: { spot } (elipse del brillo, de highlightSpot).
 */
export function packData(data, { spot } = {}) {
  const out = { n: data.n, o: packOps(data.o) };
  if (data.s) out.s = refOps(packOps(data.s), out.o);
  if (data.k) out.k = packOps(data.k);
  if (spot) out.h = [spot.cx, spot.cy, spot.rx, spot.ry, spot.e];
  out.p = Array.isArray(data.p) ? data.p[0] : data.p;
  if (data.f) { out.f = 1; if (data.t) out.t = packPath(data.t, 1); }
  return out;
}

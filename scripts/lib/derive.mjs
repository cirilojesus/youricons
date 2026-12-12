// Datos del renderer en tiempo real de un icono (todos los estilos, grosores y redondeces), a partir de sus ops.
// Lo usan el build (scripts/build.mjs) y la web (para que los iconos de la comunidad salgan en todos los
// estilos al momento, sin esperar a la siguiente versión del paquete). Mismo resultado en los dos sitios.
import { compile, solidify, silhouette, pixelate, pixelArt, encodePixels, encodeOps, sketchOps, highlightSpot, record } from './icon.mjs';
import { STROKE } from './geometry.mjs';

const J = JSON.stringify;
const PX = 16;

/**
 * { name, ops, solidOps, fixed, regular? } -> { data, pixelD, duo, spot }
 * `regular`: el outline ya compilado en grosor normal (si el build lo tiene a mano, se reutiliza).
 */
export function runtimeData({ name, ops, solidOps, fixed, regular }) {
  let pix;
  if (fixed) pix = [pixelate((regular || compile(ops, { fixed, stroke: STROKE })).item, PX, 4, 7)];
  else {
    const bm = pixelArt(ops, PX);
    pix = [encodePixels(bm, PX, 0), encodePixels(bm, PX, 1), encodePixels(bm, PX, 2)];
  }
  const duo = fixed ? null : silhouette(ops);
  const enc = encodeOps(ops, fixed);
  const encS = encodeOps(solidOps, fixed);
  const data = { n: name, o: enc };
  if (J(encS) !== J(enc)) data.s = encS;
  if (!fixed) data.k = encodeOps(sketchOps(ops), true);
  if (duo) data.t = duo;
  const spot = highlightSpot(solidOps, fixed);
  if (spot) data.h = spot.d;
  data.p = fixed ? pix[0].b64 : pix.map((x) => x.b64);
  if (fixed) data.f = 1;
  return { data, pixelD: pix[0].d, duo, spot };
}

/** Icono de la comunidad ({ fills: [d], strokes: [{d, w}] }) -> datos del renderer. */
export function communityData(name, { fills = [], strokes = [] }, fixed = false) {
  const ops = record(({ fill, s }) => { fills.forEach((d) => fill(d)); strokes.forEach((x) => s(x.d, x.w)); });
  const solidOps = fixed ? ops : solidify(ops);
  return runtimeData({ name, ops, solidOps, fixed }).data;
}

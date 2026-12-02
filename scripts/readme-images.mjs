// Imágenes del README (GitHub y npm): se generan con el mismo renderer que la librería y se publican con la web
// en assets/readme/ (npm no muestra imágenes relativas, por eso van con URL completa).
//   iconos.svg    muestra de iconos
//   estilos.svg   un icono en los 11 estilos
//   ajustes.svg   grosores y esquinas
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const INK = '#25264F', MUTED = '#6B6C8F', ACCENT = '#E8078F', BG = '#F7F7FC', LINE = '#E4E4EF';
const FONT = `font-family="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"`;
const MONO_VARIANTS = ['outline', 'solid', 'pixel', 'sketch', 'ink'];

export async function readmeImages(dist, out) {
  const { toSvg } = await import(pathToFileURL(join(dist, 'render.mjs')).href);
  const { icons } = await import(pathToFileURL(join(dist, 'all.mjs')).href);
  mkdirSync(out, { recursive: true });
  // cada icono como <svg> anidado en (x, y); los ids de degradados y máscaras ya son únicos por icono y estilo
  const at = (name, x, y, size, opts = {}) => toSvg(icons[name], { size, ...opts }).replace('<svg ', `<svg x="${x}" y="${y}" `);
  const card = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">` +
    `<rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="20" fill="${BG}" stroke="${LINE}"/>${body}</svg>\n`;
  const label = (x, y, t, color = MUTED, size = 13, weight = 600) =>
    `<text x="${x}" y="${y}" text-anchor="middle" ${FONT} font-size="${size}" font-weight="${weight}" fill="${color}">${t}</text>`;

  // muestra de iconos: 2 filas de 16, algunos en el color de la marca
  const sample = ['home', 'search', 'heart', 'bell', 'settings', 'user', 'message', 'calendar', 'camera', 'music-note', 'cloud-sun', 'map', 'rocket', 'shopping-cart', 'lock', 'star',
    'folder', 'code', 'smartphone', 'wifi', 'bar-chart', 'clock', 'leaf', 'cat', 'planet', 'gift', 'bus', 'trophy', 'lightbulb', 'party-popper', 'dumbbell', 'sofa'].filter((n) => icons[n]);
  const per = 16, cell = 56, padX = 32, padY = 28;
  const iw = padX * 2 + per * cell, ih = padY * 2 + Math.ceil(sample.length / per) * cell;
  writeFileSync(join(out, 'iconos.svg'), card(iw, ih, sample.map((n, i) => {
    const x = padX + (i % per) * cell + 12, y = padY + Math.floor(i / per) * cell + 12;
    return at(n, x, y, 32, { color: [2, 12, 19, 29].includes(i) ? ACCENT : INK });
  }).join('')));

  // los 11 estilos
  const VARIANTS = ['outline', 'solid', 'duotone', 'pixel', 'sketch', 'ink', 'bubble', 'shadow', '3d', 'neon', 'gradient'];
  const sw = 86, sx = 24;
  writeFileSync(join(out, 'estilos.svg'), card(sx * 2 + VARIANTS.length * sw, 136, VARIANTS.map((v, i) => {
    const cx = sx + i * sw + sw / 2;
    return at('rocket', cx - 24, 26, 48, { variant: v, color: MONO_VARIANTS.includes(v) ? INK : ACCENT }) + label(cx, 108, v);
  }).join('')));

  // grosores y esquinas
  const WEIGHTS = ['thin', 'light', 'regular', 'bold', 'heavy'], CORNERS = ['sharp', 'round', 'soft', 'rounder'];
  const aw = 92, ax = 28, gap = 40;
  const cornersX = ax + WEIGHTS.length * aw + gap;
  const aW = cornersX + CORNERS.length * aw + ax;
  writeFileSync(join(out, 'ajustes.svg'), card(aW, 172,
    label(ax + (WEIGHTS.length * aw) / 2, 34, 'GROSOR', INK, 12, 700) + label(cornersX + (CORNERS.length * aw) / 2, 34, 'ESQUINAS', INK, 12, 700) +
    `<line x1="${cornersX - gap / 2}" y1="28" x2="${cornersX - gap / 2}" y2="148" stroke="${LINE}"/>` +
    WEIGHTS.map((w, i) => { const cx = ax + i * aw + aw / 2; return at('settings', cx - 22, 56, 44, { weight: w, color: INK }) + label(cx, 136, w); }).join('') +
    CORNERS.map((c, i) => { const cx = cornersX + i * aw + aw / 2; return at('star', cx - 22, 56, 44, { corners: c, weight: 'bold', color: i === 1 ? ACCENT : INK }) + label(cx, 136, c); }).join('')));
}

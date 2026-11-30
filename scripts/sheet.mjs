// Hoja de contacto (SVG) para revisar visualmente los iconos. Ábrela en el navegador.
// Uso: node scripts/sheet.mjs <salida.svg> [--cats a,b] [--names x,y] [--variant outline|solid|duotone|pixel]
//                                          [--weight thin|light|regular|bold|heavy] [--corners sharp|round|soft|rounder]
import { writeFileSync } from 'node:fs';
import { loadIcons } from './lib/load.mjs';
import { compile, silhouette, pixelate } from './lib/icon.mjs';
import { WEIGHTS } from './lib/geometry.mjs';

const args = process.argv.slice(2);
const out = args[0] && !args[0].startsWith('--') ? args[0] : 'sheet.svg';
const opt = (k, def) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : def; };
const cats = opt('cats') && new Set(opt('cats').split(','));
const names = opt('names') && new Set(opt('names').split(','));
const variant = opt('variant', 'outline');
const stroke = WEIGHTS[opt('weight', 'regular')];
const corners = opt('corners', 'round');

const icons = await loadIcons({ filter: (d) => (!cats || d.categories.some((c) => cats.has(c))) && (!names || names.has(d.name)) });
const cols = 12, cell = 88, pad = 20;
const rows = Math.ceil(icons.length / cols);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const paths = (ic) => {
  const o = { stroke, corners, fixed: ic.fixed };
  if (variant === 'pixel') return `<path d="${pixelate(compile(ic.ops, o).item)}"/>`;
  if (variant === 'solid') return `<path d="${compile(ic.solidOps, o).d}"/>`;
  const main = `<path d="${compile(ic.ops, o).d}"/>`;
  return variant === 'duotone' && !ic.fixed ? `<path opacity=".4" d="${silhouette(ic.ops)}"/>${main}` : main;
};
const body = icons.map((ic, i) => {
  const x = (i % cols) * cell, y = Math.floor(i / cols) * (cell + 16);
  return `<g transform="translate(${x + pad / 2},${y + 6})"><rect width="${cell - pad}" height="${cell - pad}" fill="#f3f3f3"/>` +
    `<g transform="scale(${(cell - pad) / 24})">${paths(ic)}</g></g>` +
    `<text x="${x + cell / 2}" y="${y + cell}" font-size="10" font-family="Helvetica, Arial" text-anchor="middle">${esc(ic.name)}</text>`;
}).join('');
const W = cols * cell, H = rows * (cell + 16);
writeFileSync(out, `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="100%" height="100%" fill="#fff"/>${body}</svg>\n`);
console.log(`${icons.length} iconos (${variant}, ${stroke}px, ${corners}) -> ${out}`);

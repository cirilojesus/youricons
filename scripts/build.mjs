// Build principal de youricons.
// A partir de icons/*.mjs (y icons/svg/**) genera tres paquetes npm, separados por peso (cada uno instala solo
// lo que necesita):
//   youricons         dist/ -> datos + renderer JS, sprite, fuentes woff2, CSS, web component,
//                     dist/react, dist/vue, dist/react-native, dist/angular (este lo compila ng-packagr)
//   youricons-svg     dist/<estilo>/<nombre>.svg -> SVG estáticos sueltos
//   youricons-native  dist/fonts (TTF), dist/android, dist/ios -> recursos nativos y fuentes de React Native
// y además packages/flutter (paquete de pub.dev).
//
// Arquitectura: cada icono se guarda como "trazos vivos" (ops) y se dibuja en tiempo real, de modo que
// el grosor, la redondez y el estilo (outline/solid/duotone/pixel) se eligen al usarlo. Solo las fuentes
// necesitan versiones precalculadas.
import { mkdirSync, writeFileSync, readFileSync, existsSync, rmSync, copyFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { loadIcons, ROOT } from './lib/load.mjs';
import { compile, CUTS } from './lib/icon.mjs';
import { runtimeData } from './lib/derive.mjs';
import { toSvg as runtimeSvg, renderIcon, VARIANTS } from './runtime/render.mjs';
import { nodesToD } from './lib/nodes.mjs';
import { buildSvgFont } from './lib/font.mjs';
import { nativeTtf } from './lib/ttf.mjs';
import { packData, packPath, tight } from './lib/pack.mjs';
import { WEIGHTS as STROKES, toItem } from './lib/geometry.mjs';

const require = createRequire(import.meta.url);
const svg2ttf = require('svg2ttf');
// WOFF2 con el compresor oficial de Google (WebAssembly): transforma los contornos y pesa un 12% menos
const wawoff2 = require('wawoff2');

const PKG = (...p) => join(ROOT, 'packages', ...p);
const VERSION = JSON.parse(readFileSync(PKG('youricons', 'package.json'), 'utf8')).version;
const FONT_FAMILY = 'YourIcons';
const PREFIX = 'yi';
const PUA_START = 0xe001;
const RUNTIME = readFileSync(join(ROOT, 'scripts', 'runtime', 'render.mjs'), 'utf8');

// grosores: nombre -> peso CSS y sufijo de archivo
const WEIGHTS = [
  { key: 'thin', css: 100, Suffix: '-Thin' },
  { key: 'light', css: 300, Suffix: '-Light' },
  { key: 'regular', css: 400, Suffix: '' },
  { key: 'bold', css: 600, Suffix: '-Bold' },
  { key: 'heavy', css: 800, Suffix: '-Heavy' },
];

const write = (file, content) => {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
};
const clean = (dir) => { if (existsSync(dir)) rmSync(dir, { recursive: true, force: true }); };

// ---------- nombres ----------
const pascal = (n) => n.split('-').filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join('');
const camel = (n) => { const p = pascal(n); return p[0].toLowerCase() + p.slice(1); };
const snake = (n) => n.replace(/-/g, '_');
const dataName = (n) => PREFIX + pascal(n); // yiArrowLeft
const compName = (n) => 'Yi' + pascal(n); // YiArrowLeft
const hex = (cp) => cp.toString(16);
const J = JSON.stringify;
const BANNER = `/*! youricons v${VERSION} | MIT */`;
// ESM -> CJS para nuestros propios módulos generados
const toCjs = (src) =>
  src.replace(/^export function (\w+)/gm, 'function $1').replace(/^export const (\w+) =/gm, 'const $1 =');
const exportedNames = (src) => [...src.matchAll(/^export (?:function|const) (\w+)/gm)].map((m) => m[1]);

// ---------- 1. iconos + codepoints estables ----------
console.time('build');
const icons = await loadIcons();
const cpFile = join(ROOT, 'icons', 'codepoints.json');
const codepoints = existsSync(cpFile) ? JSON.parse(readFileSync(cpFile, 'utf8')) : {};
let next = Math.max(PUA_START - 1, ...Object.values(codepoints)) + 1;
for (const ic of icons) {
  if (!(ic.name in codepoints)) codepoints[ic.name] = next++;
  ic.cp = codepoints[ic.name];
}
write(cpFile, JSON.stringify(Object.fromEntries(Object.entries(codepoints).sort((a, b) => a[1] - b[1])), null, 2) + '\n');

// ---------- 2. derivados de cada icono ----------
let duoKept = 0;
for (const ic of icons) {
  const o = { fixed: ic.fixed };
  ic.out = {}; // outline compilado por grosor
  ic.sol = {}; // solid compilado por grosor
  for (const w of WEIGHTS) {
    ic.out[w.key] = compile(ic.ops, { ...o, stroke: STROKES[w.key] });
    ic.sol[w.key] = ic.fixed ? ic.out[w.key] : compile(ic.solidOps, { ...o, stroke: STROKES[w.key] });
  }
  // datos del renderer en tiempo real (mismo módulo que usa la web para los iconos de la comunidad)
  const rt = runtimeData({ name: ic.name, ops: ic.ops, solidOps: ic.solidOps, fixed: ic.fixed, regular: ic.out.regular });
  ic.data = packData(rt.data, { spot: rt.spot });
  ic.shine = rt.data.h; // brillo como path, para la fuente Shine
  // duotone: el renderer dibuja la capa secundaria con la forma solid sin recortes (no hace falta guardarla). Si en
  // este icono esa forma se aleja de la silueta real (p. ej. contornos hechos con trazos abiertos), se guarda la silueta.
  if (rt.duo) {
    const layer = compile(ic.solidOps.filter((op) => !CUTS.has(op[0])), { stroke: 1, fixed: ic.fixed }).item;
    const sil = toItem(rt.duo);
    sil.reorient(true, true);
    const area = (it) => Math.abs(it.area || 0);
    const off = area(sil.unite(layer, { insert: false })) - area(sil.intersect(layer, { insert: false }));
    if (off / Math.max(area(sil), 1e-6) > 0.03) { ic.data.t = packPath(rt.duo, 1); duoKept++; }
  }
  ic.d = tight(ic.out.regular.d); // outline normal compacto (sprite, Android, iOS)
  ic.pixel = rt.pixelD;
  ic.duo = rt.duo;
}
const catCount = new Set(icons.flatMap((i) => i.categories)).size;
console.log(`  duotone: ${duoKept} iconos guardan su silueta; el resto la dibuja el renderer`);
console.log(`✔ ${icons.length} iconos en ${catCount} categorías (${VARIANTS.length} estilos x 5 grosores x 4 redondeces en tiempo real)`);

const svgOf = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">${inner}</svg>`;

// ---------- 3. núcleo: youricons ----------
const CORE = PKG('youricons', 'dist');
const SVGS = PKG('youricons-svg', 'dist');
const NATIVE = PKG('youricons-native', 'dist');
clean(CORE); clean(SVGS); clean(NATIVE);
// README (página del paquete en npm) y LICENSE: npm solo incluye los que están en la carpeta del paquete
copyFileSync(join(ROOT, 'README.md'), PKG('youricons', 'README.md'));
for (const p of ['youricons', 'youricons-svg', 'youricons-native']) copyFileSync(join(ROOT, 'LICENSE'), PKG(p, 'LICENSE'));

// SVG estáticos (grosor normal), en su propio paquete: youricons-svg/dist/<estilo>/<nombre>.svg,
// generados con el mismo renderer que los componentes
for (const ic of icons) {
  for (const v of VARIANTS) write(join(SVGS, v, `${ic.name}.svg`), runtimeSvg(ic.data, { variant: v }) + '\n');
}
write(
  join(CORE, 'sprite', 'youricons.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n` +
    icons.map((ic) => `  <symbol id="${PREFIX}-${ic.name}" viewBox="0 0 24 24"><path d="${ic.d}"/></symbol>`).join('\n') +
    `\n</svg>\n`,
);

const meta = icons.map(({ name, categories, tags, cp }) => ({ name, categories, tags, unicode: hex(cp) }));
write(join(CORE, 'icons.json'), JSON.stringify(meta, null, 2) + '\n');
const glyphmap = Object.fromEntries(icons.map((ic) => [ic.name, ic.cp]));
write(join(CORE, 'glyphmap.json'), JSON.stringify(glyphmap, null, 2) + '\n');

// ---- fuentes ----
const EMPTY = 'M0 0h0.01v0.01h-0.01z';
// caché de glifos generados con el renderer (son lentos de calcular): node_modules/.cache/youricons-glyphs.json
const CACHE_FILE = join(ROOT, 'node_modules', '.cache', 'youricons-glyphs.json');
const glyphCache = existsSync(CACHE_FILE) ? JSON.parse(readFileSync(CACHE_FILE, 'utf8')) : {};
const usedKeys = new Set();
function runtimeGlyph(ic, variant, weight) {
  const key = createHash('sha1').update(J(ic.data) + variant + weight + RUNTIME.length).digest('hex').slice(0, 16);
  usedKeys.add(key);
  if (!glyphCache[key]) glyphCache[key] = nodesToD(renderIcon(ic.data, { variant, weight }));
  return glyphCache[key];
}
const hash = (buf) => createHash('sha1').update(buf).digest('hex').slice(0, 10);
const FONTS = [
  ...WEIGHTS.map((w) => ({ cssFamily: FONT_FAMILY, css: w.css, file: `youricons${w.Suffix.toLowerCase()}`, native: FONT_FAMILY + w.Suffix, glyph: (ic) => ic.out[w.key].d, variant: 'outline', weight: w.key })),
  ...WEIGHTS.map((w) => ({ cssFamily: FONT_FAMILY + ' Solid', css: w.css, file: `youricons-solid${w.Suffix.toLowerCase()}`, native: `${FONT_FAMILY}-Solid${w.Suffix}`, glyph: (ic) => ic.sol[w.key].d, variant: 'solid', weight: w.key })),
  // estilos que se dibujan en tiempo real: la fuente se genera con el mismo renderer (pixel, sketch, ink, bubble)
  ...['pixel', 'sketch', 'ink', 'bubble'].flatMap((v) => WEIGHTS.map((w) => ({
    cssFamily: `${FONT_FAMILY} ${pascal(v)}`, css: w.css, file: `youricons-${v}${w.Suffix.toLowerCase()}`, native: `${FONT_FAMILY}-${pascal(v)}${w.Suffix}`,
    glyph: (ic) => runtimeGlyph(ic, v, w.key), variant: v, weight: w.key,
  }))),
  // capas secundarias (se superponen con ::after): duotone y el brillo de bubble
  { cssFamily: FONT_FAMILY + ' Duotone', css: 400, file: 'youricons-duotone', native: FONT_FAMILY + '-Duotone', glyph: (ic) => ic.duo || EMPTY, variant: 'duotone', weight: 'regular' },
  { cssFamily: FONT_FAMILY + ' Shine', css: 400, file: 'youricons-shine', native: FONT_FAMILY + '-Shine', glyph: (ic) => ic.shine || EMPTY, variant: 'shine', weight: 'regular' },
];
for (const f of FONTS) {
  const svgFont = buildSvgFont(icons.map((ic) => ({ ...ic, d: f.glyph(ic) })), { family: f.native });
  f.ttf = Buffer.from(
    svg2ttf(svgFont, {
      copyright: 'youricons - MIT License',
      description: 'youricons icon font',
      url: 'https://github.com/youricons/youricons',
      version: VERSION.replace(/^(\d+\.\d+).*/, '$1'),
    }).buffer,
  );
  f.woff2 = Buffer.from(await wawoff2.compress(f.ttf));
  f.native_ttf = nativeTtf(f.ttf); // Android, iOS, React Native y Flutter: sin ligaduras ni nombres (~70 KB menos)
  f.hash = hash(f.woff2);
  write(join(CORE, 'fonts', `${f.file}.woff2`), f.woff2);
}
write(CACHE_FILE, JSON.stringify(Object.fromEntries([...usedKeys].map((k) => [k, glyphCache[k]]))));
const fontTotal = FONTS.reduce((a, f) => a + f.woff2.length, 0);
console.log(`✔ ${FONTS.length} fuentes (woff2 ${(fontTotal / 1024).toFixed(0)}KB en total, ${(FONTS[2].woff2.length / 1024).toFixed(0)}KB la normal)`);

// ---- CSS ----
function css(fontPath) {
  // ?v=<hash del contenido>: si una fuente cambia, cambia su URL y el navegador no usa una copia vieja en caché
  const faces = FONTS.map((f) => `@font-face { font-family: '${f.cssFamily}'; font-style: normal; font-weight: ${f.css}; font-display: block; src: url('${fontPath}${f.file}.woff2?v=${f.hash}') format('woff2'); }`).join('\n');
  return `${BANNER}
${faces}
.${PREFIX} {
  font-family: '${FONT_FAMILY}' !important;
  font-style: normal;
  font-weight: 400;
  font-variant: normal;
  font-synthesis: none;
  font-feature-settings: 'liga';
  text-transform: none;
  letter-spacing: normal;
  word-wrap: normal;
  white-space: nowrap;
  direction: ltr;
  line-height: 1;
  display: inline-block;
  vertical-align: -0.125em;
  speak: never;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}
/* estilos (todos funcionan también como fuente) */
${['solid', 'pixel', 'sketch', 'ink', 'bubble'].map((v) => `.${PREFIX}.${PREFIX}-${v} { font-family: '${FONT_FAMILY} ${pascal(v)}' !important; }`).join('\n')}
.${PREFIX}.${PREFIX}-duotone, .${PREFIX}.${PREFIX}-bubble { position: relative; }
.${PREFIX}.${PREFIX}-duotone::after, .${PREFIX}.${PREFIX}-bubble::after { font-weight: 400; position: absolute; left: 0; top: 0; }
.${PREFIX}.${PREFIX}-duotone::after { font-family: '${FONT_FAMILY} Duotone'; color: var(--yi-secondary-color, inherit); opacity: var(--yi-secondary-opacity, 0.4); }
.${PREFIX}.${PREFIX}-bubble::after {
  font-family: '${FONT_FAMILY} Shine'; opacity: 0.6;
  /* brillo blanco sobre colores oscuros y negro sobre colores claros (modo oscuro) */
  color: #fff; color: oklch(from currentColor calc((0.7 - l) * 1000) 0 0);
}
/* 3D, neón y degradado: efectos CSS sobre las fuentes outline y solid */
.${PREFIX}.${PREFIX}-shadow { text-shadow: ${[1, 2, 3, 4, 5].map((i) => `${(i * 0.4 / 24).toFixed(4)}em ${(i * 0.4 / 24).toFixed(4)}em 0 color-mix(in srgb, var(--yi-secondary-color, currentColor) 42%, transparent)`).join(', ')}; }
.${PREFIX}.${PREFIX}-3d {
  /* 3D = shadow + bubble + gradient (sutil): fuente bubble, brillo encima y sombra extruida suave */
  font-family: '${FONT_FAMILY} Bubble' !important; position: relative;
  text-shadow: ${[1, 2, 3, 4].map((i) => `${(i * 0.45 / 24).toFixed(4)}em ${(i * 0.45 / 24).toFixed(4)}em 0 color-mix(in srgb, var(--yi-secondary-color, currentColor) 26%, transparent)`).join(', ')};
}
.${PREFIX}.${PREFIX}-3d::after {
  font-family: '${FONT_FAMILY} Shine'; font-weight: 400; position: absolute; left: 0; top: 0; opacity: 0.5; text-shadow: none;
  color: #fff; color: oklch(from currentColor calc((0.7 - l) * 1000) 0 0);
}
.${PREFIX}.${PREFIX}-neon { text-shadow: 0 0 .03em #fff, 0 0 .06em var(--yi-secondary-color, currentColor), 0 0 .14em var(--yi-secondary-color, currentColor), 0 0 .3em var(--yi-secondary-color, currentColor); }
.${PREFIX}.${PREFIX}-gradient {
  font-family: '${FONT_FAMILY} Solid' !important;
  background: linear-gradient(135deg, currentColor 5%, var(--yi-secondary-color, color-mix(in srgb, currentColor 30%, transparent)));
  -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
}
/* grosor de línea */
${WEIGHTS.map((w) => `.${PREFIX}-${w.key} { font-weight: ${w.css}; }`).join('\n')}
/* SVG en línea (<svg class="yi-svg">) con el mismo tamaño que la fuente */
.${PREFIX}-svg { width: 1em; height: 1em; fill: currentColor; vertical-align: -0.125em; display: inline-block; }
/* tamaños */
.${PREFIX}-xs { font-size: 0.75em; }
.${PREFIX}-sm { font-size: 0.875em; }
.${PREFIX}-lg { font-size: 1.333em; line-height: 0.75em; vertical-align: -0.25em; }
${[2, 3, 4, 5].map((n) => `.${PREFIX}-${n}x { font-size: ${n}em; }`).join('\n')}
.${PREFIX}-fw { width: 1.25em; text-align: center; }
/* animaciones y transformaciones */
.${PREFIX}-spin { animation: ${PREFIX}-spin 1.2s linear infinite; }
.${PREFIX}-pulse { animation: ${PREFIX}-spin 1s steps(8) infinite; }
@keyframes ${PREFIX}-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
.${PREFIX}-rotate-90 { transform: rotate(90deg); }
.${PREFIX}-rotate-180 { transform: rotate(180deg); }
.${PREFIX}-rotate-270 { transform: rotate(270deg); }
.${PREFIX}-flip-h { transform: scaleX(-1); }
.${PREFIX}-flip-v { transform: scaleY(-1); }
@media (prefers-reduced-motion: reduce) { .${PREFIX}-spin, .${PREFIX}-pulse { animation: none; } }
/* iconos: cada clase solo guarda su carácter en --yi; ::before (y la capa ::after de duotone, bubble y 3d) lo pintan.
   Así cada icono ocupa una regla corta en vez de cuatro selectores. */
.${PREFIX}::before, .${PREFIX}.${PREFIX}-duotone::after, .${PREFIX}.${PREFIX}-bubble::after, .${PREFIX}.${PREFIX}-3d::after { content: var(--${PREFIX}); }
/* alias: yi-<nombre>-fill = yi-<nombre> en solid */
${icons.filter((ic) => ic.hasFill).map((ic) => `.${PREFIX}.${PREFIX}-${ic.name}-fill { font-family: '${FONT_FAMILY} Solid' !important; --${PREFIX}: '\\${hex(ic.cp)}'; }`).join('\n')}
${icons.map((ic) => `.${PREFIX}-${ic.name} { --${PREFIX}: '\\${hex(ic.cp)}'; }`).join('\n')}
`;
}
const minify = (s) =>
  s.replace(/\/\*(?!!)[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '').replace(/\s*([{}:;,])\s*/g, '$1').replace(/;}/g, '}');
write(join(CORE, 'css', 'youricons.css'), css('../fonts/'));
write(join(CORE, 'css', 'youricons.min.css'), minify(css('../fonts/')) + '\n');
write(
  join(CORE, 'scss', '_variables.scss'),
  `// youricons v${VERSION}\n$yi-font-family: '${FONT_FAMILY}' !default;\n$yi-font-path: '../fonts/' !default;\n$yi-icons: (\n` +
    icons.map((ic) => `  '${ic.name}': '\\${hex(ic.cp)}',`).join('\n') +
    `\n);\n`,
);

// ---- renderer + datos JS (ESM + CJS + d.ts) ----
write(join(CORE, 'render.mjs'), `${BANNER}\n${RUNTIME}`);
write(join(CORE, 'render.cjs'), `${BANNER}\n'use strict';\n${toCjs(RUNTIME)}Object.assign(exports, { ${exportedNames(RUNTIME).join(', ')} });\n`);
write(
  join(CORE, 'render.d.ts'),
  `export type YiWeightName = 'thin' | 'light' | 'regular' | 'bold' | 'heavy';
/** Grosor con nombre o ancho de trazo en la cuadrícula de 24 (p. ej. 1.75). */
export type YiWeight = YiWeightName | number;
export type YiCorners = 'sharp' | 'round' | 'soft' | 'rounder';
export type YiVariant = 'outline' | 'solid' | 'duotone' | 'pixel' | 'sketch' | 'ink' | 'bubble' | 'shadow' | '3d' | 'neon' | 'gradient' | 'depth';
/** Datos de un icono (trazos vivos). */
export interface YiIconData { readonly n: string; readonly o: readonly unknown[]; readonly s?: readonly unknown[]; readonly k?: readonly unknown[]; readonly t?: string; readonly h?: string | readonly string[] | readonly number[]; readonly p: string | readonly string[]; readonly f?: 1; }
export interface YiRenderOptions {
  /** Estilo: outline (por defecto), solid, duotone, pixel, sketch, ink, bubble, shadow, 3d, neon, gradient. */
  variant?: YiVariant;
  /** Grosor: 'thin' | 'light' | 'regular' | 'bold' | 'heavy' o un número (ancho de trazo, 2 = normal). */
  weight?: YiWeight;
  /** Esquinas: 'sharp' | 'round' (por defecto) | 'soft' | 'rounder'. */
  corners?: YiCorners;
  color?: string;
  /** Duotone, depth, neon y gradient: color y opacidad de la capa secundaria. */
  secondaryColor?: string;
  secondaryOpacity?: number;
  idPrefix?: string;
}
export type YiNode = [tag: string, attrs: Record<string, string | number>, children?: YiNode[]];
export interface ToSvgOptions extends YiRenderOptions { size?: number | string; className?: string; title?: string; }
export declare const WEIGHTS: Record<YiWeightName, number>;
export declare const CORNERS: Record<YiCorners, number>;
export declare const VARIANTS: YiVariant[];
export declare function renderIcon(icon: YiIconData, opts?: YiRenderOptions): YiNode[];
export declare function serialize(nodes: YiNode[]): string;
export declare function toSvg(icon: YiIconData, opts?: ToSvgOptions): string;
export declare function camelAttrs(a: Record<string, unknown>): Record<string, unknown>;
/** Datos de un icono listos para dibujar (descomprime los del paquete). */
export declare function unpack(icon: YiIconData): YiIconData;
`,
);
// cada icono como JSON.parse('...'): Hermes (React Native) lo guarda como un solo texto en vez de miles de
// instrucciones para crear arrays (el bytecode pesa la mitad), y los motores JS lo cargan más rápido
const JP = (data) => {
  const j = J(data);
  if (/['\\]/.test(j)) throw new Error('datos con comillas simples o barras: ' + data.n);
  return `JSON.parse('${j}')`;
};
write(join(CORE, 'index.mjs'), `${BANNER}\nexport * from './render.mjs';\n${icons.map((ic) => `export const ${dataName(ic.name)} = /*#__PURE__*/ ${JP(ic.data)};`).join('\n')}\n`);
write(
  join(CORE, 'index.cjs'),
  `${BANNER}\n'use strict';\nObject.assign(exports, require('./render.cjs'));\n${icons.map((ic) => `exports.${dataName(ic.name)} = ${JP(ic.data)};`).join('\n')}\n`,
);
const nameUnion = icons.map((ic) => J(ic.name)).join(' | ');
write(
  join(CORE, 'index.d.ts'),
  `export * from './render';\nimport type { YiIconData } from './render';\nexport type YiIconName = ${nameUnion};\n` +
    icons.map((ic) => `export declare const ${dataName(ic.name)}: YiIconData;`).join('\n') + '\n',
);

// mapa completo, para usar los iconos por nombre (<YIcon name="home" />).
// all.mjs/all.cjs NO copian los datos: los toman de index (una sola copia en el paquete).
const allIcons = (src) => `const _k = (n) => 'yi' + n.split('-').filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join('');
export const icons = {};
for (const n of ${J(icons.map((ic) => ic.name))}) icons[n] = ${src}[_k(n)];
`;
// youricons.js (para <script> desde un CDN) sí lleva los datos dentro: es un único archivo
const allInline = `export const icons = ${JP(Object.fromEntries(icons.map((ic) => [ic.name, ic.data])))};
`;
const allTail = `export const categories = {${icons.map((ic) => `${J(ic.name)}:${J(ic.categories)}`).join(',')}};
export const codepoints = {${icons.map((ic) => `${J(ic.name)}:${ic.cp}`).join(',')}};
export const names = /*#__PURE__*/ Object.keys(icons);
/** Datos de un icono por nombre, o null si no existe. "<nombre>-fill" devuelve el icono base ya en solid. */
export function getIcon(name) {
  if (icons[name]) return icons[name];
  if (name && name.slice(-5) === '-fill') {
    const base = icons[name.slice(0, -5)];
    if (base) { const u = unpack(base); return Object.assign({}, u, { o: u.s || u.o, s: undefined }); }
  }
  return null;
}
`;
const allBody = allIcons('I') + allTail;
write(join(CORE, 'all.mjs'), `${BANNER}\nimport * as I from './index.mjs';\nimport { unpack } from './render.mjs';\n${allBody}`);
write(join(CORE, 'all.cjs'), `${BANNER}\n'use strict';\nconst I = require('./index.cjs');\nconst { unpack } = require('./render.cjs');\n${toCjs(allBody)}Object.assign(exports, { ${exportedNames(allBody).join(', ')} });\n`);
write(
  join(CORE, 'all.d.ts'),
  `import type { YiIconName } from './index';
import type { YiIconData } from './render';
export declare const icons: Record<YiIconName, YiIconData>;
export declare const categories: Record<YiIconName, string[]>;
export declare const codepoints: Record<YiIconName, number>;
export declare const names: YiIconName[];
export declare function getIcon(name: YiIconName | string): YiIconData | null;
`,
);

// ---- Web Component <yi-icon> ----
const elementBody = `
const ATTRS = ['name', 'size', 'color', 'label', 'variant', 'weight', 'corners', 'secondary-color', 'secondary-opacity'];
class YiIconElement extends HTMLElement {
  static get observedAttributes() { return ATTRS; }
  connectedCallback() { this.render(); }
  attributeChangedCallback() { if (this.isConnected) this.render(); }
  render() {
    const g = (k) => this.getAttribute(k);
    const icon = getIcon(g('name') || '');
    this.style.display = this.style.display || 'inline-flex';
    this.style.verticalAlign = this.style.verticalAlign || '-0.125em';
    if (!icon) { this.innerHTML = ''; return; }
    const w = g('weight');
    this.innerHTML = toSvg(icon, {
      size: g('size') || '1em', color: g('color') || 'currentColor', title: g('label') || undefined,
      variant: g('variant') || undefined, weight: w && !isNaN(+w) ? +w : w || undefined, corners: g('corners') || undefined,
      secondaryColor: g('secondary-color') || undefined, secondaryOpacity: g('secondary-opacity') ? +g('secondary-opacity') : undefined,
    });
  }
}
if (typeof customElements !== 'undefined' && !customElements.get('yi-icon')) customElements.define('yi-icon', YiIconElement);
`;
write(join(CORE, 'element.mjs'), `${BANNER}\nimport { getIcon } from './all.mjs';\nimport { toSvg } from './render.mjs';\n${elementBody}\nexport { YiIconElement };\n`);
write(join(CORE, 'element.d.ts'), `export declare class YiIconElement extends HTMLElement { render(): void; }\n`);
write(
  join(CORE, 'youricons.js'),
  `${BANNER}\n(function (g) {\n${toCjs(RUNTIME)}\n${toCjs(allInline + allTail)}${elementBody}\ng.YourIcons = { icons: icons, names: names, categories: categories, codepoints: codepoints, getIcon: getIcon, renderIcon: renderIcon,\n  toSvg: function (name, o) { const ic = getIcon(name); return ic ? toSvg(ic, o) : ''; } };\n})(typeof window !== 'undefined' ? window : globalThis);\n`,
);

// ---- Android (vector drawables + fuentes + Kotlin) ----
const ANDROID = join(NATIVE, 'android');
for (const ic of icons) {
  write(
    join(ANDROID, 'res', 'drawable', `${PREFIX}_${snake(ic.name)}.xml`),
    `<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="24dp"
    android:height="24dp"
    android:viewportWidth="24"
    android:viewportHeight="24"
    android:tint="?attr/colorControlNormal">
  <path
      android:fillColor="@android:color/white"
      android:pathData="${ic.d}"/>
</vector>
`,
  );
}
const resName = (f) => f.native.toLowerCase().replace(/-/g, '_');
// las fuentes no se copian aquí (serían las mismas 32 TTF otra vez): `npx youricons-android-fonts` las copia de
// dist/fonts con estos nombres (resName)
write(
  join(ANDROID, 'YourIcons.kt'),
  `// youricons v${VERSION} - generado automáticamente, no editar.
// Uso (Compose): YiFontIcon(YourIcons.HOME, variant = YiVariant.Solid, weight = YiWeight.Bold)   (ver YourIconsCompose.kt)
// Uso (SVG):     Icon(painterResource(R.drawable.${PREFIX}_home), contentDescription = null)
package com.youricons

object YourIcons {
${icons.map((ic) => `    const val ${snake(ic.name).toUpperCase()} = "\\u${hex(ic.cp).toUpperCase()}"`).join('\n')}

    /** Mapa nombre -> glifo, útil para iconos dinámicos. */
    val all: Map<String, String> = mapOf(
${icons.map((ic) => `        "${ic.name}" to ${snake(ic.name).toUpperCase()},`).join('\n')}
    )
}
`,
);
const kt = (v) => v[0].toUpperCase() + v.slice(1);
const ktV = (v) => (v === '3d' ? 'ThreeD' : kt(v));
const fontFor = (variant, weight) => FONTS.find((f) => f.variant === variant && (!weight || f.weight === weight));
const FONT_VARIANTS = ['outline', 'solid', 'pixel', 'sketch', 'ink', 'bubble']; // estilos con fuente propia
// estilo -> fuente que usa (3D/neón/duotone usan la outline con efectos; el degradado, la solid)
const fontVariantOf = (v) => ({ duotone: 'outline', shadow: 'outline', neon: 'outline', gradient: 'solid', '3d': 'bubble' }[v] || v);
write(
  join(ANDROID, 'YourIconsCompose.kt'),
  `// Helper opcional para Jetpack Compose. Necesita las fuentes en res/font (npx youricons-android-fonts)
// IMPORTANTE: usa las fuentes de tu app (R.font...). Añade debajo de "package" el import del R de tu app,
// por ejemplo: import com.miempresa.miapp.R   (o cambia "package com.youricons" por el paquete de tu app).
package com.youricons

import androidx.compose.foundation.layout.Box
import androidx.compose.material3.LocalContentColor
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shadow
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.unit.TextUnit
import androidx.compose.ui.unit.sp

enum class YiVariant { ${VARIANTS.map((v) => ktV(v)).join(', ')} }
enum class YiWeight { ${WEIGHTS.map((w) => kt(w.key)).join(', ')} }

private fun fontRes(variant: YiVariant, weight: YiWeight): Int = when (variant) {
${VARIANTS.map((v) => `    YiVariant.${ktV(v)} -> when (weight) {\n${WEIGHTS.map((w) => `        YiWeight.${kt(w.key)} -> R.font.${resName(fontFor(fontVariantOf(v), w.key))}`).join('\n')}\n    }`).join('\n')}
}

/** YiFontIcon(YourIcons.HOME, variant = YiVariant.Neon) o por nombre: YiFontIcon(YourIcons.all.getValue("home")) */
@Composable
fun YiFontIcon(
    glyph: String,
    modifier: Modifier = Modifier,
    size: TextUnit = 24.sp,
    color: Color = LocalContentColor.current,
    variant: YiVariant = YiVariant.Outline,
    weight: YiWeight = YiWeight.Regular,
    secondaryColor: Color = color,
) {
    val px = size.value
    val style = when (variant) {
        YiVariant.Shadow -> TextStyle(shadow = Shadow(secondaryColor.copy(alpha = 0.42f), Offset(px * 0.08f, px * 0.08f), 0f))
        YiVariant.ThreeD -> TextStyle(shadow = Shadow(secondaryColor.copy(alpha = 0.3f), Offset(px * 0.075f, px * 0.075f), 0f))
        YiVariant.Neon -> TextStyle(shadow = Shadow(secondaryColor, Offset.Zero, px * 0.35f))
        YiVariant.Gradient -> TextStyle(brush = Brush.linearGradient(listOf(color, secondaryColor.copy(alpha = 0.3f))))
        else -> TextStyle()
    }
    Box(modifier) {
        Text(text = glyph, fontFamily = FontFamily(Font(fontRes(variant, weight))), fontSize = size, color = color, lineHeight = size, style = style)
        if (variant == YiVariant.Duotone) Text(text = glyph, fontFamily = FontFamily(Font(R.font.${resName(fontFor('duotone'))})), fontSize = size, color = secondaryColor.copy(alpha = 0.4f), lineHeight = size)
        if (variant == YiVariant.Bubble) Text(text = glyph, fontFamily = FontFamily(Font(R.font.${resName(fontFor('shine'))})), fontSize = size, color = Color.White.copy(alpha = 0.6f), lineHeight = size)
        if (variant == YiVariant.ThreeD) Text(text = glyph, fontFamily = FontFamily(Font(R.font.${resName(fontFor('shine'))})), fontSize = size, color = Color.White.copy(alpha = 0.5f), lineHeight = size)
    }
}
`,
);

// ---- iOS (asset catalog con SVG vectorial + enum Swift; las fuentes están en youricons-native/dist/fonts) ----
const IOS = join(NATIVE, 'ios');
write(join(IOS, 'YourIcons.xcassets', 'Contents.json'), JSON.stringify({ info: { author: 'xcode', version: 1 } }, null, 2));
for (const ic of icons) {
  const n = `${PREFIX}_${snake(ic.name)}`;
  const dir = join(IOS, 'YourIcons.xcassets', `${n}.imageset`);
  write(join(dir, `${n}.svg`), svgOf(`<path d="${ic.d}"/>`).replace('fill="currentColor"', 'fill="#000000"') + '\n');
  write(
    join(dir, 'Contents.json'),
    JSON.stringify({
      images: [{ filename: `${n}.svg`, idiom: 'universal' }],
      info: { author: 'xcode', version: 1 },
      properties: { 'preserves-vector-representation': true, 'template-rendering-intent': 'template' },
    }, null, 2),
  );
}
const SWIFT_KEYWORDS = new Set(['repeat', 'return', 'switch', 'case', 'default', 'import', 'class', 'struct', 'enum', 'protocol', 'func', 'let', 'var', 'if', 'else', 'for', 'while', 'in', 'is', 'as', 'do', 'try', 'catch', 'throw', 'self', 'super', 'init', 'deinit', 'extension', 'operator', 'where', 'guard', 'defer', 'break', 'continue', 'fallthrough', 'internal', 'private', 'public', 'static', 'true', 'false', 'nil', 'Type', 'subscript', 'typealias', 'inout', 'associatedtype']);
const swiftCase = (n) => (SWIFT_KEYWORDS.has(camel(n)) ? `\`${camel(n)}\`` : camel(n));
write(
  join(IOS, 'YourIcons.swift'),
  `// youricons v${VERSION} - generado automáticamente, no editar.
// 1. Añade las fuentes de youricons-native/dist/fonts (*.ttf) al target y regístralas en Info.plist (UIAppFonts).
// 2. SwiftUI (fuente): YourIcon.home.text.font(.yourIcons(size: 24, variant: .solid, weight: .bold))
//    SwiftUI (SVG):    YourIcon.home.image  (requiere YourIcons.xcassets)
//    UIKit:            label.font = UIFont.yourIcons(size: 24); label.text = YourIcon.home.glyph
import SwiftUI
#if canImport(UIKit)
import UIKit
#endif

public enum YourIconVariant: CaseIterable { case ${VARIANTS.map((v) => (v === '3d' ? 'threeD' : v)).join(', ')} }
public enum YourIconWeight: String { case ${WEIGHTS.map((w) => `${w.key} = "${w.Suffix}"`).join(', ')} }

/** Nombre PostScript de la fuente para un estilo y grosor (3D/neón/duotone usan la outline; el degradado, la solid). */
public func yourIconsFontName(_ variant: YourIconVariant = .outline, _ weight: YourIconWeight = .regular) -> String {
    switch variant {
    case .solid, .gradient: return "${FONT_FAMILY}-Solid" + weight.rawValue
    case .pixel: return "${FONT_FAMILY}-Pixel" + weight.rawValue
    case .sketch: return "${FONT_FAMILY}-Sketch" + weight.rawValue
    case .ink: return "${FONT_FAMILY}-Ink" + weight.rawValue
    case .bubble, .threeD: return "${FONT_FAMILY}-Bubble" + weight.rawValue
    default: return "${FONT_FAMILY}" + weight.rawValue
    }
}

/** Icono como fuente con los 10 estilos: YourIconView(.home, variant: .neon, color: .pink) */
public struct YourIconView: View {
    let icon: YourIcon
    var size: CGFloat = 24
    var variant: YourIconVariant = .outline
    var weight: YourIconWeight = .regular
    var color: Color = .primary
    public init(_ icon: YourIcon, size: CGFloat = 24, variant: YourIconVariant = .outline, weight: YourIconWeight = .regular, color: Color = .primary) {
        self.icon = icon; self.size = size; self.variant = variant; self.weight = weight; self.color = color
    }
    public var body: some View {
        let base = Text(icon.glyph).font(.custom(yourIconsFontName(variant, weight), size: size))
        ZStack(alignment: .topLeading) {
            switch variant {
            case .gradient: base.foregroundStyle(LinearGradient(colors: [color, color.opacity(0.3)], startPoint: .topLeading, endPoint: .bottomTrailing))
            case .shadow: base.foregroundStyle(color).shadow(color: color.opacity(0.42), radius: 0, x: size * 0.08, y: size * 0.08)
            case .threeD: base.foregroundStyle(LinearGradient(colors: [color, color.opacity(0.42)], startPoint: .topLeading, endPoint: .bottomTrailing)).shadow(color: color.opacity(0.3), radius: 0, x: size * 0.075, y: size * 0.075)
            case .neon: base.foregroundStyle(color).shadow(color: color, radius: size * 0.15).shadow(color: color, radius: size * 0.3)
            default: base.foregroundStyle(color)
            }
            if variant == .duotone { Text(icon.glyph).font(.custom("${FONT_FAMILY}-Duotone", size: size)).foregroundStyle(color.opacity(0.4)) }
            if variant == .bubble { Text(icon.glyph).font(.custom("${FONT_FAMILY}-Shine", size: size)).foregroundStyle(Color.white.opacity(0.6)) }
            if variant == .threeD { Text(icon.glyph).font(.custom("${FONT_FAMILY}-Shine", size: size)).foregroundStyle(Color.white.opacity(0.5)) }
        }
    }
}

public enum YourIcon: String, CaseIterable {
${icons.map((ic) => `    case ${swiftCase(ic.name)} = "${ic.name}"`).join('\n')}

    public var codepoint: UInt32 {
        switch self {
${icons.map((ic) => `        case .${swiftCase(ic.name)}: return 0x${hex(ic.cp).toUpperCase()}`).join('\n')}
        }
    }

    /** Glifo de la fuente (carácter Unicode de uso privado). */
    public var glyph: String { String(UnicodeScalar(codepoint)!) }
    /** Nombre del recurso en YourIcons.xcassets */
    public var assetName: String { "${PREFIX}_" + rawValue.replacingOccurrences(of: "-", with: "_") }
    public var image: Image { Image(assetName).renderingMode(.template) }
    public var text: Text { Text(glyph) }
}

public extension Font {
    static func yourIcons(size: CGFloat, variant: YourIconVariant = .outline, weight: YourIconWeight = .regular) -> Font {
        .custom(yourIconsFontName(variant, weight), size: size)
    }
}

#if canImport(UIKit)
public extension UIFont {
    static func yourIcons(size: CGFloat, variant: YourIconVariant = .outline, weight: YourIconWeight = .regular) -> UIFont {
        UIFont(name: yourIconsFontName(variant, weight), size: size) ?? .systemFont(ofSize: size)
    }
}
#endif
`,
);
console.log('✔ youricons (web), youricons-svg, youricons-native');

// clase CSS del modo fuente
// (todos los estilos existen como fuente: los clase CSS yi-<estilo> los aplica)
const fontClass = `function fontClass(name, variant, weight) {
  return 'yi yi-' + name + (variant && variant !== 'outline' ? ' yi-' + variant : '') + (weight && typeof weight === 'string' && weight !== 'regular' ? ' yi-' + weight : '');
}`;

// ---------- 4. React ----------
const REACT = join(CORE, 'react');
const reactBase = (imp) => `${imp}
${fontClass}
function node(n, i) {
  return createElement(n[0], Object.assign({ key: i }, camelAttrs(n[1])), ...(n[2] || []).map(node));
}
const BASE = /*#__PURE__*/ forwardRef(function YiIconBase(props, ref) {
  const { icon, size = 24, color = 'currentColor', variant, weight, corners, secondaryColor, secondaryOpacity, title, className, children, ...rest } = props;
  if (!icon) return null;
  const nodes = renderIcon(icon, { variant, weight, corners, color, secondaryColor, secondaryOpacity });
  return createElement(
    'svg',
    {
      ref,
      xmlns: 'http://www.w3.org/2000/svg',
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      className: className ? 'yi-icon ' + className : 'yi-icon',
      role: title ? 'img' : undefined,
      'aria-hidden': title ? undefined : true,
      ...rest,
    },
    title ? createElement('title', null, title) : null,
    ...nodes.map(node),
    children,
  );
});
function make(icon, name) {
  const C = forwardRef(function (props, ref) { return createElement(BASE, { ...props, icon, ref }); });
  C.displayName = name;
  return C;
}
/** Icono como fuente: <YiFontIcon name="home" variant="solid" weight="bold" /> (requiere importar youricons/css) */
const YiFontIcon = /*#__PURE__*/ forwardRef(function YiFontIcon({ name, size, color, variant, weight, className, style, ...rest }, ref) {
  return createElement('i', {
    ref,
    className: fontClass(name, variant, weight) + (className ? ' ' + className : ''),
    style: { fontSize: typeof size === 'number' ? size + 'px' : size, color, ...style },
    'aria-hidden': rest['aria-label'] ? undefined : true,
    ...rest,
  });
});
`;
// YIcon con todos los iconos (síncrono)
const reactYIcon = `
/** Un solo componente para todos los iconos: <YIcon name="home" variant="duotone" weight="bold" corners="sharp" /> */
const YIcon = /*#__PURE__*/ forwardRef(function YIcon({ name, mode, ...rest }, ref) {
  if (mode === 'font') return createElement(YiFontIcon, { ...rest, name, ref });
  return createElement(BASE, { ...rest, icon: getIcon(name), ref });
});
`;
const comps = (I, cjs) => icons.map((ic) => cjs
  ? `exports.${compName(ic.name)} = make(${I}.${dataName(ic.name)}, '${compName(ic.name)}');`
  : `export const ${compName(ic.name)} = /*#__PURE__*/ make(${I}.${dataName(ic.name)}, '${compName(ic.name)}');`).join('\n');
// base.*: componentes sin datos (módulo interno que comparten index.* y los componentes)
write(
  join(REACT, 'base.mjs'),
  `${BANNER}\n${reactBase(`import { createElement, forwardRef } from 'react';\nimport { renderIcon, camelAttrs } from '../render.mjs';`)}export { BASE as YiIcon, YiFontIcon, make as createIcon };\n`,
);
write(
  join(REACT, 'base.cjs'),
  `${BANNER}\n'use strict';\n${reactBase(`const { createElement, forwardRef } = require('react');\nconst { renderIcon, camelAttrs } = require('../render.cjs');`)}Object.assign(exports, { YiIcon: BASE, YiFontIcon, createIcon: make });\n`,
);
write(
  join(REACT, 'index.mjs'),
  `${BANNER}\nimport { createElement, forwardRef } from 'react';\nimport * as I from '../index.mjs';\nimport { getIcon } from '../all.mjs';\nimport { YiIcon as BASE, YiFontIcon, createIcon as make } from './base.mjs';\n${reactYIcon}
export { YIcon, BASE as YiIcon, YiFontIcon };
${comps('I')}
`,
);
write(
  join(REACT, 'index.cjs'),
  `${BANNER}\n'use strict';\nconst { createElement, forwardRef } = require('react');\nconst I = require('../index.cjs');\nconst { getIcon } = require('../all.cjs');\nconst { YiIcon: BASE, YiFontIcon, createIcon: make } = require('./base.cjs');\n${reactYIcon}
Object.assign(exports, { YIcon, YiIcon: BASE, YiFontIcon });
${comps('I', true)}
`,
);
write(
  join(REACT, 'index.d.ts'),
  `import type { ForwardRefExoticComponent, RefAttributes, SVGProps, HTMLAttributes } from 'react';
import type { YiIconName } from '../index';
import type { YiIconData, YiRenderOptions, YiVariant, YiWeight } from '../render';
export interface YiIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref' | 'color'>, Omit<YiRenderOptions, 'idPrefix'> {
  size?: number | string;
  title?: string;
}
export type YiIconComponent = ForwardRefExoticComponent<YiIconProps & RefAttributes<SVGSVGElement>>;
export interface YIconProps extends YiIconProps {
  name: YiIconName;
  /** 'svg' (por defecto) o 'font' (requiere youricons/css; sin redondez ni grosores numéricos) */
  mode?: 'svg' | 'font';
}
/** Un solo componente para todos los iconos (incluye los datos de todos). */
export declare const YIcon: ForwardRefExoticComponent<YIconProps & RefAttributes<SVGSVGElement>>;
export declare const YiIcon: ForwardRefExoticComponent<YiIconProps & { icon: YiIconData } & RefAttributes<SVGSVGElement>>;
export interface YiFontIconProps extends HTMLAttributes<HTMLElement> { name: YiIconName; size?: number | string; color?: string; variant?: YiVariant; weight?: YiWeight; }
export declare const YiFontIcon: ForwardRefExoticComponent<YiFontIconProps & RefAttributes<HTMLElement>>;
${icons.map((ic) => `export declare const ${compName(ic.name)}: YiIconComponent;`).join('\n')}
`,
);
console.log('✔ youricons/react');

// ---------- 5. Vue 3 ----------
const VUE = join(CORE, 'vue');
// (props escritas sin spread: así los bundlers pueden descartar los componentes que no se usan)
const VP = "size: { type: [Number, String], default: 24 }, color: { type: String, default: 'currentColor' }, variant: { type: String, default: undefined }, weight: { type: [String, Number], default: undefined }, corners: { type: String, default: undefined }, secondaryColor: { type: String, default: undefined }, secondaryOpacity: { type: Number, default: undefined }, title: { type: String, default: undefined }";
const vueBase = (imp) => `${imp}
${fontClass}
function node(n) {
  return h(n[0], n[1], (n[2] || []).map(node));
}
const YiIcon = /*#__PURE__*/ defineComponent({
  name: 'YiIcon',
  props: { icon: { type: Object, default: null }, ${VP} },
  setup(props) {
    return () => {
      if (!props.icon) return null;
      const nodes = renderIcon(props.icon, props);
      return h('svg', {
        xmlns: 'http://www.w3.org/2000/svg', width: props.size, height: props.size, viewBox: '0 0 24 24', class: 'yi-icon',
        role: props.title ? 'img' : undefined, 'aria-hidden': props.title ? undefined : 'true',
      }, [props.title ? h('title', props.title) : null, ...nodes.map(node)]);
    };
  },
});
function make(icon, name) {
  return defineComponent({ name, props: { ${VP} }, setup(props) { return () => h(YiIcon, { ...props, icon }); } });
}
const YiFontIcon = /*#__PURE__*/ defineComponent({
  name: 'YiFontIcon',
  props: { name: { type: String, required: true }, size: { type: [Number, String], default: undefined }, color: { type: String, default: undefined }, variant: { type: String, default: undefined }, weight: { type: String, default: undefined } },
  setup(props) {
    return () => h('i', {
      class: fontClass(props.name, props.variant, props.weight),
      style: { fontSize: typeof props.size === 'number' ? props.size + 'px' : props.size, color: props.color },
      'aria-hidden': 'true',
    });
  },
});
`;
const vueFont = "if (mode === 'font') return h(YiFontIcon, { name, size: rest.size, color: rest.color === 'currentColor' ? undefined : rest.color, variant: rest.variant, weight: rest.weight });";
const vueYIcon = () => `
/** Un solo componente para todos los iconos: <YIcon name="home" variant="duotone" weight="bold" corners="sharp" /> */
const YIcon = /*#__PURE__*/ defineComponent({
  name: 'YIcon',
  props: { name: { type: String, required: true }, mode: { type: String, default: 'svg' }, ${VP} },
  setup(props) {
    return () => {
      const { name, mode, ...rest } = props;
      ${vueFont}
      return h(YiIcon, { ...rest, icon: getIcon(name) });
    };
  },
});
/** app.use(YourIcons) registra <YIcon> y <YiFontIcon> de forma global */
const YourIcons = { install(app) { app.component('YIcon', YIcon); app.component('YiFontIcon', YiFontIcon); } };
`;
write(
  join(VUE, 'base.mjs'),
  `${BANNER}\n${vueBase(`import { defineComponent, h } from 'vue';\nimport { renderIcon } from '../render.mjs';`)}export { YiIcon, YiFontIcon, make as createIcon };\n`,
);
write(
  join(VUE, 'base.cjs'),
  `${BANNER}\n'use strict';\n${vueBase(`const { defineComponent, h } = require('vue');\nconst { renderIcon } = require('../render.cjs');`)}Object.assign(exports, { YiIcon, YiFontIcon, createIcon: make });\n`,
);
write(
  join(VUE, 'index.mjs'),
  `${BANNER}\nimport { defineComponent, h } from 'vue';\nimport * as I from '../index.mjs';\nimport { getIcon } from '../all.mjs';\nimport { YiIcon, YiFontIcon, createIcon as make } from './base.mjs';\n${vueYIcon()}
export { YIcon, YiIcon, YiFontIcon, YourIcons };
${comps('I')}
`,
);
write(
  join(VUE, 'index.cjs'),
  `${BANNER}\n'use strict';\nconst { defineComponent, h } = require('vue');\nconst I = require('../index.cjs');\nconst { getIcon } = require('../all.cjs');\nconst { YiIcon, YiFontIcon, createIcon: make } = require('./base.cjs');\n${vueYIcon()}
Object.assign(exports, { YIcon, YiIcon, YiFontIcon, YourIcons });
${comps('I', true)}
`,
);
write(
  join(VUE, 'index.d.ts'),
  `import type { DefineComponent, Plugin } from 'vue';
import type { YiIconName } from '../index';
import type { YiIconData, YiRenderOptions, YiVariant, YiWeight } from '../render';
export interface YiIconProps extends Omit<YiRenderOptions, 'idPrefix'> { size?: number | string; title?: string; }
export type YiIconComponent = DefineComponent<YiIconProps>;
/** Un solo componente para todos los iconos (incluye los datos de todos). */
export declare const YIcon: DefineComponent<YiIconProps & { name: YiIconName; mode?: 'svg' | 'font' }>;
export declare const YiIcon: DefineComponent<YiIconProps & { icon: YiIconData }>;
export declare const YiFontIcon: DefineComponent<{ name: YiIconName; size?: number | string; color?: string; variant?: YiVariant; weight?: YiWeight }>;
/** app.use(YourIcons) registra <YIcon> y <YiFontIcon> globalmente */
export declare const YourIcons: Plugin;
${icons.map((ic) => `export declare const ${compName(ic.name)}: YiIconComponent;`).join('\n')}
`,
);
console.log('✔ youricons/vue');

// ---------- 6. Angular (genera datos y renderer; los componentes viven en src/lib y se compilan con ng-packagr) ----------
write(
  PKG('angular', 'src', 'lib', 'render.generated.ts'),
  `// @ts-nocheck\n// generado por scripts/build.mjs desde scripts/runtime/render.mjs - no editar\n${RUNTIME}`,
);
write(
  PKG('angular', 'src', 'lib', 'icons.generated.ts'),
  // los datos no se copian: se importan del núcleo (youricons), que viene en el mismo paquete
  `// generado por scripts/build.mjs - no editar\nimport type { YiIconData } from './types';\nimport { icons } from 'youricons/all';\n\n` +
    `export { ${icons.map((ic) => dataName(ic.name)).join(', ')} } from 'youricons';\n` +
    `\n/** Todos los iconos (los usa <y-icon>; no es tree-shakeable). */\nexport const yiAllIcons: YiIconData[] = Object.values(icons) as YiIconData[];\n` +
    `\nexport type YiIconName = ${nameUnion};\n`,
);
console.log('✔ youricons/angular (fuentes generadas, compila con ng-packagr)');

// ---------- 7. React Native (Android + iOS) ----------
const RN = join(CORE, 'react-native');
const rnBase = (imp) => `${imp}
const TAGS = { path: Path, circle: Circle, rect: Rect, g: G, mask: Mask, defs: Defs, linearGradient: LinearGradient, stop: Stop };
function node(n, i) {
  return createElement(TAGS[n[0]], Object.assign({ key: i }, camelAttrs(n[1])), ...(n[2] || []).map(node));
}
function YiIcon(props) {
  const { icon, size = 24, color = '#000', variant, weight, corners, secondaryColor, secondaryOpacity, ...rest } = props;
  if (!icon) return null;
  const nodes = renderIcon(icon, { variant, weight, corners, color, secondaryColor, secondaryOpacity });
  return createElement(Svg, { width: size, height: size, viewBox: '0 0 24 24', ...rest }, ...nodes.map(node));
}
function make(icon, name) {
  const C = function (props) { return createElement(YiIcon, { ...props, icon }); };
  C.displayName = name;
  return C;
}
const SUFFIX = { thin: '-Thin', light: '-Light', regular: '', bold: '-Bold', heavy: '-Heavy' };
// fuente de cada estilo; 3D y neón son sombras de texto sobre la outline; el degradado usa la solid
const FAMILY = { solid: '-Solid', gradient: '-Solid', '3d': '-Bubble', pixel: '-Pixel', sketch: '-Sketch', ink: '-Ink', bubble: '-Bubble' };
function fontFamily(variant, weight) {
  return '${FONT_FAMILY}' + (FAMILY[variant] || '') + (SUFFIX[typeof weight === 'string' ? weight : 'regular'] || '');
}
/** Icono por fuente (no necesita react-native-svg). Requiere enlazar las fuentes de youricons-native/dist/fonts */
function YiFontIcon(props) {
  const { name, size = 24, color = '#000', variant, weight, secondaryColor, secondaryOpacity = 0.4, style, ...rest } = props;
  const cp = glyphmap[name];
  if (cp == null) return null;
  const base = { fontSize: size, lineHeight: size, fontWeight: 'normal', fontStyle: 'normal', includeFontPadding: false };
  const fx = variant === '3d' ? { textShadowColor: secondaryColor || color, textShadowOffset: { width: size * 0.06, height: size * 0.06 }, textShadowRadius: 1 }
    : variant === 'shadow' || variant === 'depth' ? { textShadowColor: secondaryColor || color, textShadowOffset: { width: size * 0.06, height: size * 0.06 }, textShadowRadius: 1 }
    : variant === 'neon' ? { textShadowColor: secondaryColor || color, textShadowOffset: { width: 0, height: 0 }, textShadowRadius: size * 0.35 } : null;
  const ch = String.fromCodePoint(cp);
  const main = createElement(Text, { selectable: false, allowFontScaling: false, ...rest, style: [base, { fontFamily: fontFamily(variant, weight), color }, fx, style] }, ch);
  const layer = variant === 'duotone' ? ['${FONT_FAMILY}-Duotone', secondaryColor || color, secondaryOpacity] : variant === 'bubble' ? ['${FONT_FAMILY}-Shine', '#fff', 0.6] : variant === '3d' ? ['${FONT_FAMILY}-Shine', '#fff', 0.5] : null;
  if (!layer) return main;
  return createElement(View, { style: { width: size, height: size } },
    main,
    createElement(Text, { selectable: false, allowFontScaling: false, style: [base, { position: 'absolute', fontFamily: layer[0], color: layer[1], opacity: layer[2] }] }, ch));
}
`;
const rnYIcon = `
/** Un solo componente para todos los iconos: <YIcon name="home" variant="duotone" weight="bold" corners="sharp" /> */
function YIcon(props) {
  const { name, mode, ...rest } = props;
  if (mode === 'font') return createElement(YiFontIcon, { ...rest, name });
  return createElement(YiIcon, { ...rest, icon: getIcon(name) });
}
`;
write(join(RN, 'glyphmap.json'), JSON.stringify(glyphmap));
// base.*: componentes sin datos (módulo interno que comparten index.* y los componentes)
write(
  join(RN, 'base.mjs'),
  `${BANNER}\n${rnBase(`import { createElement } from 'react';\nimport { Text, View } from 'react-native';\nimport Svg, { Path, Circle, Rect, G, Mask, Defs, LinearGradient, Stop } from 'react-native-svg';\nimport { renderIcon, camelAttrs } from '../render.mjs';\nimport glyphmap from './glyphmap.json';`)}export { YiIcon, YiFontIcon, glyphmap, make as createIcon };\n`,
);
write(
  join(RN, 'base.cjs'),
  `${BANNER}\n'use strict';\n${rnBase(`const { createElement } = require('react');\nconst { Text, View } = require('react-native');\nconst SvgMod = require('react-native-svg');\nconst Svg = SvgMod.default || SvgMod.Svg;\nconst { Path, Circle, Rect, G, Mask, Defs, LinearGradient, Stop } = SvgMod;\nconst { renderIcon, camelAttrs } = require('../render.cjs');\nconst glyphmap = require('./glyphmap.json');`)}Object.assign(exports, { YiIcon, YiFontIcon, glyphmap, createIcon: make });\n`,
);
write(
  join(RN, 'index.mjs'),
  `${BANNER}\nimport { createElement } from 'react';\nimport * as I from '../index.mjs';\nimport { getIcon } from '../all.mjs';\nimport { YiIcon, YiFontIcon, glyphmap, createIcon as make } from './base.mjs';\n${rnYIcon}
export { YIcon, YiIcon, YiFontIcon, glyphmap };
${comps('I')}
`,
);
write(
  join(RN, 'index.cjs'),
  `${BANNER}\n'use strict';\nconst { createElement } = require('react');\nconst I = require('../index.cjs');\nconst { getIcon } = require('../all.cjs');\nconst { YiIcon, YiFontIcon, glyphmap, createIcon: make } = require('./base.cjs');\n${rnYIcon}
Object.assign(exports, { YIcon, YiIcon, YiFontIcon, glyphmap });
${comps('I', true)}
`,
);
write(
  join(RN, 'index.d.ts'),
  `import type { FC } from 'react';
import type { SvgProps } from 'react-native-svg';
import type { TextProps } from 'react-native';
import type { YiIconName } from '../index';
import type { YiIconData, YiRenderOptions, YiVariant, YiWeight } from '../render';
export interface YiIconProps extends Omit<SvgProps, 'color'>, Omit<YiRenderOptions, 'idPrefix'> { size?: number; }
export type YiIconComponent = FC<YiIconProps>;
export interface YiFontIconProps extends TextProps { name: YiIconName; size?: number; color?: string; variant?: YiVariant; weight?: YiWeight; secondaryColor?: string; secondaryOpacity?: number; }
/** Un solo componente para todos los iconos. mode="font" no necesita react-native-svg. */
export declare const YIcon: FC<YiIconProps & { name: YiIconName; mode?: 'svg' | 'font' }>;
export declare const YiIcon: FC<YiIconProps & { icon: YiIconData }>;
export declare const YiFontIcon: FC<YiFontIconProps>;
export declare const glyphmap: Record<YiIconName, number>;
${icons.map((ic) => `export declare const ${compName(ic.name)}: YiIconComponent;`).join('\n')}
`,
);
// las TTF (una sola copia para iOS y React Native) van en youricons-native, no en el paquete web
for (const f of FONTS) write(join(NATIVE, 'fonts', `${f.native}.ttf`), f.native_ttf);
console.log('✔ youricons/react-native');

// ---------- 8. Flutter ----------
const DART_RESERVED = new Set(['assert', 'break', 'case', 'catch', 'class', 'const', 'continue', 'default', 'do', 'else', 'enum', 'extends', 'false', 'final', 'finally', 'for', 'if', 'in', 'is', 'new', 'null', 'rethrow', 'return', 'super', 'switch', 'this', 'throw', 'true', 'try', 'var', 'void', 'while', 'with']);
const dartName = (n) => (DART_RESERVED.has(camel(n)) ? camel(n) + 'Icon' : camel(n));
clean(PKG('flutter', 'fonts'));
for (const f of FONTS) write(PKG('flutter', 'fonts', `${f.native}.ttf`), f.native_ttf);
const dartClass = (cls, family, doc) => `/// ${doc}
class ${cls} {
  ${cls}._();

  static const String _family = '${family}';
  static const String _package = 'youricons';

${icons.map((ic) => `  static const IconData ${dartName(ic.name)} = IconData(0x${hex(ic.cp)}, fontFamily: _family, fontPackage: _package);`).join('\n')}

  /// Acceso dinámico por nombre (p. ej. desde JSON del servidor).
  static const Map<String, IconData> all = {
${icons.map((ic) => `    '${ic.name}': ${dartName(ic.name)},`).join('\n')}
  };
}
`;
// YourIcons, YourIconsThin, ..., YourIconsSolid, YourIconsSolidBold, ..., YourIconsPixel
const dartCls = (f) => 'YourIcons' + (f.variant === 'outline' ? '' : pascal(f.variant)) + (f.weight === 'regular' ? '' : pascal(f.weight));
write(
  PKG('flutter', 'lib', 'youricons.dart'),
  `// youricons v${VERSION} - generado automáticamente, no editar.
// Uso: Icon(YourIcons.home)  ·  Icon(YourIconsSolidBold.home)  ·  YiDuotoneIcon(YourIcons.home)  ·  Icon(YourIcons.all['home'])
library youricons;

import 'package:flutter/widgets.dart';

/// Icono duotone: la capa secundaria (silueta al 40%) bajo el icono outline.
class YiDuotoneIcon extends StatelessWidget {
  const YiDuotoneIcon(this.icon, {super.key, this.size, this.color, this.secondaryColor, this.secondaryOpacity = 0.4});
  final IconData icon;
  final double? size;
  final Color? color;
  final Color? secondaryColor;
  final double secondaryOpacity;

  @override
  Widget build(BuildContext context) {
    final c = color ?? IconTheme.of(context).color;
    return Stack(children: [
      Opacity(opacity: secondaryOpacity, child: Icon(IconData(icon.codePoint, fontFamily: '${FONT_FAMILY}-Duotone', fontPackage: 'youricons'), size: size, color: secondaryColor ?? c)),
      Icon(icon, size: size, color: c),
    ]);
  }
}

${FONTS.filter((f) => f.variant !== 'duotone' && f.variant !== 'shine').map((f) => dartClass(dartCls(f), f.native, `youricons: ${f.variant}, ${f.weight}.`)).join('\n')}`,
);
write(
  PKG('flutter', 'pubspec.yaml'),
  `name: youricons
description: youricons para Flutter (Android, iOS, web y escritorio) como IconData.
version: ${VERSION}
homepage: https://github.com/youricons/youricons

environment:
  sdk: ">=3.0.0 <4.0.0"
  flutter: ">=3.10.0"

dependencies:
  flutter:
    sdk: flutter

flutter:
  fonts:
${FONTS.map((f) => `    - family: ${f.native}\n      fonts:\n        - asset: fonts/${f.native}.ttf`).join('\n')}
`,
);
console.log('✔ flutter');
console.timeEnd('build');

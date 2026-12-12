// Pruebas de humo de los paquetes generados. Ejecutar: npm test (después de npm run build)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createSSRApp, h } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { readFileSync, existsSync, statSync, readdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { readSfnt } from '../scripts/lib/font.mjs';

const require = createRequire(import.meta.url);
const D = 'packages/youricons/dist';
const SVG = 'packages/youricons-svg/dist';
const NAT = 'packages/youricons-native/dist';

test('core: datos de iconos y toSvg con estilo, grosor y redondez', async () => {
  const core = await import('youricons');
  assert.equal(core.yiHome.n, 'home');
  assert.ok(Array.isArray(core.yiHome.o) && typeof core.yiHome.p === 'string' && core.yiHome.h);
  // datos compactos (paths en base 32, solid como referencias) que unpack() devuelve listos para dibujar
  assert.match(core.yiHome.o[0][1], /^~[23]M/);
  const u = core.unpack(core.yiHome);
  assert.match(u.o[0][1], /^M[\d.]/);
  assert.ok(u.s.every((op) => op[0][0] !== '='));
  assert.equal(core.unpack(core.yiHome), u, 'unpack guarda caché');
  // datos antiguos (sin compactar, como los de la comunidad) siguen funcionando
  const old = { n: 'viejo', o: [['s', 'M4 12h16']], t: 'M3 3h18v18H3z', h: 'M5 5h2v2H5z', p: ['A'.repeat(43), 'A'.repeat(43), 'A'.repeat(43)] };
  for (const v of ['outline', 'duotone', 'bubble', 'pixel', 'sketch']) assert.match(core.toSvg(old, { variant: v, weight: 'bold' }), /<svg/);
  assert.match(core.toSvg(old, { variant: 'duotone' }), /d="M3 3h18v18H3z"/);
  const svg = core.toSvg(core.yiHome, { size: 32, title: 'Inicio' });
  assert.match(svg, /width="32"/);
  assert.match(svg, /<title>Inicio<\/title>/);
  assert.match(core.toSvg(core.yiHome, { weight: 'heavy' }), /stroke-width="3"/);
  assert.match(core.toSvg(core.yiHome, { weight: 1.25 }), /stroke-width="1.25"/);
  assert.match(core.toSvg(core.yiHome, { corners: 'sharp' }), /stroke-linejoin="miter"/);
  assert.match(core.toSvg(core.yiHome, { variant: 'duotone' }), /opacity="0.4"/);
  assert.match(core.toSvg(core.yiHome, { variant: 'pixel' }), /<path d="M[\d. ]+h/);
  // los recortes se dibujan con máscaras con id único por combinación
  const solid = core.toSvg(core.yiHome, { variant: 'solid' });
  assert.match(solid, /<mask id="yi-home-solid-1-round-0"/);
  // estilos nuevos
  for (const v of ['sketch', 'ink', 'bubble', 'shadow', '3d', 'neon', 'gradient']) assert.ok(core.toSvg(core.yiHome, { variant: v }).length > 200, v);
  assert.match(core.toSvg(core.yiHome, { variant: 'gradient' }), /<linearGradient/);
  assert.match(core.toSvg(core.yiHome, { variant: 'shadow' }), /translate\(2 2\)/);
  assert.equal(core.toSvg(core.yiHome, { variant: 'depth' }), core.toSvg(core.yiHome, { variant: 'shadow' }), 'depth es alias de shadow');
  const d3 = core.toSvg(core.yiHome, { variant: '3d', color: '#3366ff' });
  assert.match(d3, /<linearGradient/);
  assert.match(d3, /opacity="0.28"/);
  assert.ok(d3.length < 20000, '3D ligero: ' + d3.length);
  // pixel: los 5 grosores dan resultados distintos
  const px = ['thin', 'light', 'regular', 'bold', 'heavy'].map((w) => core.toSvg(core.yiHome, { variant: 'pixel', weight: w }));
  assert.equal(new Set(px).size, 5);
  assert.equal(core.toSvg(core.yiHome, { variant: 'sketch' }), core.toSvg(core.yiHome, { variant: 'sketch' }), 'el sketch es determinista');
  // el grosor y la redondez cambian TODOS los iconos (salvo los logos)
  const all = require('youricons/all');
  for (const [n, ic] of Object.entries(all.icons)) {
    if (ic.f) continue;
    for (const v of ['outline', 'solid', 'pixel']) {
      assert.notEqual(core.toSvg(ic, { variant: v, weight: 'thin' }), core.toSvg(ic, { variant: v, weight: 'heavy' }), `${v}:${n} no cambia con el grosor`);
    }
    assert.notEqual(core.toSvg(ic, { variant: 'pixel', corners: 'round' }), core.toSvg(ic, { variant: 'pixel', corners: 'rounder' }));
  }
  // los logos no cambian con el grosor
  assert.equal(core.toSvg(core.yiGudwy, { weight: 'heavy' }), core.toSvg(core.yiGudwy));
});

test('core CJS y mapa completo con categorías múltiples', () => {
  const core = require('youricons');
  const all = require('youricons/all');
  assert.deepEqual(core.yiArrowLeft, all.icons['arrow-left']);
  assert.ok(all.names.length > 450);
  assert.deepEqual(all.categories.easynat, ['logos', 'development']);
  assert.ok(all.categories.github.includes('logos') && all.categories.github.includes('social'));
  assert.equal(all.getIcon('no-existe'), null);
  // los -fill ya no son iconos aparte: son la versión solid del base, y el nombre sigue funcionando como alias
  assert.ok(!all.names.some((n) => n.endsWith('-fill') && all.icons[n.slice(0, -5)]));
  assert.deepEqual(all.getIcon('heart-fill').o, core.unpack(all.icons.heart).s);
});

test('CSS: una clase por icono, estilos, grosores y caché por hash', () => {
  const css = readFileSync(`${D}/css/youricons.css`, 'utf8');
  const meta = JSON.parse(readFileSync(`${D}/icons.json`, 'utf8'));
  // cada icono guarda su carácter en --yi; ::before y la capa ::after lo pintan
  assert.ok(css.includes(".yi::before, .yi.yi-duotone::after, .yi.yi-bubble::after, .yi.yi-3d::after { content: var(--yi); }"));
  for (const m of meta) assert.ok(css.includes(`.yi-${m.name} { --yi: '\\${m.unicode}'; }`), m.name);
  // los 10 estilos funcionan como fuente: cada uno tiene su regla
  for (const v of ['solid', 'pixel', 'sketch', 'ink', 'bubble', 'duotone', 'shadow', '3d', 'neon', 'gradient']) assert.ok(css.includes(`.yi.yi-${v}`), v);
  for (const c of ['yi-thin', 'yi-heavy']) assert.ok(css.includes('.' + c), c);
  assert.equal((css.match(/@font-face/g) || []).length, 32);
  // pixel/sketch/ink/bubble tienen los 5 grosores
  for (const v of ['Pixel', 'Sketch', 'Ink', 'Bubble']) for (const w of [100, 300, 400, 600, 800]) assert.match(css, new RegExp(`font-family: 'YourIcons ${v}'; font-style: normal; font-weight: ${w};`));
  assert.match(css, /youricons\.woff2\?v=[0-9a-f]{10}'/);
});

test('Fuentes: 12 TTF con un glifo por icono; WOFF2 válidos', () => {
  const map = JSON.parse(readFileSync(`${D}/glyphmap.json`, 'utf8'));
  const ttfs = ['YourIcons', 'YourIcons-Thin', 'YourIcons-Heavy', 'YourIcons-Solid', 'YourIcons-Solid-Bold', 'YourIcons-Pixel', 'YourIcons-Pixel-Heavy', 'YourIcons-Sketch-Light', 'YourIcons-Ink', 'YourIcons-Bubble-Bold', 'YourIcons-Duotone', 'YourIcons-Shine'];
  for (const name of ttfs) {
    const font = readSfnt(readFileSync(`${NAT}/fonts/${name}.ttf`));
    for (const t of ['cmap', 'glyf', 'head', 'hhea', 'hmtx', 'loca', 'maxp', 'name', 'post']) assert.ok(font.byTag[t], `${name}: ${t}`);
    // en nativo los iconos van por código: sin ligaduras ni nombres de glifos (más ligeras)
    assert.ok(!font.byTag.GSUB, `${name}: sobra GSUB`);
    for (const [icon, cp] of Object.entries(map)) assert.ok(font.cmap.get(cp) > 0, `${name}: sin glifo ${icon}`);
  }
  for (const f of ['youricons', 'youricons-solid-heavy', 'youricons-pixel-thin', 'youricons-sketch', 'youricons-bubble-heavy', 'youricons-duotone', 'youricons-shine']) {
    const w = readFileSync(`${D}/fonts/${f}.woff2`);
    assert.equal(w.toString('latin1', 0, 4), 'wOF2');
    assert.equal(w.readUInt32BE(8), w.length);
  }
});

test('React: componentes con nombre y <YIcon name>', async () => {
  const { YiHome, YiIcon, YiFontIcon, YIcon } = await import('youricons/react');
  const html = renderToStaticMarkup(createElement(YiHome, { size: 32, color: 'red', className: 'x' }));
  assert.match(html, /^<svg[^>]*width="32"[^>]*class="yi-icon x"[^>]*aria-hidden="true"/);
  assert.match(html, /stroke="red"/);
  assert.equal(renderToStaticMarkup(createElement(YiIcon, {})), '');
  assert.match(renderToStaticMarkup(createElement(YiFontIcon, { name: 'home', size: 20, variant: 'solid', weight: 'bold' })), /class="yi yi-home yi-solid yi-bold"[^>]*font-size:20px/);
  assert.match(renderToStaticMarkup(createElement(YiHome, { title: 'Inicio' })), /role="img".*<title>Inicio<\/title>/);
  const y = renderToStaticMarkup(createElement(YIcon, { name: 'heart', variant: 'duotone', weight: 'heavy', corners: 'sharp' }));
  assert.match(y, /opacity="0.4"/);
  assert.match(y, /stroke-width="3"/);
  assert.match(y, /stroke-linejoin="miter"/);
  assert.match(renderToStaticMarkup(createElement(YIcon, { name: 'home', variant: 'solid' })), /<mask id="yi-home-solid/);
  assert.match(renderToStaticMarkup(createElement(YIcon, { name: 'heart', mode: 'font' })), /class="yi yi-heart"/);
  assert.equal(renderToStaticMarkup(createElement(YIcon, { name: 'no-existe' })), '');
});

test('React CJS', () => {
  const { YiHome } = require('youricons/react');
  assert.match(renderToStaticMarkup(createElement(YiHome)), /<svg/);
});

test('Vue: componentes, <YIcon name> y plugin', async () => {
  const { YiHome, YiFontIcon, YIcon, YourIcons } = await import('youricons/vue');
  const html = await renderToString(createSSRApp({ render: () => [h(YiHome, { size: 40 }), h(YiFontIcon, { name: 'star', variant: 'pixel' }), h(YIcon, { name: 'rocket', weight: 'light', corners: 'sharp' })] }));
  assert.match(html, /<svg[^>]*width="40"/);
  assert.match(html, /class="yi yi-star yi-pixel"/);
  assert.match(html, /stroke-width="1.5"/);
  const app = createSSRApp({ render: () => h(app._context.components.YIcon, { name: 'rocket', size: 20, variant: 'duotone' }) });
  app.use(YourIcons);
  const out = await renderToString(app);
  assert.match(out, /<svg[^>]*width="20"/);
  assert.match(out, /opacity="0.4"/);
});

test('Angular: compilado y dentro del paquete (youricons/angular)', () => {
  const fesm = readFileSync(`${D}/angular/index.mjs`, 'utf8');
  assert.ok(existsSync(`${D}/angular/index.d.ts`));
  for (const sel of ['yi-icon', 'y-icon', 'yi-font-icon']) assert.match(fesm, new RegExp(`selector: "${sel}"`));
  // sin copia propia de los datos: los toma del núcleo
  assert.match(fesm, /from ["']youricons["']/);
  assert.match(fesm, /from ["']youricons\/all["']/);
  assert.ok(fesm.length < 1e6, `angular pesa ${fesm.length}`);
});

test('Nativo: Android, iOS, Flutter, React Native', () => {
  assert.match(readFileSync(`${NAT}/android/res/drawable/yi_home.xml`, 'utf8'), /android:pathData="M/);
  assert.match(readFileSync(`${NAT}/android/YourIcons.kt`, 'utf8'), /const val HOME = "\\uE/);
  // las fuentes de Android no se duplican: el comando las copia de dist/fonts con nombres de res/font
  assert.ok(!existsSync(`${NAT}/android/res/font`));
  const tmp = mkdtempSync(join(tmpdir(), 'yi-'));
  execFileSync(process.execPath, ['packages/youricons-native/bin/android-fonts.mjs', tmp]);
  assert.ok(existsSync(join(tmp, 'youricons_solid_bold.ttf')));
  assert.equal(readdirSync(tmp).length, 32);
  rmSync(tmp, { recursive: true });
  assert.ok(existsSync(`${NAT}/ios/YourIcons.xcassets/yi_home.imageset/yi_home.svg`));
  assert.match(readFileSync(`${NAT}/ios/YourIcons.swift`, 'utf8'), /case `repeat` = "repeat"/);
  const dart = readFileSync('packages/flutter/lib/youricons.dart', 'utf8');
  assert.match(dart, /class YourIconsSolidBold/);
  assert.match(dart, /static const IconData home = IconData\(0xe/);
  assert.match(readFileSync(`${D}/react-native/base.mjs`, 'utf8'), /from '\.\.\/render\.mjs'/);
});

test('Un solo paquete: todas las subrutas declaradas existen', () => {
  const pkg = JSON.parse(readFileSync('packages/youricons/package.json', 'utf8'));
  assert.deepEqual(Object.keys(pkg.dependencies || {}), []);
  for (const [sub, target] of Object.entries(pkg.exports)) {
    if (sub.includes('*')) continue;
    const files = typeof target === 'string' ? [target] : Object.values(target);
    for (const f of files) assert.ok(existsSync('packages/youricons/' + f.replace('./', '')), `${sub} -> ${f}`);
  }
});

test('Peso: tres paquetes y los datos de los iconos sin copiar en all.*', () => {
  // el paquete web no lleva SVG sueltos, ni recursos nativos, ni TTF
  for (const d of ['svg', 'android', 'ios', 'react-native/fonts']) assert.ok(!existsSync(`${D}/${d}`), `sobra ${D}/${d}`);
  // all.* no copian los datos: los toman de index.*
  for (const f of ['all.mjs', 'all.cjs']) assert.ok(statSync(`${D}/${f}`).size < 300e3, `${f} pesa ${statSync(`${D}/${f}`).size}`);
  // los 11 estilos en youricons-svg, y las fuentes nativas en youricons-native
  assert.equal(readdirSync(SVG).length, 11);
  assert.match(readFileSync(`${SVG}/duotone/rocket.svg`, 'utf8'), /^<svg/);
  assert.equal(readdirSync(`${NAT}/fonts`).filter((f) => f.endsWith('.ttf')).length, 32);
  for (const p of ['youricons-svg', 'youricons-native']) {
    const pkg = JSON.parse(readFileSync(`packages/${p}/package.json`, 'utf8'));
    assert.equal(pkg.version, JSON.parse(readFileSync('packages/youricons/package.json', 'utf8')).version, `${p}: versión distinta`);
  }
});

test('all.mjs: mismo icono que index por nombre', async () => {
  const all = await import('../packages/youricons/dist/all.mjs');
  const idx = await import('../packages/youricons/dist/index.mjs');
  assert.equal(all.icons.home, idx.yiHome);
  assert.equal(all.icons['grid-3x3'], idx.yiGrid3x3);
  // "-fill": el icono en solid, con los datos ya descomprimidos
  const fill = all.getIcon('heart-fill');
  assert.ok(fill && fill.o.every((op) => op[0][0] !== '='));
  assert.match(idx.toSvg(fill), /<path/);
  assert.equal(Object.keys(all.icons).length, Object.keys(all.codepoints).length);
  for (const n of all.names) assert.ok(all.icons[n], `sin datos: ${n}`);
});

test('youricons-svg y youricons-native: las rutas de la documentación se resuelven', () => {
  const req = createRequire(import.meta.url);
  for (const s of ['youricons-svg/dist/outline/home.svg', 'youricons-svg/outline/home.svg',
    'youricons-native/dist/fonts/YourIcons.ttf', 'youricons-native/fonts/YourIcons.ttf', 'youricons-native/dist/android/YourIcons.kt']) {
    const p = req.resolve(s);
    assert.ok(existsSync(p) && !p.includes('/dist/dist/'), `${s} -> ${p}`);
  }
});

test('Sin conexión: ningún módulo descarga iconos al usarse; <YIcon name> pinta al momento', async () => {
  for (const f of ['index.mjs', 'all.mjs', 'element.mjs', 'react/index.mjs', 'react/base.mjs', 'vue/index.mjs', 'vue/base.mjs', 'react-native/index.mjs', 'react-native/base.mjs', 'youricons.js']) {
    const src = readFileSync(`${D}/${f}`, 'utf8');
    assert.ok(!/\bimport\(|fetch\(|https?:\/\/(?!www\.w3\.org)/.test(src), `${f} usa la red`);
  }
  assert.ok(!existsSync(`${D}/lazy.mjs`) && !existsSync(`${D}/icons`), 'sobran archivos de carga bajo demanda');
  assert.match(readFileSync(`${D}/element.mjs`, 'utf8'), /from '\.\/all\.mjs'/);
  const R = await import('youricons/react');
  assert.match(renderToStaticMarkup(createElement(R.YIcon, { name: 'search', size: 30 })), /<path/);
  const V = await import('youricons/vue');
  assert.match(await renderToString(createSSRApp({ render: () => h(V.YIcon, { name: 'home', size: 18 }) })), /<path/);
});

// Genera la web estática de youricons en site/dist/, lista para subir a cualquier hosting
// (Netlify, Vercel, Cloudflare Pages, GitHub Pages, un servidor con nginx...).
//   npm run site                         -> site/dist/
//   SITE_URL=https://midominio.com/ npm run site   (URL de la web; por defecto la de Firebase Hosting)
// Usa los archivos ya generados del paquete (npm run build:icons) y de la marca (npm run brand).
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync, copyFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { ttfToWoff2 } from './lib/font.mjs';
import { readmeImages } from './readme-images.mjs';
import { translator } from './lib/i18n.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PKG = join(ROOT, 'packages', 'youricons');
const DIST = join(PKG, 'dist');
const BRAND = join(ROOT, 'brand');
const OUT = join(ROOT, 'site', 'dist');
const A = join(OUT, 'assets');

if (!existsSync(join(DIST, 'all.mjs'))) {
  console.error('site: falta packages/youricons/dist. Ejecuta antes: npm run build:icons');
  process.exit(1);
}
if (!existsSync(join(BRAND, 'guia', 'logo.svg')) || !existsSync(join(BRAND, 'guia', 'png', 'og.png'))) {
  execFileSync(process.execPath, [join(ROOT, 'scripts', 'brand.mjs')], { stdio: 'inherit' });
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(A, 'css'), { recursive: true });
mkdirSync(join(A, 'fonts'), { recursive: true });
const cp = (from, to) => copyFileSync(from, join(OUT, to));

// paquete: solo lo que usa la página
for (const f of ['all.mjs', 'index.mjs', 'render.mjs', 'icons.json']) cp(join(DIST, f), `assets/${f}`);
cp(join(DIST, 'css', 'youricons.css'), 'assets/css/youricons.css');
for (const f of readdirSync(join(DIST, 'fonts')).filter((f) => f.endsWith('.woff2'))) cp(join(DIST, 'fonts', f), `assets/fonts/${f}`);

// marca
for (const f of ['logo.svg', 'logo-dk.svg', 'favicon.svg']) cp(join(BRAND, 'guia', f), `assets/${f}`);
for (const f of ['og.png', 'apple-touch-icon.png', 'favicon-32.png', 'icon-192.png', 'icon-512.png']) cp(join(BRAND, 'guia', 'png', f), `assets/${f}`);
writeFileSync(join(A, 'outfit-semibold.woff2'), ttfToWoff2(readFileSync(join(BRAND, 'fonts', 'Outfit-SemiBold.ttf'))));
writeFileSync(join(A, 'outfit-bold.woff2'), ttfToWoff2(readFileSync(join(BRAND, 'fonts', 'Outfit-Bold.ttf'))));

// página
const pkg = JSON.parse(readFileSync(join(PKG, 'package.json'), 'utf8'));
const count = JSON.parse(readFileSync(join(DIST, 'icons.json'), 'utf8')).length;
// web publicada (Firebase Hosting); cuando haya dominio propio: SITE_URL=https://iconos.midominio.com/ npm run site
const seo = existsSync(join(ROOT, 'site', 'seo.json')) ? JSON.parse(readFileSync(join(ROOT, 'site', 'seo.json'), 'utf8')) : {};
let siteUrl = process.env.SITE_URL || 'https://youricons-3af51.web.app/';
if (siteUrl && !siteUrl.endsWith('/')) siteUrl += '/';
// dos páginas: inglés en / (principal) y español en /es/ (la fuente está en español; el inglés sale de site/i18n/en.json)
const tr = translator(JSON.parse(readFileSync(join(ROOT, 'site', 'i18n', 'en.json'), 'utf8')).pairs);
const LANGS = {
  en: { dir: '', url: siteUrl, locale: 'en_US', other: { url: 'es/', lang: 'es', name: 'Español' } },
  es: { dir: 'es', url: `${siteUrl}es/`, locale: 'es_ES', other: { url: '../', lang: 'en', name: 'English' } },
};
const source = readFileSync(join(ROOT, 'site', 'index.html'), 'utf8');
for (const [lang, L] of Object.entries(LANGS)) {
  let html = source
    .replaceAll('%VERSION%', pkg.version)
    .replaceAll('%COUNT%', String(count))
    .replaceAll('%PAGE_URL%', L.url)
    .replaceAll('%SITE_URL%', siteUrl)
    .replaceAll('%OG_LOCALE%', L.locale)
    .replaceAll('%OTHER_URL%', L.other.url)
    .replaceAll('%OTHER_LANG%', L.other.lang)
    .replaceAll('%OTHER_NAME%', L.other.name)
    // Google Search Console: el código de verificación (meta tag) va en site/seo.json { "googleVerification": "..." }
    .replace('%GOOGLE_VERIFICATION%', seo.googleVerification ? `<meta name="google-site-verification" content="${seo.googleVerification}" />` : '');
  if (lang === 'en') html = tr(html).replace("'./assets/community.js'", "'./assets/community.en.js'").replace("'./assets/combo.js'", "'./assets/combo.en.js'");
  // /es/ está un nivel más abajo: sus rutas relativas apuntan a la raíz
  else html = html.replace(/(["'(])(?:\.\/)?(assets\/|manifest\.webmanifest)/g, '$1../$2');
  mkdirSync(join(OUT, L.dir), { recursive: true });
  writeFileSync(join(OUT, L.dir, 'index.html'), html);
}
writeFileSync(join(OUT, 'admin.html'), readFileSync(join(ROOT, 'site', 'admin.html'), 'utf8'));

// comunidad: módulo de subidas + Firebase (config pública del proyecto web) + lector de SVG (paper.js)
for (const f of ['community', 'combo']) {
  cp(join(ROOT, 'site', `${f}.js`), `assets/${f}.js`); // español (página /es/ y admin)
  writeFileSync(join(A, `${f}.en.js`), tr(readFileSync(join(ROOT, 'site', `${f}.js`), 'utf8')));
}
const unused = tr.unused();
if (unused.length) console.warn(`site: ${unused.length} textos de site/i18n/en.json ya no aparecen en la web:\n  ` + unused.join('\n  '));
cp(join(ROOT, 'node_modules', 'paper', 'dist', 'paper-core.min.js'), 'assets/paper-core.min.js');
// la misma geometría que el build (para dar todos los estilos a los iconos de la comunidad en el navegador)
mkdirSync(join(A, 'lib'), { recursive: true });
const PAPER_IMPORT = "import paper from 'paper';\n\npaper.setup(new paper.Size(24, 24));";
const geoSrc = readFileSync(join(ROOT, 'scripts', 'lib', 'geometry.mjs'), 'utf8');
if (!geoSrc.includes(PAPER_IMPORT)) throw new Error('site: geometry.mjs cambió su import de paper; actualiza scripts/site.mjs');
writeFileSync(join(A, 'lib', 'geometry.mjs'), geoSrc.replace(PAPER_IMPORT, 'const paper = globalThis.paper;\nif (!paper.project) paper.setup(new paper.Size(24, 24));'));
for (const f of ['icon.mjs', 'derive.mjs', 'nodes.mjs', 'svgfont.mjs']) cp(join(ROOT, 'scripts', 'lib', f), `assets/lib/${f}`);
// svg2ttf para el navegador: la web genera las fuentes de los iconos de la comunidad (modo fuente y descargas)
execFileSync(join(ROOT, 'node_modules', '.bin', 'esbuild'), [join(ROOT, 'node_modules', 'svg2ttf', 'index.js'), '--bundle', '--format=esm', '--platform=browser', '--minify',
  '--log-level=warning', `--outfile=${join(A, 'lib', 'svg2ttf.mjs')}`], { stdio: 'inherit' });
const cfgFile = join(ROOT, 'site', 'firebase.config.json');
const cfg = existsSync(cfgFile) ? JSON.parse(readFileSync(cfgFile, 'utf8')) : {};
writeFileSync(join(A, 'firebase-config.js'), `export default ${JSON.stringify(cfg)};\n`);
if (!cfg.projectId) console.warn('site: site/firebase.config.json vacío -> las subidas salen como "no activas"');

writeFileSync(join(OUT, 'manifest.webmanifest'), JSON.stringify({
  name: 'youricons', short_name: 'youricons', start_url: './', display: 'standalone',
  background_color: '#EFEEFC', theme_color: '#25264F',
  icons: [
    { src: 'assets/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: 'assets/icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: 'assets/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
  ],
}, null, 2) + '\n');
// imágenes del README (GitHub y npm las cargan desde aquí)
await readmeImages(DIST, join(A, 'readme'));

writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${siteUrl}sitemap.xml\n`);
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${Object.values(LANGS).map((L) => `  <url>
    <loc>${L.url}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod><changefreq>weekly</changefreq>
    <xhtml:link rel="alternate" hreflang="en" href="${siteUrl}" />
    <xhtml:link rel="alternate" hreflang="es" href="${siteUrl}es/" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}" />
  </url>`).join('\n')}
</urlset>
`);
writeFileSync(join(OUT, '.nojekyll'), ''); // GitHub Pages: sirve los archivos tal cual

const size = (dir) => readdirSync(dir, { withFileTypes: true }).reduce((s, e) => s + (e.isDirectory() ? size(join(dir, e.name)) : readFileSync(join(dir, e.name)).length), 0);
console.log(`site: ${count} iconos, v${pkg.version} -> ${OUT} (${(size(OUT) / 1048576).toFixed(1)} MB)${siteUrl ? '' : '  · sin SITE_URL'}`);

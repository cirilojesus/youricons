// Nueva versión del paquete con los iconos de la comunidad aprobados.
//
//   npm run release             prueba local: trae los aprobados, compila, pasa los tests y deja los paquetes en
//                               release/<paquete>-<versión>.tgz para instalarlos en otro proyecto. NO publica nada
//                               ni cambia la versión.
//   npm run release -- --force  lo mismo aunque no haya iconos nuevos
//   npm run release -- --publish
//                               sube la versión (patch: 0.1.0 -> 0.1.1) y publica en npm
//                               youricons, youricons-svg y youricons-native. Lo usa GitHub Actions
//                               (.github/workflows/release.yml), que se lanza con el botón «Publicar versión» del
//                               panel de admin; publica con Trusted Publishing (sin token).
//
// Si no hay iconos nuevos (icons/community.mjs no cambia) no hace nada.
import { readFileSync, writeFileSync, mkdirSync, appendFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = new Set(process.argv.slice(2));
const PUBLISH = args.has('--publish');
const FORCE = args.has('--force');
const NPM = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const run = (cmd, a, opts = {}) => execFileSync(cmd, a, { cwd: ROOT, stdio: 'inherit', ...opts });
const COMMUNITY = join(ROOT, 'icons', 'community.mjs');
// los tres paquetes npm, siempre con la misma versión
const PACKAGES = ['youricons', 'youricons-svg', 'youricons-native'];
const pkgFile = (p) => join(ROOT, 'packages', p, 'package.json');
const PKG_FILE = pkgFile('youricons');
const read = (f) => { try { return readFileSync(f, 'utf8'); } catch { return ''; } };
// para GitHub Actions: salidas del paso (changed, version)
const output = (k, v) => { if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `${k}=${v}\n`); };

// 1. aprobados -> icons/community.mjs
const before = read(COMMUNITY);
run(process.execPath, [join(ROOT, 'scripts', 'community.mjs')]);
const after = read(COMMUNITY);
const names = (src) => new Set([...src.matchAll(/^ {4}"([a-z0-9-]+)": \{/gm)].map((m) => m[1]));
const added = [...names(after)].filter((n) => !names(before).has(n));
const removed = [...names(before)].filter((n) => !names(after).has(n));
if (before === after && !FORCE) {
  console.log('\nrelease: no hay iconos nuevos de la comunidad; no se hace nada (usa --force para compilar igualmente).');
  output('changed', 'false');
  process.exit(0);
}
if (removed.length) console.warn(`\nrelease: ojo, estos iconos ya no están aprobados y saldrán del paquete: ${removed.join(', ')}`);

// versiones ya publicadas de un paquete ([] si aún no existe)
const published = (p) => {
  try { return [].concat(JSON.parse(execFileSync(NPM, ['view', p, 'versions', '--json'], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }))); }
  catch { return []; }
};

// 2. versión: solo al publicar (en la prueba local se queda la actual)
const pkg = JSON.parse(read(PKG_FILE));
let pending = PACKAGES;
if (PUBLISH) {
  // siguiente patch; si una publicación anterior se quedó a medias (algún paquete ya tiene esa versión y otros no),
  // se reutiliza la versión y solo se publican los que faltan
  const have = Object.fromEntries(PACKAGES.map((p) => [p, published(p)]));
  const [ma, mi, pa] = pkg.version.split('.').map(Number);
  let n = pa + 1;
  while (PACKAGES.every((p) => have[p].includes(`${ma}.${mi}.${n}`))) n++;
  pkg.version = `${ma}.${mi}.${n}`;
  pending = PACKAGES.filter((p) => !have[p].includes(pkg.version));
  if (pending.length < PACKAGES.length) console.log(`\nrelease: ${pkg.version} ya está en npm para ${PACKAGES.filter((p) => !pending.includes(p)).join(', ')}; se publican solo ${pending.join(', ')}`);
  for (const p of PACKAGES) {
    const j = JSON.parse(read(pkgFile(p)));
    j.version = pkg.version;
    writeFileSync(pkgFile(p), JSON.stringify(j, null, 2) + '\n');
  }
}
console.log(`\nrelease: youricons ${pkg.version}${added.length ? ` · nuevos: ${added.join(', ')}` : ''}\n`);

// 3. compilar y probar
run(NPM, ['run', 'build']);
run(NPM, ['test']);

// 4. publicar (CI) o empaquetar para probar en local
if (PUBLISH) {
  for (const p of pending) run(NPM, ['publish', `--workspace=packages/${p}`, '--access', 'public']);
  console.log(`\nrelease: publicados ${pending.map((p) => `${p}@${pkg.version}`).join(', ')} en npm.`);
} else {
  const dir = join(ROOT, 'release');
  mkdirSync(dir, { recursive: true });
  for (const p of PACKAGES) run(NPM, ['pack', `--workspace=packages/${p}`, '--pack-destination', dir], { stdio: ['ignore', 'ignore', 'inherit'] });
  const files = PACKAGES.map((p) => join(dir, `${p}-${pkg.version}.tgz`));
  console.log(`\nrelease: paquetes de prueba listos (no se ha publicado nada):\n${files.map((f) => '  ' + f).join('\n')}\n\n` +
    `Pruébalos en cualquier proyecto (youricons-svg y youricons-native solo si los necesitas):\n  npm i ${files[0]}\n`);
}
output('changed', 'true');
output('version', pkg.version);

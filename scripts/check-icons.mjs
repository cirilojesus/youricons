// Revisa UN archivo de iconos suelto (sin cargar los demás) y genera hojas PNG para verlos.
// Uso: node scripts/check-icons.mjs icons/_wip/tema.mjs <carpeta-salida> [--names a,b]
//  - valida nombres (kebab-case, reservados, duplicados con la librería y dentro del archivo)
//  - compila cada icono en outline (thin / regular / heavy), sharp, rounder y solid
//  - escribe <salida>/sheet-1.png, sheet-2.png... (40 iconos por hoja) con Chrome headless
import { readdirSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { join, resolve, basename } from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { record, compile, solidify } from './lib/icon.mjs';
import { WEIGHTS } from './lib/geometry.mjs';
import { ICONS_DIR } from './lib/load.mjs';

const [fileArg, outArg] = process.argv.slice(2);
if (!fileArg || !outArg) { console.error('uso: node scripts/check-icons.mjs <archivo.mjs> <carpeta-salida> [--names a,b]'); process.exit(1); }
const ni = process.argv.indexOf('--names');
const only = ni > 0 ? new Set(process.argv[ni + 1].split(',')) : null;
const file = resolve(fileArg), out = resolve(outArg);

// nombres que ya existen en la librería (archivos de icons/ que se puedan cargar)
const taken = new Map();
for (const f of readdirSync(ICONS_DIR).filter((f) => f.endsWith('.mjs'))) {
  if (join(ICONS_DIR, f) === file) continue;
  try { const m = (await import(pathToFileURL(join(ICONS_DIR, f)).href)).default; for (const n of Object.keys(m.icons)) taken.set(n, f); } catch { /* archivo de otro en obras */ }
}
const RESERVED = new Set(['thin', 'light', 'regular', 'bold', 'heavy', 'outline', 'solid', 'duotone', 'pixel', 'sketch', 'ink', 'bubble', 'depth', 'shadow', '3d', 'neon', 'gradient', 'svg', 'xs', 'sm', 'lg', '2x', '3x', '4x', '5x', 'fw', 'spin', 'pulse', 'rotate-90', 'rotate-180', 'rotate-270', 'flip-h', 'flip-v', 'icon']);
const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const mod = (await import(pathToFileURL(file).href + '?t=' + Date.now())).default;
const problems = [];
const rows = [];
for (const [name, def] of Object.entries(mod.icons)) {
  if (only && !only.has(name)) continue;
  if (!NAME_RE.test(name)) problems.push(`${name}: nombre inválido (kebab-case)`);
  if (RESERVED.has(name)) problems.push(`${name}: nombre reservado`);
  if (taken.has(name)) problems.push(`${name}: ya existe en icons/${taken.get(name)}`);
  if (!def.tags?.length) problems.push(`${name}: sin tags`);
  try {
    const ops = record(def.draw);
    const fixed = !!(def.fixed ?? mod.fixedWeight);
    const v = (o) => compile(ops, { fixed, ...o }).d;
    rows.push({
      name,
      cells: [
        v({ stroke: WEIGHTS.thin }), v({ stroke: WEIGHTS.regular }), v({ stroke: WEIGHTS.heavy }),
        v({ stroke: WEIGHTS.regular, corners: 'sharp' }), v({ stroke: WEIGHTS.regular, corners: 'rounder' }),
        fixed ? v({}) : compile(solidify(ops), { stroke: WEIGHTS.regular }).d,
      ],
    });
  } catch (e) { problems.push(`${name}: ERROR ${e.message}`); }
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const CHROME = ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(existsSync);
const heads = ['thin', 'regular', 'heavy', 'sharp', 'rounder', 'solid'];
const PER = 40, COLS = 4;
for (let p = 0; p * PER < rows.length; p++) {
  const page = rows.slice(p * PER, (p + 1) * PER);
  const cell = (d) => `<svg viewBox="0 0 24 24" width="40" height="40"><rect width="24" height="24" fill="#f3f3fa"/><path d="${d}" fill="#25264F"/></svg>`;
  const html = `<!doctype html><meta charset="utf-8"><style>body{margin:12px;font:12px system-ui;background:#fff}
    .g{display:grid;grid-template-columns:repeat(${COLS},1fr);gap:10px}.i{border:1px solid #ddd;border-radius:8px;padding:6px}
    .i b{display:block;margin-bottom:4px;font-size:12px}.r{display:flex;gap:4px}</style>
    <div style="margin-bottom:8px;color:#666">${heads.join(' · ')}</div><div class="g">${page.map((r) => `<div class="i"><b>${r.name}</b><div class="r">${r.cells.map(cell).join('')}</div></div>`).join('')}</div>`;
  const tmp = join(out, `_p${p}.html`);
  writeFileSync(tmp, html);
  const h = 40 + Math.ceil(page.length / COLS) * 78;
  if (CHROME) execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--window-size=1200,${h}`, `--screenshot=${join(out, `sheet-${p + 1}.png`)}`, pathToFileURL(tmp).href], { stdio: 'ignore' });
  rmSync(tmp);
}
console.log(`${basename(file)}: ${rows.length} iconos compilados, ${Math.ceil(rows.length / PER)} hojas en ${out}`);
if (problems.length) { console.log('PROBLEMAS:\n  ' + problems.join('\n  ')); process.exitCode = 1; } else console.log('sin problemas');

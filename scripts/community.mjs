// Trae de Firestore los iconos de la comunidad APROBADOS y los escribe en icons/community.mjs,
// para que en el siguiente build entren al paquete con todos los estilos, grosores y la fuente.
// Uso: npm run community   (luego: npm run build)
// Lee la configuración pública de site/firebase.config.json; los aprobados son de lectura pública.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const cfgFile = join(ROOT, 'site', 'firebase.config.json');
const cfg = existsSync(cfgFile) ? JSON.parse(readFileSync(cfgFile, 'utf8')) : {};
if (!cfg.projectId || !cfg.apiKey) { console.error('community: rellena site/firebase.config.json'); process.exit(1); }

const url = `https://firestore.googleapis.com/v1/projects/${cfg.projectId}/databases/(default)/documents:runQuery?key=${cfg.apiKey}`;
const body = { structuredQuery: {
  from: [{ collectionId: 'submissions' }],
  where: { fieldFilter: { field: { fieldPath: 'status' }, op: 'EQUAL', value: { stringValue: 'approved' } } },
  orderBy: [{ field: { fieldPath: 'createdAt' }, direction: 'DESCENDING' }],
  limit: 2000,
} };
const res = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
if (!res.ok) { console.error('community: Firestore respondió', res.status, await res.text()); process.exit(1); }

// valor REST de Firestore -> JS
const val = (v) => v.stringValue ?? (v.integerValue != null ? +v.integerValue : v.doubleValue ?? v.booleanValue ??
  (v.arrayValue ? (v.arrayValue.values || []).map(val) : v.mapValue ? Object.fromEntries(Object.entries(v.mapValue.fields || {}).map(([k, x]) => [k, val(x)])) : v.timestampValue ?? null));
const docs = (await res.json()).filter((r) => r.document).map((r) => Object.fromEntries(Object.entries(r.document.fields).map(([k, v]) => [k, val(v)])));

// nombres que ya usa la librería (sin contar este archivo)
const taken = new Set();
for (const f of readdirSync(join(ROOT, 'icons')).filter((f) => f.endsWith('.mjs') && f !== 'community.mjs')) {
  for (const n of Object.keys((await import(pathToFileURL(join(ROOT, 'icons', f)).href)).default.icons)) taken.add(n);
}

const PATH_RE = /^[MmLlHhVvCcSsQqTtAaZz0-9eE.,\s+-]*$/;
const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const out = [], skipped = [];
for (const d of docs) {
  const fills = (d.fills || []).filter((p) => typeof p === 'string' && PATH_RE.test(p));
  const strokes = (d.strokes || []).filter((s) => s && typeof s.d === 'string' && PATH_RE.test(s.d)).map((s) => ({ d: s.d, w: Math.min(6, Math.max(0.25, +s.w || 2)) }));
  if (!NAME_RE.test(d.name || '') || taken.has(d.name)) { skipped.push(d.name); continue; }
  if (!fills.length && !strokes.length) { skipped.push(d.name); continue; }
  taken.add(d.name);
  const tags = [...new Set([...(d.tags || []).filter((t) => typeof t === 'string').map((t) => t.slice(0, 30)), 'comunidad'])];
  out.push({ name: d.name, category: typeof d.category === 'string' && NAME_RE.test(d.category) ? d.category : null, author: String(d.author || '').slice(0, 60), tags, fills, strokes });
}
out.sort((a, b) => a.name.localeCompare(b.name));

const J = JSON.stringify;
const src = `// Generado por scripts/community.mjs: iconos enviados por la comunidad y aprobados. No editar a mano.
// Los rellenos van con fill() y los trazos con s(d, ancho), así cambian con el grosor y la redondez como el resto.
export default {
  category: 'community',
  icons: {
${out.map((i) => `    ${J(i.name)}: { tags: ${J(i.tags)}, author: ${J(i.author)},${i.category && i.category !== 'community' ? ` also: [${J(i.category)}],` : ''}
      draw: ({ fill, s }) => { ${[...i.fills.map((d) => `fill(${J(d)});`), ...i.strokes.map((x) => `s(${J(x.d)}, ${x.w});`)].join(' ')} } },`).join('\n')}
  },
};
`;
writeFileSync(join(ROOT, 'icons', 'community.mjs'), src);
console.log(`community: ${out.length} iconos -> icons/community.mjs${skipped.length ? ` · omitidos (nombre repetido o vacío): ${skipped.join(', ')}` : ''}`);
console.log('Ahora: npm run build');

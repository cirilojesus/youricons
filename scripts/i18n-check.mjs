// Lista los textos que siguen en español en la versión en inglés de la web (después de npm run site).
//   node scripts/i18n-check.mjs
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spanishLeftovers } from './lib/i18n.mjs';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'site', 'dist');
let n = 0;
for (const f of ['index.html', 'assets/community.en.js', 'assets/combo.en.js']) {
  for (const { line, text } of spanishLeftovers(readFileSync(join(OUT, f), 'utf8'))) { console.log(`${f}:${line}  ${text}`); n++; }
}
console.log(n ? `\n${n} textos posiblemente sin traducir` : 'sin restos en español');
process.exitCode = n ? 1 : 0;

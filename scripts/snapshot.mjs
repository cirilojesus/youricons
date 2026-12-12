// Huella visual de todos los iconos: cada icono se dibuja en los 11 estilos, los 5 grosores y las 4 esquinas, y se
// guarda un hash corto del resultado. El test (tests/visual.test.mjs) avisa si algún icono se dibuja distinto.
// Si el cambio es intencionado (un icono nuevo o redibujado), acepta la nueva huella con: npm run snapshot
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const FILE = fileURLToPath(new URL('../tests/snapshots/render.json', import.meta.url));

export async function fingerprint() {
  const { toSvg, VARIANTS, WEIGHTS, CORNERS } = await import('youricons');
  const { icons } = await import('youricons/all');
  const looks = [
    ...VARIANTS.map((variant) => ({ variant })),
    ...Object.keys(WEIGHTS).map((weight) => ({ weight })),
    ...Object.keys(CORNERS).map((corners) => ({ corners, variant: 'solid' })),
  ];
  const out = {};
  for (const name of Object.keys(icons).sort()) {
    const h = createHash('sha1');
    for (const look of looks) h.update(toSvg(icons[name], { ...look, idPrefix: 'x' }));
    out[name] = h.digest('hex').slice(0, 12);
  }
  return out;
}

export const saved = () => JSON.parse(readFileSync(FILE, 'utf8'));

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const fp = await fingerprint();
  writeFileSync(FILE, JSON.stringify(fp, null, 0).replace(/,"/g, ',\n"') + '\n');
  console.log(`huella visual de ${Object.keys(fp).length} iconos -> tests/snapshots/render.json`);
}

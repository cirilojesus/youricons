// Test visual: compara cómo se dibuja cada icono (11 estilos, 5 grosores, 4 esquinas) con la huella guardada.
// Falla si un cambio en el renderer o en los datos altera algún icono sin querer.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fingerprint, saved } from '../scripts/snapshot.mjs';

test('Visual: todos los iconos se dibujan igual que en la huella guardada', async () => {
  const now = await fingerprint();
  const before = saved();
  const changed = Object.keys(now).filter((n) => n in before && now[n] !== before[n]);
  const added = Object.keys(now).filter((n) => !(n in before));
  const removed = Object.keys(before).filter((n) => !(n in now));
  const list = (a) => a.slice(0, 20).join(', ') + (a.length > 20 ? ` y ${a.length - 20} más` : '');
  const msg = [
    changed.length && `se dibujan distinto (${changed.length}): ${list(changed)}`,
    removed.length && `ya no existen (${removed.length}): ${list(removed)}`,
  ].filter(Boolean).join('\n');
  // los iconos nuevos (p. ej. los de la comunidad al publicar) no fallan: solo se avisa
  if (added.length) console.log(`iconos nuevos sin huella (${added.length}): ${list(added)} -> npm run snapshot`);
  assert.ok(!msg, `${msg}\nSi el cambio es intencionado: npm run snapshot`);
});

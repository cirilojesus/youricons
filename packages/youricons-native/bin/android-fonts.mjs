#!/usr/bin/env node
// Copia las fuentes de youricons a un proyecto Android nativo con nombres válidos en res/font
// (YourIcons-Solid-Bold.ttf -> youricons_solid_bold.ttf), que son los que usa YourIconsCompose.kt (R.font...).
// Uso: npx youricons-android-fonts [carpeta res/font]   (por defecto app/src/main/res/font)
import { copyFileSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const src = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist', 'fonts');
const dest = resolve(process.argv[2] || 'app/src/main/res/font');
mkdirSync(dest, { recursive: true });
const files = readdirSync(src).filter((f) => f.endsWith('.ttf'));
for (const f of files) copyFileSync(join(src, f), join(dest, f.toLowerCase().replace(/-/g, '_')));
console.log(`youricons: ${files.length} fuentes copiadas a ${dest}`);

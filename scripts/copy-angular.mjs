// Copia la salida de ng-packagr (packages/angular/dist) dentro del paquete único: youricons/angular
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './lib/load.mjs';

const src = join(ROOT, 'packages', 'angular', 'dist');
const dest = join(ROOT, 'packages', 'youricons', 'dist', 'angular');
mkdirSync(dest, { recursive: true });
cpSync(join(src, 'fesm2022', 'youricons-angular.mjs'), join(dest, 'index.mjs'));
const dts = readFileSync(join(src, 'types', 'youricons-angular.d.ts'), 'utf8');
writeFileSync(join(dest, 'index.d.ts'), dts);
console.log('✔ youricons/angular');

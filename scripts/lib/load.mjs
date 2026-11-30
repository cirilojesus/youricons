// Carga todas las definiciones de icons/*.mjs (y icons/svg/**) y graba sus operaciones.
import { readdirSync, existsSync, readFileSync } from 'node:fs';
import { join, dirname, basename } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { record, solidify } from './icon.mjs';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const ICONS_DIR = join(ROOT, 'icons');

const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// SVG propios en icons/svg/<categoria>/<nombre>.svg (solo rellenos)
function loadRawSvgs() {
  const dir = join(ICONS_DIR, 'svg');
  if (!existsSync(dir)) return [];
  const out = [];
  for (const cat of readdirSync(dir, { withFileTypes: true })) {
    if (!cat.isDirectory()) continue;
    for (const f of readdirSync(join(dir, cat.name))) {
      if (!f.endsWith('.svg')) continue;
      const src = readFileSync(join(dir, cat.name, f), 'utf8');
      const ds = [...src.matchAll(/\sd="([^"]+)"/g)].map((m) => m[1]);
      if (!ds.length) throw new Error(`${f}: sin <path d="...">`);
      if (/stroke=/.test(src) && !/stroke="none"/.test(src)) {
        console.warn(`⚠ ${f}: usa stroke; las fuentes solo admiten rellenos. Convierte trazos a contornos.`);
      }
      out.push({ name: basename(f, '.svg'), categories: [cat.name], tags: [], fixed: true, draw: ({ fill }) => ds.forEach(fill) });
    }
  }
  return out;
}

/**
 * Devuelve [{ name, categories, tags, fixed, ops, solidOps }].
 * Un icono puede estar en varias categorías: la del archivo (+ `categories` del módulo) y `also: [...]` del icono.
 */
export async function loadIcons({ filter } = {}) {
  const files = readdirSync(ICONS_DIR).filter((f) => f.endsWith('.mjs')).sort();
  const defs = [];
  for (const f of files) {
    const mod = (await import(pathToFileURL(join(ICONS_DIR, f)).href)).default;
    const modCats = [mod.category, ...(mod.categories || [])];
    for (const [name, def] of Object.entries(mod.icons)) {
      if (!def || typeof def.draw !== 'function') throw new Error(`${f}: el icono "${name}" no tiene función draw`);
      // `categories` en el icono reemplaza las del archivo; `also` las amplía
      const categories = [...new Set([...(def.categories || modCats), ...(def.also || [])])];
      // fixed: logos/marcas, que no cambian con el grosor ni la redondez
      defs.push({ name, categories, tags: def.tags || [], fixed: !!(def.fixed ?? mod.fixedWeight), draw: def.draw });
    }
  }
  defs.push(...loadRawSvgs());
  // nombres reservados: chocarían con las clases CSS modificadoras (yi-bold, yi-solid, yi-spin...)
  const RESERVED = new Set(['thin', 'light', 'regular', 'bold', 'heavy', 'outline', 'solid', 'duotone', 'pixel', 'sketch', 'ink', 'bubble', 'depth', 'neon', 'gradient', 'svg', 'xs', 'sm', 'lg', '2x', '3x', '4x', '5x', 'fw', 'spin', 'pulse', 'rotate-90', 'rotate-180', 'rotate-270', 'flip-h', 'flip-v', 'icon']);
  const seen = new Set();
  for (const def of defs) {
    if (RESERVED.has(def.name)) throw new Error(`"${def.name}" está reservado (choca con la clase CSS yi-${def.name}); usa otro nombre`);
    if (!NAME_RE.test(def.name)) throw new Error(`Nombre inválido: "${def.name}" (usa kebab-case)`);
    if (seen.has(def.name)) throw new Error(`Icono duplicado: ${def.name}`);
    seen.add(def.name);
  }
  // Los "<nombre>-fill" con icono base no son iconos aparte: su dibujo es la versión Solid del icono base
  // (y "<nombre>-fill" sigue funcionando como alias). Los que no tienen base se quedan como iconos normales.
  const names0 = new Set(defs.map((d) => d.name));
  const isFillOverride = (d) => d.name.endsWith('-fill') && names0.has(d.name.slice(0, -5));
  const selected = (filter ? defs.filter(filter) : defs).filter((d) => !isFillOverride(d));
  const byName = new Map(defs.map((d) => [d.name, d]));
  const opsOf = new Map();
  const ops = (def) => {
    if (!opsOf.has(def.name)) {
      try { opsOf.set(def.name, record(def.draw)); } catch (e) { throw new Error(`Error en "${def.name}": ${e.message}`); }
    }
    return opsOf.get(def.name);
  };
  const icons = selected.map((def) => {
    const o = ops(def);
    // estilo solid: si existe "<nombre>-fill" hecho a mano se usa ese; si no, se deriva automáticamente
    const fillDef = byName.get(def.name + '-fill');
    let solidOps;
    try {
      solidOps = def.fixed ? o : fillDef ? ops(fillDef) : solidify(o);
    } catch (e) {
      throw new Error(`Error derivando solid de "${def.name}": ${e.message}`);
    }
    const tags = fillDef ? [...new Set([...def.tags, ...fillDef.tags])] : def.tags;
    return { name: def.name, categories: def.categories, category: def.categories[0], tags, fixed: def.fixed, ops: o, solidOps, hasFill: !!fillDef };
  });
  return icons.sort((a, b) => a.name.localeCompare(b.name));
}

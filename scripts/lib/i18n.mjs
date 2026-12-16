// Web en dos idiomas: la fuente (site/index.html, community.js, combo.js) está en español y la versión en inglés
// se genera con site/i18n/en.json: { "pairs": [["texto exacto en español", "English text"], ...] }.
// Cada par se sustituye literalmente (los más largos primero, para que una frase no rompa otra más larga).

/** pairs -> (texto, archivo) => texto traducido. Al final, unused() da los pares que no se usaron en ningún archivo. */
export function translator(pairs) {
  const sorted = [...pairs].sort((a, b) => b[0].length - a[0].length);
  const used = new Set();
  const tr = (text) => {
    for (const [es, en] of sorted) {
      if (!text.includes(es)) continue;
      used.add(es);
      text = text.replaceAll(es, en);
    }
    return text;
  };
  tr.unused = () => pairs.filter(([es]) => !used.has(es)).map(([es]) => es);
  return tr;
}

/** Palabras en español que no deberían quedar en el texto visible de la versión en inglés. */
const SPANISH = /[áéíóúñ¿¡]|\b(iconos?|estilos?|fuente|grosor|esquinas|buscar|subir|sube|categoría|copiar|copiado|descargar|para|con|sin|los|las|del|una?|que|tu|tus|aquí|más|también|todos?|nuevo|enviar)\b/i;

/**
 * Restos en español en el HTML/JS ya traducido: textos entre etiquetas, atributos visibles y cadenas de JS.
 * Ignora comentarios, CSS y código. Devuelve [{ line, text }].
 */
export function spanishLeftovers(src) {
  const out = [];
  const code = src
    .replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, ' '))
    .replace(/<style[\s\S]*?<\/style>/g, (m) => m.replace(/[^\n]/g, ' '))
    .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '))
    .replace(/(^|[^:'"`\\])\/\/[^\n]*/g, (m, p) => p + ' '.repeat(m.length - p.length));
  const lines = code.split('\n');
  const pieces = /(>[^<>{}]+<)|((?:title|alt|placeholder|aria-label|content|label)="[^"]*")|('(?:[^'\\\n]|\\.)*')|(`(?:[^`\\]|\\.)*`)|("(?:[^"\\\n]|\\.)*")/g;
  lines.forEach((l, i) => {
    for (const m of l.matchAll(pieces)) if (SPANISH.test(m[0].replace(/\$\{[^}]*\}/g, ''))) out.push({ line: i + 1, text: m[0].trim().slice(0, 120) });
  });
  return out;
}

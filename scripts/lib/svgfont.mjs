// Fuente SVG intermedia (svg2ttf la convierte a TTF). Sin dependencias de Node: la usa también la web
// para generar en el navegador las fuentes de los iconos de la comunidad.
import { toFontPath } from './geometry.mjs';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const hexEntity = (cp) => `&#x${cp.toString(16)};`;

/**
 * Fuente SVG (formato SVG 1.1 fonts) con un glifo por codepoint y otro por ligadura (nombre del icono).
 * Métricas: 1000 unidades por em, ascent 875, descent -125 (igual que Font Awesome).
 */
export function buildSvgFont(icons, { family, unitsPerEm = 1000, ascent = 875, descent = -125, grid = 24 }) {
  const glyphs = [];
  for (const ic of icons) {
    const d = toFontPath(ic.d, unitsPerEm / grid, ascent);
    glyphs.push(`<glyph glyph-name="${esc(ic.name)}" unicode="${hexEntity(ic.cp)}" horiz-adv-x="${unitsPerEm}" d="${d}"/>`);
    // ligadura: escribir el nombre muestra el icono
    glyphs.push(`<glyph glyph-name="${esc(ic.name)}-liga" unicode="${esc(ic.name)}" horiz-adv-x="${unitsPerEm}" d="${d}"/>`);
  }
  return `<?xml version="1.0" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg"><defs>
<font id="${esc(family)}" horiz-adv-x="${unitsPerEm}">
<font-face font-family="${esc(family)}" font-weight="400" font-style="normal" units-per-em="${unitsPerEm}" ascent="${ascent}" descent="${descent}"/>
<missing-glyph horiz-adv-x="0"/>
${glyphs.join('\n')}
</font></defs></svg>
`;
}


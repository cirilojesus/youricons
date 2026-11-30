import { pt, regular, star } from '../scripts/lib/geometry.mjs';

const FRAME = ({ rect }) => rect(3, 3, 18, 18, 2);
const arc = (cx, cy, r, a1, a2) => {
  const p = pt(cx, cy, r, a1), q = pt(cx, cy, r, a2);
  return `M${p.join(' ')}A${r} ${r} 0 0 1 ${q.join(' ')}`;
};
const L = ['layout'], T = ['text'], M = ['math'], SH = ['shapes'];

export default {
  category: 'arrows',
  icons: {
    // ---------- flechas gruesas ----------
    'arrow-big-up': { tags: ['flecha grande', 'arriba', 'subir'], draw: ({ s }) => s('M12 3l8.5 9h-5v8.5h-7V12h-5z') },
    'arrow-big-down': { tags: ['flecha grande', 'abajo', 'bajar'], draw: ({ s }) => s('M12 21l8.5-9h-5V3.5h-7V12h-5z') },
    'arrow-big-left': { tags: ['flecha grande', 'izquierda', 'atrás'], draw: ({ s }) => s('M3 12l9-8.5v5h8.5v7H12v5z') },
    'arrow-big-right': { tags: ['flecha grande', 'derecha', 'siguiente'], draw: ({ s }) => s('M21 12l-9-8.5v5H3.5v7H12v5z') },

    // ---------- flechas hacia / desde una línea ----------
    'arrow-up-to-line': { tags: ['subir al inicio', 'arriba', 'scroll top'], draw: ({ s }) => { s('M5 3.5h14'); s('M12 21V8.5'); s('M6.5 14 12 8.5l5.5 5.5'); } },
    'arrow-down-to-line': { tags: ['bajar al final', 'abajo', 'bottom'], draw: ({ s }) => { s('M5 20.5h14'); s('M12 3v12.5'); s('M6.5 10 12 15.5l5.5-5.5'); } },
    'arrow-left-to-line': { tags: ['al inicio', 'izquierda', 'primero'], draw: ({ s }) => { s('M3.5 5v14'); s('M21 12H8.5'); s('M14 6.5 8.5 12l5.5 5.5'); } },
    'arrow-right-to-line': { tags: ['al final', 'derecha', 'tabulador', 'tab'], draw: ({ s }) => { s('M20.5 5v14'); s('M3 12h12.5'); s('M10 6.5l5.5 5.5-5.5 5.5'); } },
    'arrow-up-from-line': { tags: ['subir', 'levantar', 'upload'], draw: ({ s }) => { s('M5 20.5h14'); s('M12 16V3.5'); s('M6.5 9 12 3.5 17.5 9'); } },
    'arrow-down-from-line': { tags: ['bajar', 'soltar', 'drop'], draw: ({ s }) => { s('M5 3.5h14'); s('M12 8v12.5'); s('M6.5 15l5.5 5.5 5.5-5.5'); } },

    // ---------- chevrons en círculo ----------
    'chevron-up-circle': { tags: ['flecha', 'arriba', 'contraer'], draw: ({ circle, s }) => { circle(12, 12, 9.5); s('M8 13.75l4-4 4 4'); } },
    'chevron-down-circle': { tags: ['flecha', 'abajo', 'desplegar'], draw: ({ circle, s }) => { circle(12, 12, 9.5); s('M8 10.25l4 4 4-4'); } },
    'chevron-left-circle': { tags: ['flecha', 'izquierda', 'anterior'], draw: ({ circle, s }) => { circle(12, 12, 9.5); s('M13.75 8l-4 4 4 4'); } },
    'chevron-right-circle': { tags: ['flecha', 'derecha', 'siguiente'], draw: ({ circle, s }) => { circle(12, 12, 9.5); s('M10.25 8l4 4-4 4'); } },

    // ---------- flechas en cuadrado ----------
    'arrow-up-square': { tags: ['flecha', 'arriba', 'cuadrado'], draw: ({ rect, s }) => { rect(3, 3, 18, 18, 3); s('M12 16.5v-9'); s('M8 11.5l4-4 4 4'); } },
    'arrow-down-square': { tags: ['flecha', 'abajo', 'cuadrado'], draw: ({ rect, s }) => { rect(3, 3, 18, 18, 3); s('M12 7.5v9'); s('M8 12.5l4 4 4-4'); } },
    'arrow-left-square': { tags: ['flecha', 'izquierda', 'cuadrado'], draw: ({ rect, s }) => { rect(3, 3, 18, 18, 3); s('M16.5 12h-9'); s('M11.5 8l-4 4 4 4'); } },
    'arrow-right-square': { tags: ['flecha', 'derecha', 'cuadrado'], draw: ({ rect, s }) => { rect(3, 3, 18, 18, 3); s('M7.5 12h9'); s('M12.5 8l4 4-4 4'); } },

    // ---------- esquinas ----------
    'corner-up-left': { tags: ['responder', 'volver', 'esquina'], draw: ({ s }) => { s('M9 14 4 9l5-5'); s('M20 20v-7a4 4 0 0 0-4-4H4'); } },
    'corner-down-right': { tags: ['subcarpeta', 'esquina', 'subdirectory'], draw: ({ s }) => { s('M15 10l5 5-5 5'); s('M4 4v7a4 4 0 0 0 4 4h12'); } },
    'corner-left-up': { tags: ['esquina', 'girar', 'arriba'], draw: ({ s }) => { s('M14 9 9 4 4 9'); s('M20 20h-7a4 4 0 0 1-4-4V4'); } },
    'corner-right-up': { tags: ['esquina', 'girar', 'arriba'], draw: ({ s }) => { s('M10 9l5-5 5 5'); s('M4 20h7a4 4 0 0 0 4-4V4'); } },
    'corner-left-down': { tags: ['esquina', 'girar', 'abajo'], draw: ({ s }) => { s('M14 15l-5 5-5-5'); s('M20 4h-7a4 4 0 0 0-4 4v12'); } },
    'corner-right-down': { tags: ['esquina', 'girar', 'abajo'], draw: ({ s }) => { s('M10 15l5 5 5-5'); s('M4 4h7a4 4 0 0 1 4 4v12'); } },

    // ---------- giros y curvas ----------
    'u-turn-left': { tags: ['cambio de sentido', 'media vuelta', 'u-turn'], draw: ({ s }) => { s('M17.5 21V9.5a5.25 5.25 0 0 0-10.5 0v11'); s('M3 16.5l4 4 4-4'); } },
    'u-turn-right': { tags: ['cambio de sentido', 'media vuelta', 'u-turn'], draw: ({ s }) => { s('M6.5 21V9.5a5.25 5.25 0 0 1 10.5 0v11'); s('M13 16.5l4 4 4-4'); } },
    'arrow-arc-right': { tags: ['curva', 'saltar', 'arco'], draw: ({ s }) => { s('M3.5 17.5a7.5 7.5 0 0 1 15 0'); s('M15 14l3.5 3.5L22 14'); } },
    'arrow-arc-left': { tags: ['curva', 'volver', 'arco'], draw: ({ s }) => { s('M20.5 17.5a7.5 7.5 0 0 0-15 0'); s('M2 14l3.5 3.5L9 14'); } },
    'arrow-loop': { tags: ['bucle', 'rizo', 'loop'], draw: ({ s }) => { s('M2.5 16.5c5 0 8.5-2 8.5-6.5a3.25 3.25 0 0 0-6.5 0c0 4.5 4 6.5 14 6.5'); s('M16 13l3.5 3.5L16 20'); } },
    'rotate-ccw-square': { tags: ['girar a la izquierda', 'rotar imagen', 'rotate'], draw: ({ rect, s }) => { rect(3, 11, 10, 10, 2); s('M21 15a8 8 0 0 0-8-8H8'); s('M10.5 4 7.5 7l3 3'); } },
    'rotate-cw-square': { tags: ['girar a la derecha', 'rotar imagen', 'rotate'], draw: ({ rect, s }) => { rect(11, 11, 10, 10, 2); s('M3 15a8 8 0 0 1 8-8h5'); s('M13.5 4l3 3-3 3'); } },

    // ---------- unir / dividir ----------
    'arrow-merge': { tags: ['fusionar', 'unir', 'merge'], draw: ({ s }) => { s('M6 21v-4l6-6'); s('M18 21v-4l-6-6V3'); s('M8 7l4-4 4 4'); } },
    'arrow-split': { tags: ['dividir', 'bifurcar', 'split'], draw: ({ s }) => { s('M12 21v-8.5L5 5.5'); s('M12 12.5l7-7'); s('M5 10V5h5'); s('M14 5h5v5'); } },

    // ---------- chevrons dobles opuestos ----------
    'chevrons-up-down': { tags: ['selector', 'desplegable', 'ordenar'], draw: ({ s }) => { s('M7 9l5-5 5 5'); s('M7 15l5 5 5-5'); } },
    'chevrons-down-up': { tags: ['contraer', 'plegar', 'collapse'], draw: ({ s }) => { s('M7 4l5 5 5-5'); s('M7 20l5-5 5 5'); } },
    'chevrons-left-right': { tags: ['expandir', 'ancho', 'horizontal'], draw: ({ s }) => { s('M9 7l-5 5 5 5'); s('M15 7l5 5-5 5'); } },
    'chevrons-right-left': { tags: ['contraer', 'estrechar', 'horizontal'], draw: ({ s }) => { s('M4 7l5 5-5 5'); s('M20 7l-5 5 5 5'); } },
    'chevron-first': { tags: ['primero', 'inicio', 'first'], draw: ({ s }) => { s('M17 6l-6 6 6 6'); s('M7 6v12'); } },
    'chevron-last': { tags: ['último', 'final', 'last'], draw: ({ s }) => { s('M7 6l6 6-6 6'); s('M17 6v12'); } },

    // ---------- plegar / desplegar ----------
    'fold-vertical': { tags: ['plegar', 'contraer', 'fold'], draw: ({ s }) => { s('M3 12h18'); s('M12 2.5V9'); s('M9 6l3 3 3-3'); s('M12 21.5V15'); s('M9 18l3-3 3 3'); } },
    'unfold-vertical': { tags: ['desplegar', 'expandir', 'unfold'], draw: ({ s }) => { s('M3 12h18'); s('M12 9V2.5'); s('M9 5.5l3-3 3 3'); s('M12 15v6.5'); s('M9 18.5l3 3 3-3'); } },
    'fold-horizontal': { tags: ['plegar', 'contraer', 'fold'], draw: ({ s }) => { s('M12 3v18'); s('M2.5 12H9'); s('M6 9l3 3-3 3'); s('M21.5 12H15'); s('M18 9l-3 3 3 3'); } },
    'unfold-horizontal': { tags: ['desplegar', 'expandir', 'unfold'], draw: ({ s }) => { s('M12 3v18'); s('M9 12H2.5'); s('M5.5 9l-3 3 3 3'); s('M15 12h6.5'); s('M18.5 9l3 3-3 3'); } },

    // ---------- ampliar / reducir ----------
    shrink: { tags: ['reducir', 'contraer', 'shrink'], draw: ({ s }) => { s('M14 10l7-7'); s('M14 4.5V10h5.5'); s('M10 14l-7 7'); s('M10 19.5V14H4.5'); } },
    'arrows-maximize': { tags: ['maximizar', 'ampliar', 'pantalla completa'], draw: ({ s }) => {
      s('M3 3l6 6'); s('M3 8V3h5'); s('M21 3l-6 6'); s('M16 3h5v5'); s('M3 21l6-6'); s('M3 16v5h5'); s('M21 21l-6-6'); s('M16 21h5v-5');
    } },
    'arrows-minimize': { tags: ['minimizar', 'reducir', 'contraer'], draw: ({ s }) => {
      s('M3 3l6 6'); s('M4 9h5V4'); s('M21 3l-6 6'); s('M15 4v5h5'); s('M3 21l6-6'); s('M4 15h5v5'); s('M21 21l-6-6'); s('M15 20v-5h5');
    } },
    'move-horizontal': { tags: ['mover', 'horizontal', 'ancho'], draw: ({ s }) => { s('M3 12h18'); s('M6.5 8.5 3 12l3.5 3.5'); s('M17.5 8.5 21 12l-3.5 3.5'); } },
    'move-vertical': { tags: ['mover', 'vertical', 'alto'], draw: ({ s }) => { s('M12 3v18'); s('M8.5 6.5 12 3l3.5 3.5'); s('M8.5 17.5 12 21l3.5-3.5'); } },
    'move-diagonal': { tags: ['mover', 'diagonal', 'redimensionar'], draw: ({ s }) => { s('M4.5 19.5l15-15'); s('M4.5 13v6.5H11'); s('M13 4.5h6.5V11'); } },

    // ---------- ordenar ----------
    'sort-alpha': { tags: ['orden alfabético', 'a-z', 'sort'], categories: ['arrows', 'text'], draw: ({ s }) => {
      s('M6 4v16'); s('M2.5 16.5 6 20l3.5-3.5'); s('M13.5 11 16.5 3.5l3 7.5'); s('M14.5 8.5h4'); s('M13.5 14h6l-6 6.5h6');
    } },

    // ---------- voltear ----------
    'flip-horizontal': { tags: ['voltear', 'espejo', 'reflejar'], categories: ['arrows', 'layout'], draw: ({ s, dot }) => {
      s('M9 5.5 3 18.5h6z'); s('M15 5.5l6 13h-6z'); dot(12, 3.5, 1); dot(12, 8.5, 1); dot(12, 13.5, 1); dot(12, 18.5, 1);
    } },
    'flip-vertical': { tags: ['voltear', 'espejo', 'reflejar'], categories: ['arrows', 'layout'], draw: ({ s, dot }) => {
      s('M5.5 9 18.5 3v6z'); s('M5.5 15l13 6v-6z'); dot(3.5, 12, 1); dot(8.5, 12, 1); dot(13.5, 12, 1); dot(18.5, 12, 1);
    } },

    // ================= DISEÑO / LAYOUT =================
    'sidebar-collapse': { tags: ['cerrar panel', 'barra lateral', 'ocultar'], categories: L, draw: (c) => { FRAME(c); c.s('M9 3v18'); c.s('M15.5 9.5 13 12l2.5 2.5'); } },
    'sidebar-expand': { tags: ['abrir panel', 'barra lateral', 'mostrar'], categories: L, draw: (c) => { FRAME(c); c.s('M9 3v18'); c.s('M13 9.5l2.5 2.5-2.5 2.5'); } },
    'columns-3': { tags: ['tres columnas', 'columnas'], categories: L, draw: (c) => { FRAME(c); c.s('M9 3v18'); c.s('M15 3v18'); } },
    'rows-3': { tags: ['tres filas', 'filas'], categories: L, draw: (c) => { FRAME(c); c.s('M3 9h18'); c.s('M3 15h18'); } },
    'layout-list': { tags: ['vista de lista', 'elementos', 'list view'], categories: L, draw: ({ rect, s }) => {
      rect(3, 3.5, 7, 7, 1.5); s('M13.5 5h7.5'); s('M13.5 9h4.5'); rect(3, 13.5, 7, 7, 1.5); s('M13.5 15h7.5'); s('M13.5 19h4.5');
    } },
    'layout-template': { tags: ['plantilla', 'maqueta', 'template'], categories: L, draw: ({ rect }) => { rect(3, 3, 18, 7, 1.5); rect(3, 13, 8, 8, 1.5); rect(14, 13, 7, 8, 1.5); } },
    'gallery-horizontal': { tags: ['carrusel', 'galería', 'carousel'], categories: L, draw: ({ rect, s }) => { rect(6.5, 4, 11, 16, 2); s('M3 6.5v11'); s('M21 6.5v11'); } },
    'gallery-vertical': { tags: ['carrusel vertical', 'galería', 'feed'], categories: L, draw: ({ rect, s }) => { rect(4, 6.5, 16, 11, 2); s('M6.5 3h11'); s('M6.5 21h11'); } },
    'align-objects-left': { tags: ['alinear a la izquierda', 'objetos', 'diseño'], categories: L, draw: ({ rect, s }) => { s('M3.5 3v18'); rect(7, 5, 13.5, 5, 1.5); rect(7, 14, 8.5, 5, 1.5); } },
    'align-objects-center': { tags: ['centrar horizontal', 'objetos', 'diseño'], categories: L, draw: ({ rect, s }) => {
      s('M12 2.5V5'); s('M12 10v4'); s('M12 19v2.5'); rect(4, 5, 16, 5, 1.5); rect(6.5, 14, 11, 5, 1.5);
    } },
    'align-objects-right': { tags: ['alinear a la derecha', 'objetos', 'diseño'], categories: L, draw: ({ rect, s }) => { s('M20.5 3v18'); rect(3.5, 5, 13.5, 5, 1.5); rect(8.5, 14, 8.5, 5, 1.5); } },
    'align-objects-top': { tags: ['alinear arriba', 'objetos', 'diseño'], categories: L, draw: ({ rect, s }) => { s('M3 3.5h18'); rect(5, 7, 5, 13.5, 1.5); rect(14, 7, 5, 8.5, 1.5); } },
    'align-objects-middle': { tags: ['centrar vertical', 'objetos', 'diseño'], categories: L, draw: ({ rect, s }) => {
      s('M2.5 12H5'); s('M10 12h4'); s('M19 12h2.5'); rect(5, 4, 5, 16, 1.5); rect(14, 6.5, 5, 11, 1.5);
    } },
    'align-objects-bottom': { tags: ['alinear abajo', 'objetos', 'diseño'], categories: L, draw: ({ rect, s }) => { s('M3 20.5h18'); rect(5, 3.5, 5, 13.5, 1.5); rect(14, 8.5, 5, 8.5, 1.5); } },
    'distribute-horizontal': { tags: ['distribuir', 'espaciado', 'horizontal'], categories: L, draw: ({ rect, s }) => { s('M3.5 3v18'); s('M20.5 3v18'); rect(8.5, 6.5, 7, 11, 1.5); } },
    'distribute-vertical': { tags: ['distribuir', 'espaciado', 'vertical'], categories: L, draw: ({ rect, s }) => { s('M3 3.5h18'); s('M3 20.5h18'); rect(6.5, 8.5, 11, 7, 1.5); } },
    'bounding-box': { tags: ['selección', 'vector', 'transformar'], categories: ['layout', 'shapes'], draw: ({ rect, s }) => {
      rect(2.5, 2.5, 4, 4, 1); rect(17.5, 2.5, 4, 4, 1); rect(2.5, 17.5, 4, 4, 1); rect(17.5, 17.5, 4, 4, 1);
      s('M6.5 4.5h11'); s('M6.5 19.5h11'); s('M4.5 6.5v11'); s('M19.5 6.5v11');
    } },
    artboard: { tags: ['mesa de trabajo', 'marco', 'frame'], categories: L, draw: ({ s }) => { s('M7.5 3v18'); s('M16.5 3v18'); s('M3 7.5h18'); s('M3 16.5h18'); } },
    'layout-sidebar-header': { tags: ['cabecera y lateral', 'diseño web'], categories: L, draw: (c) => { FRAME(c); c.s('M3 8.5h18'); c.s('M15.5 8.5V21'); } },

    // ================= TEXTO =================
    subscript: { tags: ['subíndice', 'texto', 'fórmula'], categories: T, draw: ({ s }) => {
      s('M3.5 5.5l8 10.5'); s('M11.5 5.5l-8 10.5'); s('M15.5 15.5a1.85 1.85 0 0 1 3.7.3c0 1.5-3.7 2.5-3.7 4.7h3.8', 1.75);
    } },
    superscript: { tags: ['superíndice', 'exponente', 'texto'], categories: T, draw: ({ s }) => {
      s('M3.5 8l8 10.5'); s('M11.5 8l-8 10.5'); s('M15.5 4.5a1.85 1.85 0 0 1 3.7.3c0 1.5-3.7 2.5-3.7 4.7h3.8', 1.75);
    } },
    'heading-1': { tags: ['título 1', 'encabezado', 'h1'], categories: T, draw: ({ s }) => { s('M3.5 6v12'); s('M11.5 6v12'); s('M3.5 12h8'); s('M16 8.5l3-2.5v12'); } },
    'heading-2': { tags: ['título 2', 'encabezado', 'h2'], categories: T, draw: ({ s }) => {
      s('M3.5 6v12'); s('M11.5 6v12'); s('M3.5 12h8'); s('M15.5 8.5a2.6 2.6 0 0 1 5.2.5c0 3-5.2 4.5-5.2 9h5.5');
    } },
    'heading-3': { tags: ['título 3', 'encabezado', 'h3'], categories: T, draw: ({ s }) => {
      s('M3.5 6v12'); s('M11.5 6v12'); s('M3.5 12h8'); s('M15.5 6h5l-3 4.3c2 0 3.2 1.5 3.2 3.6a3.4 3.4 0 0 1-5.8 2.6');
    } },
    'text-size': { tags: ['tamaño de fuente', 'tipografía', 'font size'], categories: T, draw: ({ s }) => {
      s('M3 7V4.5h11V7'); s('M8.5 4.5v15'); s('M6.5 19.5h4'); s('M14.5 12.5V11H21v1.5'); s('M17.75 11v8.5'); s('M16.5 19.5H19');
    } },
    'case-sensitive': { tags: ['mayúsculas y minúsculas', 'Aa', 'fuente'], categories: T, draw: ({ s, circle }) => {
      s('M2.5 18.5l4.5-12 4.5 12'); s('M4.3 14.5h5.4'); s('M20.25 15.25a3.25 3.25 0 1 0-6.5 0 3.25 3.25 0 1 0 6.5 0M20.25 11.5v7');
    } },
    'text-color': { tags: ['color de texto', 'fuente', 'formato'], categories: T, draw: ({ s, box }) => { s('M6.5 15 12 3.5 17.5 15'); s('M8.5 11h7'); box(3.5, 18.5, 17, 3, 1); } },
    'remove-formatting': { tags: ['borrar formato', 'limpiar formato', 'clear'], categories: T, draw: ({ s }) => {
      s('M4 7V4.5h13V7'); s('M10.5 4.5v15'); s('M8.5 19.5h4'); s('M15.5 14.5l5 5'); s('M20.5 14.5l-5 5');
    } },
    'text-wrap': { tags: ['ajustar texto', 'salto de línea', 'wrap'], categories: T, draw: ({ s }) => {
      s('M3 5.5h18'); s('M3 12h14.5a3.25 3.25 0 0 1 0 6.5H13'); s('M15.5 16 13 18.5l2.5 2.5'); s('M3 18.5h6');
    } },
    'line-height': { tags: ['interlineado', 'altura de línea', 'espaciado'], categories: T, draw: ({ s }) => {
      s('M6 4v16'); s('M3 7l3-3 3 3'); s('M3 17l3 3 3-3'); s('M12.5 6h8.5'); s('M12.5 12h8.5'); s('M12.5 18h8.5');
    } },
    'letter-spacing': { tags: ['espaciado entre letras', 'tracking', 'kerning'], categories: T, draw: ({ s }) => {
      s('M7 14 12 3l5 11'); s('M8.8 10h6.4'); s('M3 19.5h18'); s('M5.5 17 3 19.5 5.5 22'); s('M18.5 17l2.5 2.5-2.5 2.5');
    } },
    blockquote: { tags: ['cita en bloque', 'cita', 'quote'], categories: T, draw: ({ s }) => { s('M3.5 5v14'); s('M8 6h13'); s('M8 12h13'); s('M8 18h8.5'); } },
    'list-tree': { tags: ['árbol', 'lista anidada', 'jerarquía'], categories: T, draw: ({ s }) => {
      s('M3 5h11'); s('M6 5v11.5A2.5 2.5 0 0 0 8.5 19H10'); s('M6 12h4'); s('M14 12h7'); s('M14 19h7');
    } },
    'list-plus': { tags: ['añadir a la lista', 'nuevo elemento'], categories: T, draw: ({ s }) => { s('M3 5.5h18'); s('M3 12h10'); s('M3 18.5h8'); s('M18 13.5v8'); s('M14 17.5h8'); } },
    'text-columns': { tags: ['columnas de texto', 'periódico', 'maquetación'], categories: ['text', 'layout'], draw: ({ s }) => {
      s('M3 5h7'); s('M3 10h7'); s('M3 15h7'); s('M3 20h5'); s('M14 5h7'); s('M14 10h7'); s('M14 15h7'); s('M14 20h4');
    } },

    // ================= MATEMÁTICAS =================
    'greater-than': { tags: ['mayor que', 'comparar'], categories: M, draw: ({ s }) => s('M6.5 5l11 7-11 7') },
    'less-than': { tags: ['menor que', 'comparar'], categories: M, draw: ({ s }) => s('M17.5 5l-11 7 11 7') },
    'greater-than-equal': { tags: ['mayor o igual', 'comparar'], categories: M, draw: ({ s }) => { s('M6.5 3.5l11 6-11 6'); s('M6.5 20.5h11'); } },
    'less-than-equal': { tags: ['menor o igual', 'comparar'], categories: M, draw: ({ s }) => { s('M17.5 3.5l-11 6 11 6'); s('M6.5 20.5h11'); } },
    'approximately-equal': { tags: ['aproximadamente', 'casi igual'], categories: M, draw: ({ s }) => {
      s('M4.5 9.5c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0'); s('M4.5 16c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0');
    } },
    integral: { tags: ['integral', 'cálculo'], categories: M, draw: ({ s }) => s('M17 4.5c-.5-1-1.4-1.5-2.4-1.5-1.6 0-2.6 1.2-2.6 3v12c0 1.8-1 3-2.6 3-1 0-1.9-.5-2.4-1.5') },
    angle: { tags: ['ángulo', 'geometría', 'grados'], categories: M, draw: ({ s }) => { s('M20.5 19.5H4L15.5 4.5'); s('M10.5 19.5a6.5 6.5 0 0 0-2.55-5.15'); } },
    parentheses: { tags: ['paréntesis', 'agrupar'], categories: M, draw: ({ s }) => { s('M8.5 3.5c-4.5 4.5-4.5 12.5 0 17'); s('M15.5 3.5c4.5 4.5 4.5 12.5 0 17'); } },
    'empty-set': { tags: ['conjunto vacío', 'nulo'], categories: M, draw: ({ s }) => { s('M18.5 12a6.5 6.5 0 1 0-13 0 6.5 6.5 0 1 0 13 0'); s('M17.5 3 6.5 21'); } },
    perpendicular: { tags: ['perpendicular', 'geometría'], categories: M, draw: ({ s }) => { s('M4 20h16'); s('M12 20V4'); } },
    parallel: { tags: ['paralelo', 'geometría'], categories: M, draw: ({ s }) => { s('M10 4 7.5 20'); s('M16.5 4 14 20'); } },
    union: { tags: ['unión', 'conjuntos'], categories: M, draw: ({ s }) => s('M6 4.5V12a6 6 0 0 0 12 0V4.5') },
    intersection: { tags: ['intersección', 'conjuntos'], categories: M, draw: ({ s }) => s('M6 19.5V12a6 6 0 0 1 12 0v7.5') },
    subset: { tags: ['subconjunto', 'conjuntos'], categories: M, draw: ({ s }) => s('M19 5.5h-7a6.5 6.5 0 0 0 0 13h7') },
    'element-of': { tags: ['pertenece', 'elemento', 'conjuntos'], categories: M, draw: ({ s }) => { s('M19 5.5h-7a6.5 6.5 0 0 0 0 13h7'); s('M5.5 12H19'); } },
    lambda: { tags: ['lambda', 'letra griega', 'función'], categories: M, draw: ({ s }) => { s('M5.5 20.5l6.25-10.5'); s('M5.5 3.5c2.2 0 3.5.9 4.5 3L17 20.5h1.5'); } },
    'for-all': { tags: ['para todo', 'lógica', 'cuantificador'], categories: M, draw: ({ s }) => { s('M5 4l7 16 7-16'); s('M8.1 11h7.8'); } },
    exists: { tags: ['existe', 'lógica', 'cuantificador'], categories: M, draw: ({ s }) => { s('M6 4h12v16H6'); s('M8 12h10'); } },
    'axis-xy': { tags: ['ejes', 'coordenadas', 'gráfica'], categories: M, draw: ({ s }) => { s('M5 3.5V19h15.5'); s('M2.5 6 5 3.5 7.5 6'); s('M18 16.5l2.5 2.5-2.5 2.5'); } },

    // ================= FORMAS =================
    shapes: { tags: ['formas', 'figuras', 'geometría'], categories: SH, draw: ({ s, circle, rect }) => {
      s('M12 2.5l4.5 7.5h-9z'); circle(6.75, 17, 4.25); rect(13, 12.75, 8.5, 8.5, 1.5);
    } },
    parallelogram: { tags: ['paralelogramo', 'forma'], categories: SH, draw: ({ s }) => s('M7.5 5h14L16.5 19h-14z') },
    trapezoid: { tags: ['trapecio', 'forma'], categories: SH, draw: ({ s }) => s('M7.5 5h9l5 14h-19z') },
    'right-triangle': { tags: ['triángulo rectángulo', 'forma', 'geometría'], categories: SH, draw: ({ s }) => { s('M4 3.5V20h16.5z'); s('M4 15h5v5'); } },
    semicircle: { tags: ['semicírculo', 'medio círculo', 'forma'], categories: SH, draw: ({ s }) => s('M2.5 16.75a9.5 9.5 0 0 1 19 0z') },
    'star-6': { tags: ['estrella de seis puntas', 'hexagrama', 'forma'], categories: SH, draw: ({ s }) => s(star(12, 12, 10, 5.77, 6)) },
    heptagon: { tags: ['heptágono', 'forma'], categories: SH, draw: ({ s }) => s(regular(12, 12.4, 9.6, 7)) },
    squircle: { tags: ['squircle', 'cuadrado redondeado', 'forma'], categories: SH, draw: ({ s }) => s('M12 3c7.2 0 9 1.8 9 9s-1.8 9-9 9-9-1.8-9-9 1.8-9 9-9z') },
    blob: { tags: ['mancha', 'forma orgánica', 'blob'], categories: SH, draw: ({ s }) => s('M14 3c4.2 0 7.5 2.5 7.5 6.5 0 2.5-1.5 3.5-1.5 5.5 0 3.5-3 6-7 6-5.5 0-10.5-2.5-10.5-7 0-3.5 3-4.5 4.5-7S10.5 3 14 3z') },
    'circle-half': { tags: ['contraste', 'medio', 'forma'], categories: SH, draw: ({ circle, fill }) => { circle(12, 12, 9); fill('M12 3a9 9 0 0 1 0 18z'); } },
    spiral: { tags: ['espiral', 'remolino', 'forma'], categories: SH, draw: ({ s }) => s('M9.5 13.25a2.5 2.5 0 0 1 5 0a5 5 0 0 1-10 0a7.5 7.5 0 0 1 15 0') },
    pyramid: { tags: ['pirámide', '3d', 'forma'], categories: SH, draw: ({ s }) => { s('M12 2.5 3 17.5l9 4 9-4z'); s('M12 2.5v19'); } },
    'shape-union': { tags: ['unir formas', 'booleana', 'union'], categories: SH, draw: ({ s }) => {
      s('M3 5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-3H5a2 2 0 0 1-2-2z');
    } },
    'shape-subtract': { tags: ['restar formas', 'booleana', 'subtract'], categories: SH, draw: ({ s, rect }) => {
      s('M3 5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v2.5H9.5a2 2 0 0 0-2 2V16H5a2 2 0 0 1-2-2z'); rect(10.5, 10.5, 10.5, 10.5, 2);
    } },
    'shape-intersect': { tags: ['intersecar formas', 'booleana', 'intersect'], categories: SH, draw: ({ s, box }) => {
      s('M8 16H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v3'); s('M16 8h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-3');
      box(8, 8, 8, 8, 1);
    } },
    'vector-polygon': { tags: ['polígono', 'vector', 'nodos'], categories: SH, draw: ({ s, box }) => {
      box(10.25, 2.25, 3.5, 3.5, 1); box(18.25, 8.25, 3.5, 3.5, 1); box(15.25, 17.75, 3.5, 3.5, 1); box(5.25, 17.75, 3.5, 3.5, 1); box(2.25, 8.25, 3.5, 3.5, 1); s('M12 4 20 10l-3 9.5H7L4 10 12 4');
    } },
    bezier: { tags: ['curva bézier', 'pluma', 'vector'], categories: SH, draw: ({ s, rect, dot }) => {
      s('M7 19.5C7 11 17 13 17 4.5'); rect(3, 17.5, 4, 4, 1); rect(17, 2.5, 4, 4, 1); s('M5 17.5V10'); dot(5, 10, 1.5); s('M19 6.5V14'); dot(19, 14, 1.5);
    } },
  },
};

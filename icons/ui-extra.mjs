import { poly, regular, pt, rays } from '../scripts/lib/geometry.mjs';

// arco SVG de a1 a a2 grados (0 = arriba, sentido horario)
const arc = (cx, cy, r, a1, a2) => {
  const p1 = pt(cx, cy, r, a1), p2 = pt(cx, cy, r, a2);
  return `M${p1.join(' ')}A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 1 ${p2.join(' ')}`;
};

const BELL = 'M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z';
const CLAPPER = 'M10 21h4';
const BOOKMARK = 'M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z';
const PENCIL = 'M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4z';
const STAR = 'M12 3.1l2.6 5.5 6 .7-4.5 4.1 1.2 5.9L12 16.3l-5.3 3 1.2-5.9-4.5-4.1 6-.7z';
const HEART = 'M12 20C7 17 3.5 13.5 3.5 9.2A4.5 4.5 0 0 1 12 6.5a4.5 4.5 0 0 1 8.5 2.7C20.5 13.5 17 17 12 20z';
const OCT = regular(12, 12, 9.6, 8, 22.5);
const SLASH = 'M3 3l18 18';
const COPY_BACK = 'M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1';
const DASHED_SQUARE = [
  'M3 7V5a2 2 0 0 1 2-2h2', 'M17 3h2a2 2 0 0 1 2 2v2', 'M21 17v2a2 2 0 0 1-2 2h-2', 'M7 21H5a2 2 0 0 1-2-2v-2',
  'M10.5 3h3', 'M21 10.5v3', 'M10.5 21h3', 'M3 10.5v3',
];
// ventana pequeña: campana con hueco arriba a la derecha para un distintivo
const bellCut = (cutDisc) => cutDisc(19, 4.5, 4.3);

export default {
  category: 'interface',
  icons: {
    // ---------- notificaciones ----------
    'bell-ring': { tags: ['campana sonando', 'notificación', 'ring'], draw: ({ s }) => {
      s(BELL); s(CLAPPER); s('M2.5 9.5A9.5 9.5 0 0 1 4.8 4'); s('M21.5 9.5A9.5 9.5 0 0 0 19.2 4');
    } },
    'bell-dot': { tags: ['notificación nueva', 'aviso', 'unread'], draw: ({ s, disc, cutDisc }) => {
      s(BELL); s(CLAPPER); bellCut(cutDisc); disc(19, 4.5, 2.75);
    } },
    'bell-plus': { tags: ['añadir alerta', 'notificación', 'add alert'], draw: ({ s, cutDisc }) => {
      s(BELL); s(CLAPPER); bellCut(cutDisc); s('M19 2v5'); s('M16.5 4.5h5');
    } },
    'bell-minus': { tags: ['quitar alerta', 'notificación', 'remove alert'], draw: ({ s, cutDisc }) => {
      s(BELL); s(CLAPPER); bellCut(cutDisc); s('M16.5 4.5h5');
    } },
    'bell-check': { tags: ['alerta activada', 'notificación', 'subscribed'], draw: ({ s, cutDisc }) => {
      s(BELL); s(CLAPPER); bellCut(cutDisc); s('M16.5 4.6l1.8 1.8 3-3.4');
    } },
    'bell-snooze': { tags: ['posponer', 'notificación', 'snooze'], draw: ({ s }) => {
      s(BELL); s(CLAPPER); s('M9.75 9.5h4.5l-4.5 4.5h4.5');
    } },
    'app-badge': { tags: ['insignia', 'aviso', 'notification badge'], draw: ({ s, circle }) => {
      s('M12 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6'); circle(18.5, 5.5, 3);
    } },
    toast: { tags: ['aviso emergente', 'snackbar', 'toast'], draw: ({ s, box, cutS }) => {
      s('M4 11V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6'); box(2, 13, 20, 8, 2.5); cutS('M6 17h8'); cutS('M17.5 17h.5');
    } },
    dialog: { tags: ['diálogo', 'modal', 'popup'], draw: ({ rect, s, box }) => {
      rect(2.5, 3.5, 19, 17, 2); s('M6.5 8h11'); s('M6.5 11.5h7'); box(12, 14.5, 6, 3, 1.5);
    } },

    // ---------- ventanas ----------
    'square-x': { tags: ['cerrar ventana', 'close', 'cancelar'], draw: ({ rect, s }) => { rect(3, 3, 18, 18, 2); s('M9 9l6 6'); s('M15 9l-6 6'); } },
    'window-minimize': { tags: ['minimizar', 'ventana', 'minimize'], draw: ({ rect, s }) => { rect(3, 3, 18, 18, 2); s('M8 15.5h8'); } },
    'window-maximize': { tags: ['maximizar', 'ventana', 'maximize'], draw: ({ rect }) => { rect(3, 3, 18, 18, 2); rect(8, 8, 8, 8, 1); } },
    'window-restore': { tags: ['restaurar', 'ventana', 'restore'], draw: ({ rect, s }) => {
      rect(3, 3, 18, 18, 2); rect(7, 10, 7, 7, 1); s('M10 10V8a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-2');
    } },
    focus: { tags: ['enfocar', 'centrar', 'focus'], draw: ({ s, circle }) => {
      s('M3 8V4a1 1 0 0 1 1-1h4'); s('M16 3h4a1 1 0 0 1 1 1v4'); s('M21 16v4a1 1 0 0 1-1 1h-4'); s('M8 21H4a1 1 0 0 1-1-1v-4');
      circle(12, 12, 3.5);
    } },
    'aspect-ratio': { tags: ['proporción', 'relación de aspecto', 'ratio'], draw: ({ rect, s }) => {
      rect(2, 5, 20, 14, 2); s('M6 12.5V9h3.5'); s('M18 11.5V15h-3.5');
    } },

    // ---------- formularios ----------
    'text-input': { tags: ['campo de texto', 'entrada', 'input'], draw: ({ rect, s }) => { rect(2, 7, 20, 10, 2); s('M6.5 9.5v5'); } },
    'search-field': { tags: ['barra de búsqueda', 'buscador', 'search bar'], draw: ({ rect, circle, s }) => {
      rect(2, 6.5, 20, 11, 5.5); circle(8, 11.5, 2.25); s('M9.8 13.3l1.7 1.7');
    } },
    textarea: { tags: ['área de texto', 'campo', 'textarea'], draw: ({ rect, s }) => {
      rect(3, 3, 18, 18, 2); s('M7 8h10'); s('M7 12h7'); s('M17.5 15.5l-2 2');
    } },
    dropdown: { tags: ['desplegable', 'selector', 'select'], draw: ({ rect, s }) => {
      rect(2, 7, 20, 10, 2); s('M6 12h6'); s('M15.5 11l2 2 2-2');
    } },
    slider: { tags: ['deslizador', 'rango', 'range'], draw: ({ s, disc }) => { s('M3 12h4'); s('M15 12h6'); disc(10.5, 12, 3.5); } },
    stepper: { tags: ['contador', 'cantidad', 'stepper'], draw: ({ rect, s }) => {
      rect(2, 7, 20, 10, 5); s('M12 7v10'); s('M5.5 12h3'); s('M15.5 12h3'); s('M17 10.5v3');
    } },
    'segmented-control': { tags: ['control segmentado', 'pestañas', 'segmented'], draw: ({ rect, box }) => {
      rect(2, 7, 20, 10, 5); box(4.5, 9.5, 8, 5, 2.5);
    } },
    form: { tags: ['formulario', 'campos', 'form'], draw: ({ rect, box }) => {
      rect(3, 3, 18, 5, 1.5); rect(3, 10, 18, 5, 1.5); box(3, 17.5, 9, 4, 1.5);
    } },
    chip: { tags: ['etiqueta filtro', 'píldora', 'chip'], draw: ({ rect, s }) => {
      rect(2, 7, 20, 10, 5); s('M6.5 12h5'); s('M15 10.5l3 3'); s('M18 10.5l-3 3');
    } },
    asterisk: { tags: ['obligatorio', 'asterisco', 'required'], draw: ({ s }) => {
      s('M12 5v14'); s('M5.9 8.5l12.2 7'); s('M5.9 15.5l12.2-7');
    } },

    // ---------- selección ----------
    'circle-dot': { tags: ['botón de opción', 'radio', 'seleccionado'], draw: ({ circle, disc }) => { circle(12, 12, 9); disc(12, 12, 4); } },
    'circle-dashed': { tags: ['círculo discontinuo', 'pendiente', 'dashed'], draw: ({ s }) => {
      for (let i = 0; i < 8; i++) s(arc(12, 12, 9, i * 45 + 9, i * 45 + 36));
    } },
    'square-dashed': { tags: ['selección', 'marco', 'marquee'], draw: ({ s }) => { DASHED_SQUARE.forEach((d) => s(d)); } },
    'select-all': { tags: ['seleccionar todo', 'selección', 'select all'], draw: ({ s }) => {
      DASHED_SQUARE.forEach((d) => s(d)); s('M8 12l3 3 5-5.5');
    } },
    'square-plus': { tags: ['añadir', 'sumar', 'add'], draw: ({ rect, s }) => { rect(3, 3, 18, 18, 2); s('M12 8v8'); s('M8 12h8'); } },
    'square-minus': { tags: ['quitar', 'indeterminado', 'remove'], draw: ({ rect, s }) => { rect(3, 3, 18, 18, 2); s('M8 12h8'); } },
    lasso: { tags: ['lazo', 'selección libre', 'lasso'], draw: ({ s, circle }) => {
      s('M7 12.9C4.6 12 3 10.3 3 8.4 3 5.4 7 3 12 3s9 2.4 9 5.4-4 5.4-9 5.4c-.6 0-1.2 0-1.8-.1');
      circle(8.3, 14.6, 1.75); s('M8 16.4c-.4 2 .6 3.6 3.5 4.6');
    } },
    'mouse-pointer': { tags: ['cursor', 'puntero', 'pointer'], draw: ({ s }) => s('M5 3.5l14 6.5-6 2-2.5 6z') },
    'pointer-click': { tags: ['clic', 'pulsar', 'click'], draw: ({ s }) => {
      s('M10.5 10.5 21 14.8l-4.5 1.6-1.9 4.6z'); s('M6 2.5V5'); s('M2.5 6H5'); s('M3.3 3.3l1.7 1.7'); s('M10.5 3.5 9 5'); s('M3.5 10.5 5 9');
    } },
    crosshair: { tags: ['mira', 'apuntar', 'crosshair'], draw: ({ circle, s }) => {
      circle(12, 12, 8); s('M12 2v5'); s('M12 17v5'); s('M2 12h5'); s('M17 12h5');
    } },
    'vector-square': { tags: ['transformar', 'tiradores', 'vector'], draw: ({ s, rect }) => {
      rect(2.5, 2.5, 5, 5, 1); rect(16.5, 2.5, 5, 5, 1); rect(2.5, 16.5, 5, 5, 1); rect(16.5, 16.5, 5, 5, 1);
      s('M7.5 5h9'); s('M7.5 19h9'); s('M5 7.5v9'); s('M19 7.5v9');
    } },

    // ---------- tiradores / menús ----------
    'grip-vertical': { tags: ['arrastrar', 'asa', 'drag handle'], draw: ({ dot }) => {
      for (const y of [5, 12, 19]) { dot(9, y, 1.6); dot(15, y, 1.6); }
    } },
    'grip-horizontal': { tags: ['arrastrar', 'asa', 'drag handle'], draw: ({ dot }) => {
      for (const x of [5, 12, 19]) { dot(x, 9, 1.6); dot(x, 15, 1.6); }
    } },
    'dots-grid': { tags: ['aplicaciones', 'lanzador', 'apps'], draw: ({ dot }) => {
      for (const x of [5, 12, 19]) for (const y of [5, 12, 19]) dot(x, y, 1.6);
    } },
    'ellipsis-circle': { tags: ['más opciones', 'menú', 'more'], draw: ({ circle, dot }) => {
      circle(12, 12, 9); dot(8, 12); dot(12, 12); dot(16, 12);
    } },
    'menu-fold': { tags: ['contraer menú', 'plegar', 'collapse'], draw: ({ s }) => {
      s('M11 6h10'); s('M11 12h10'); s('M11 18h10'); s('M6.5 9l-3 3 3 3');
    } },
    'menu-unfold': { tags: ['expandir menú', 'desplegar', 'expand'], draw: ({ s }) => {
      s('M11 6h10'); s('M11 12h10'); s('M11 18h10'); s('M3.5 9l3 3-3 3');
    } },

    // ---------- estados ----------
    'octagon-alert': { tags: ['error', 'alto', 'stop alert'], draw: ({ s, dot }) => { s(OCT); s('M12 7.5v5'); dot(12, 16.25); } },
    'octagon-x': { tags: ['error', 'prohibido', 'stop'], draw: ({ s }) => { s(OCT); s('M9 9l6 6'); s('M15 9l-6 6'); } },
    ban: { tags: ['prohibido', 'bloquear', 'block'], draw: ({ circle, s }) => { circle(12, 12, 9); s('M5.6 5.6l12.8 12.8'); } },
    'loader-circle': { tags: ['cargando', 'spinner', 'loading'], draw: ({ s }) => s(arc(12, 12, 9, 0, 270)) },
    'progress-bar': { tags: ['progreso', 'barra', 'progress'], draw: ({ rect, s }) => { rect(2, 8.5, 20, 7, 3.5); s('M6 12h7'); } },
    pagination: { tags: ['paginación', 'páginas', 'pagination'], draw: ({ dot, box }) => {
      dot(4.5, 12, 1.75); box(9, 10, 6, 4, 2); dot(19.5, 12, 1.75);
    } },
    carousel: { tags: ['carrusel', 'diapositivas', 'carousel'], draw: ({ rect, s }) => {
      rect(6.5, 4, 11, 16, 2); s('M2.5 7v10'); s('M21.5 7v10');
    } },
    'star-off': { tags: ['quitar favorito', 'estrella', 'unfavorite'], draw: ({ s, cutS }) => { s(STAR); cutS(SLASH, 5); s(SLASH); } },
    'heart-off': { tags: ['ya no me gusta', 'corazón', 'unlike'], draw: ({ s, cutS }) => { s(HEART); cutS(SLASH, 5); s(SLASH); } },

    // ---------- búsqueda, filtro y orden ----------
    'search-x': { tags: ['borrar búsqueda', 'buscar', 'clear search'], draw: ({ circle, s }) => {
      circle(10.5, 10.5, 6.5); s('M15.5 15.5 21 21'); s('M8.5 8.5l4 4'); s('M12.5 8.5l-4 4');
    } },
    'text-search': { tags: ['buscar texto', 'buscar en', 'find'], draw: ({ s, circle }) => {
      s('M3 5h18'); s('M3 11h6'); s('M3 17h5'); circle(15.5, 14, 4); s('M18.5 17l3 3');
    } },
    replace: { tags: ['reemplazar', 'sustituir', 'replace'], draw: ({ rect, s }) => {
      rect(3, 3, 7, 7, 1.5); rect(14, 14, 7, 7, 1.5);
      s('M14 5.5h2.5A2.5 2.5 0 0 1 19 8v2.5'); s('M16.5 8.5 19 11l2.5-2.5');
      s('M10 18.5H7.5A2.5 2.5 0 0 1 5 16v-2.5'); s('M2.5 15.5 5 13l2.5 2.5');
    } },
    'filter-x': { tags: ['quitar filtro', 'limpiar', 'clear filter'], draw: ({ s }) => {
      s('M2.5 4h14l-5.5 7v6.5l-3.5 2V11z'); s('M15.5 14.5l5 5'); s('M20.5 14.5l-5 5');
    } },
    'list-filter': { tags: ['filtrar lista', 'filtro', 'filter'], draw: ({ s }) => { s('M3 6h18'); s('M6.5 12h11'); s('M10 18h4'); } },
    'sort-ascending': { tags: ['orden ascendente', 'ordenar', 'sort'], draw: ({ s }) => {
      s('M6 4v16'); s('M3 17l3 3 3-3'); s('M13 6h3'); s('M13 12h5.5'); s('M13 18h8');
    } },
    'sort-descending': { tags: ['orden descendente', 'ordenar', 'sort'], draw: ({ s }) => {
      s('M6 4v16'); s('M3 17l3 3 3-3'); s('M13 6h8'); s('M13 12h5.5'); s('M13 18h3');
    } },
    'sliders-vertical': { tags: ['ajustes', 'controles', 'mixer'], draw: ({ s, circle }) => {
      s('M6 3v9'); s('M6 18v3'); circle(6, 15, 2.5);
      s('M12 3v3'); s('M12 12v9'); circle(12, 9, 2.5);
      s('M18 3v11'); s('M18 20v1'); circle(18, 17, 2.5);
    } },

    // ---------- vistas ----------
    'list-details': { tags: ['vista detalle', 'lista', 'details view'], draw: ({ rect, s }) => {
      rect(3, 4, 6.5, 6.5, 1.5); s('M13 5.5h8'); s('M13 9h5');
      rect(3, 13.5, 6.5, 6.5, 1.5); s('M13 15h8'); s('M13 18.5h5');
    } },
    'view-gallery': { tags: ['vista galería', 'miniaturas', 'gallery'], draw: ({ rect, box }) => {
      rect(3, 3, 18, 12, 2); box(3, 17.5, 5, 4, 1); box(9.5, 17.5, 5, 4, 1); box(16, 17.5, 5, 4, 1);
    } },

    // ---------- enlaces / fijar / marcadores ----------
    unlink: { tags: ['desvincular', 'romper enlace', 'unlink'], draw: ({ s }) => {
      s('M10.5 7 13 4.5a3.9 3.9 0 0 1 5.5 0l1 1a3.9 3.9 0 0 1 0 5.5L17 13.5');
      s('M13.5 17 11 19.5a3.9 3.9 0 0 1-5.5 0l-1-1a3.9 3.9 0 0 1 0-5.5L7 10.5');
      s('M3 7.5h2.5'); s('M7.5 3v2.5'); s('M21 16.5h-2.5'); s('M16.5 21v-2.5');
    } },
    pin: { tags: ['fijar', 'chincheta', 'pin'], draw: ({ s }) => {
      s('M8.5 3h7'); s('M10 3.5V9l-3.5 4.5v1h11v-1L14 9V3.5'); s('M12 14.5V21');
    } },
    'pin-off': { tags: ['desfijar', 'chincheta', 'unpin'], draw: ({ s, cutS }) => {
      s('M8.5 3h7'); s('M10 3.5V9l-3.5 4.5v1h11v-1L14 9V3.5'); s('M12 14.5V21'); cutS(SLASH, 5); s(SLASH);
    } },
    'bookmark-plus': { tags: ['añadir marcador', 'guardar', 'add bookmark'], draw: ({ s }) => { s(BOOKMARK); s('M12 6.5v6'); s('M9 9.5h6'); } },
    'bookmark-minus': { tags: ['quitar marcador', 'remove bookmark'], draw: ({ s }) => { s(BOOKMARK); s('M9 9.5h6'); } },
    'bookmark-check': { tags: ['guardado', 'marcador', 'saved'], draw: ({ s }) => { s(BOOKMARK); s('M9 9.5l2 2 4-4.5'); } },

    // ---------- portapapeles / edición ----------
    'copy-plus': { tags: ['duplicar', 'copiar', 'duplicate'], categories: ['editing'], draw: ({ rect, s }) => {
      rect(9, 9, 12, 12, 2); s(COPY_BACK); s('M15 12v6'); s('M12 15h6');
    } },
    'copy-check': { tags: ['copiado', 'copiar', 'copied'], categories: ['editing'], draw: ({ rect, s }) => {
      rect(9, 9, 12, 12, 2); s(COPY_BACK); s('M12 15.2l2 2 4-4.4');
    } },
    paste: { tags: ['pegar', 'portapapeles', 'paste'], categories: ['editing'], draw: ({ s, rect }) => {
      s('M8 4H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h3'); s('M16 4h1a2 2 0 0 1 2 2v2.5');
      rect(8.5, 2.5, 7, 3.5, 1); rect(12.5, 11.5, 9, 10, 1.5);
    } },
    'trash-restore': { tags: ['restaurar', 'recuperar', 'restore'], categories: ['editing'], draw: ({ s }) => {
      s('M4 6h16'); s('M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2');
      s('M6 6l1 14a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-14'); s('M12 17.5v-6.5'); s('M9.5 13.5 12 11l2.5 2.5');
    } },
    'pencil-off': { tags: ['no editable', 'solo lectura', 'read only'], categories: ['editing'], draw: ({ s, cutS }) => {
      s(PENCIL); s('M14.5 5.5l3 3'); cutS(SLASH, 5); s(SLASH);
    } },
    'square-pen': { tags: ['editar', 'escribir', 'compose'], categories: ['editing'], draw: ({ s }) => {
      s('M11 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-6'); s('M18.2 2.8a2.1 2.1 0 0 1 3 3L12.5 14.5 9 15.5l1-3.5z');
    } },
    highlighter: { tags: ['resaltador', 'marcador', 'highlight'], categories: ['editing'], draw: ({ s }) => {
      s('M15.5 3.5l5 5-8 8-5-5z'); s('M7.5 11.5 5.5 16.5l2 2 5-2'); s('M5.5 16.5 3 19h4'); s('M14 21h7');
    } },
    'pen-tool': { tags: ['pluma', 'vector', 'pen tool'], categories: ['editing'], draw: ({ s, circle }) => {
      s('M12 2.5 6 11.5l2.5 6.5h7l2.5-6.5z'); s('M12 2.5v6.5'); circle(12, 11, 2); s('M8 21.5h8');
    } },
    'color-picker': { tags: ['cuentagotas', 'selector de color', 'eyedropper'], categories: ['editing'], draw: ({ s }) => {
      s('M12.5 6.5l5 5'); s('M15 9 6.5 17.5l-.5 2.5-2 1.5'); s('M6 20l2.5-.5L17 11');
      s('M14.5 4.5 16 3a2.8 2.8 0 0 1 4 4l-1.5 1.5');
    } },
    'paint-bucket': { tags: ['bote de pintura', 'rellenar', 'fill'], categories: ['editing'], draw: ({ s }) => {
      s('M11 3.5 19.5 12l-7 7a1.5 1.5 0 0 1-2.1 0L3.8 12.4a1.5 1.5 0 0 1 0-2.1z'); s('M3.5 11.5h16'); s('M9 5.5 6.5 3');
      s('M21 15.5s1.5 2.2 1.5 3.2a1.5 1.5 0 0 1-3 0c0-1 1.5-3.2 1.5-3.2z');
    } },
    wand: { tags: ['varita mágica', 'magia', 'magic'], categories: ['editing'], draw: ({ s }) => {
      s('M3.5 20.5l10-10'); s('M17 3v2.5'); s('M17 8.5V11'); s('M12.5 7H15'); s('M19 7h2.5');
    } },
    contrast: { tags: ['contraste', 'tema', 'contrast'], categories: ['editing'], draw: ({ circle, fill }) => {
      circle(12, 12, 9); fill('M12 3a9 9 0 0 1 0 18z');
    } },
    brightness: { tags: ['brillo', 'pantalla', 'brightness'], categories: ['editing'], draw: ({ circle, fill, s }) => {
      circle(12, 12, 4.5); fill('M12 7.5a4.5 4.5 0 0 1 0 9z'); rays(12, 12, 8, 9.5, 8).forEach((d) => s(d));
    } },
    crop: { tags: ['recortar', 'cortar', 'crop'], categories: ['editing'], draw: ({ s }) => {
      s('M6 2.5V16a2 2 0 0 0 2 2h13.5'); s('M2.5 6H16a2 2 0 0 1 2 2v13.5');
    } },
    'resize-handle': { tags: ['redimensionar', 'esquina', 'resize'], categories: ['editing'], draw: ({ s }) => { s('M20 8 8 20'); s('M20 14.5 14.5 20'); } },
    resize: { tags: ['escalar', 'redimensionar', 'scale'], categories: ['editing'], draw: ({ s, rect }) => {
      rect(3, 11, 10, 10, 2); s('M3 7V5a2 2 0 0 1 2-2h2'); s('M11 3h2'); s('M21 11v2'); s('M17 21h2a2 2 0 0 0 2-2v-2'); s('M10 14l9-9'); s('M14 5h5v5');
    } },
    'rounded-corner': { tags: ['radio de borde', 'esquina redondeada', 'radius'], categories: ['editing'], draw: ({ s }) => {
      s('M4 21v-8a9 9 0 0 1 9-9h8'); s('M4 4h.01'); s('M21 21h.01');
    } },
    'line-weight': { tags: ['grosor de línea', 'trazo', 'stroke width'], categories: ['editing'], draw: ({ s, box }) => {
      s('M3 5h18'); box(2, 10, 20, 3.5, 1.75); box(2, 17, 20, 5, 2.5);
    } },
    group: { tags: ['agrupar', 'grupo', 'group'], categories: ['editing'], draw: ({ s, rect }) => {
      DASHED_SQUARE.forEach((d) => s(d)); rect(7, 7, 6, 6, 1); rect(11, 11, 6, 6, 1);
    } },
    ungroup: { tags: ['desagrupar', 'separar', 'ungroup'], categories: ['editing'], draw: ({ rect }) => {
      rect(3, 3, 9, 9, 2); rect(12, 12, 9, 9, 2);
    } },
    'bring-to-front': { tags: ['traer al frente', 'orden', 'front'], categories: ['editing'], draw: ({ rect, box, cutBox }) => {
      rect(3, 3, 11, 11, 2); cutBox(8, 8, 15, 15, 3.5); box(10, 10, 11, 11, 2.5);
    } },
    'send-to-back': { tags: ['enviar al fondo', 'orden', 'back'], categories: ['editing'], draw: ({ rect, box, cutBox }) => {
      box(3, 3, 11, 11, 2.5); cutBox(8, 8, 15, 15, 3.5); rect(10, 10, 11, 11, 2);
    } },

    // ---------- teclas ----------
    shift: { tags: ['mayúsculas', 'tecla', 'shift'], categories: ['editing'], draw: ({ s }) => s('M12 3 3 12h5v8h8v-8h5z') },
    'caps-lock': { tags: ['bloq mayús', 'tecla', 'caps lock'], categories: ['editing'], draw: ({ s }) => {
      s('M12 3 4 11h4.5v4.5h7V11H20z'); s('M8.5 20.5h7');
    } },
    option: { tags: ['tecla opción', 'alt', 'option'], categories: ['editing'], draw: ({ s }) => { s('M3 6h5l8 12h5'); s('M14 6h7'); } },
    backspace: { tags: ['borrar', 'retroceso', 'backspace'], categories: ['editing'], draw: ({ s }) => {
      s('M9 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H9l-7-8z'); s('M12.5 9.5l5 5'); s('M17.5 9.5l-5 5');
    } },
    'delete-right': { tags: ['suprimir', 'borrar adelante', 'delete'], categories: ['editing'], draw: ({ s }) => {
      s('M15 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h11l7-8z'); s('M6.5 9.5l5 5'); s('M11.5 9.5l-5 5');
    } },
    'tab-key': { tags: ['tabulador', 'tecla', 'tab'], categories: ['editing'], draw: ({ s }) => { s('M3 12h14'); s('M13 8l4 4-4 4'); s('M21 6v12'); } },
    'space-bar': { tags: ['espacio', 'tecla', 'space'], categories: ['editing'], draw: ({ s }) => s('M3 10v4a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-4') },
  },
};

import { poly } from '../scripts/lib/geometry.mjs';

export default {
  category: 'arrows',
  icons: {
    'arrow-up': { tags: ['flecha', 'arriba'], draw: ({ s }) => { s('M12 20V4'); s('M5 11l7-7 7 7'); } },
    'arrow-down': { tags: ['flecha', 'abajo'], draw: ({ s }) => { s('M12 4v16'); s('M5 13l7 7 7-7'); } },
    'arrow-left': { tags: ['flecha', 'izquierda', 'atrás', 'back'], draw: ({ s }) => { s('M20 12H4'); s('M11 5l-7 7 7 7'); } },
    'arrow-right': { tags: ['flecha', 'derecha', 'siguiente', 'next'], draw: ({ s }) => { s('M4 12h16'); s('M13 5l7 7-7 7'); } },
    'arrow-up-right': { tags: ['flecha', 'diagonal'], draw: ({ s }) => { s('M6 18 18 6'); s('M8 6h10v10'); } },
    'arrow-up-left': { tags: ['flecha', 'diagonal'], draw: ({ s }) => { s('M18 18 6 6'); s('M16 6H6v10'); } },
    'arrow-down-right': { tags: ['flecha', 'diagonal'], draw: ({ s }) => { s('M6 6l12 12'); s('M18 8v10H8'); } },
    'arrow-down-left': { tags: ['flecha', 'diagonal'], draw: ({ s }) => { s('M18 6 6 18'); s('M6 8v10h10'); } },
    'chevron-up': { tags: ['flecha', 'arriba'], draw: ({ s }) => s('M6 15l6-6 6 6') },
    'chevron-down': { tags: ['flecha', 'abajo', 'desplegar'], draw: ({ s }) => s('M6 9l6 6 6-6') },
    'chevron-left': { tags: ['flecha', 'izquierda', 'atrás'], draw: ({ s }) => s('M15 6l-6 6 6 6') },
    'chevron-right': { tags: ['flecha', 'derecha', 'siguiente'], draw: ({ s }) => s('M9 6l6 6-6 6') },
    'chevrons-up': { tags: ['doble', 'arriba'], draw: ({ s }) => { s('M7 11.5l5-5 5 5'); s('M7 17.5l5-5 5 5'); } },
    'chevrons-down': { tags: ['doble', 'abajo'], draw: ({ s }) => { s('M7 6.5l5 5 5-5'); s('M7 12.5l5 5 5-5'); } },
    'chevrons-left': { tags: ['doble', 'izquierda', 'primero'], draw: ({ s }) => { s('M11.5 7l-5 5 5 5'); s('M17.5 7l-5 5 5 5'); } },
    'chevrons-right': { tags: ['doble', 'derecha', 'último'], draw: ({ s }) => { s('M6.5 7l5 5-5 5'); s('M12.5 7l5 5-5 5'); } },
    'caret-up': { tags: ['triángulo', 'arriba'], draw: ({ solid }) => solid(poly([[12, 8], [18, 15], [6, 15]])) },
    'caret-down': { tags: ['triángulo', 'abajo'], draw: ({ solid }) => solid(poly([[6, 9], [18, 9], [12, 16]])) },
    'caret-left': { tags: ['triángulo', 'izquierda'], draw: ({ solid }) => solid(poly([[15, 6], [15, 18], [8, 12]])) },
    'caret-right': { tags: ['triángulo', 'derecha'], draw: ({ solid }) => solid(poly([[9, 6], [16, 12], [9, 18]])) },
    'arrow-up-circle': { tags: ['flecha', 'subir'], draw: ({ circle, s }) => { circle(12, 12, 9); s('M12 16.5v-9'); s('M8 11.5l4-4 4 4'); } },
    'arrow-down-circle': { tags: ['flecha', 'bajar'], draw: ({ circle, s }) => { circle(12, 12, 9); s('M12 7.5v9'); s('M8 12.5l4 4 4-4'); } },
    'arrow-left-circle': { tags: ['flecha', 'atrás'], draw: ({ circle, s }) => { circle(12, 12, 9); s('M16.5 12h-9'); s('M11.5 8l-4 4 4 4'); } },
    'arrow-right-circle': { tags: ['flecha', 'siguiente'], draw: ({ circle, s }) => { circle(12, 12, 9); s('M7.5 12h9'); s('M12.5 8l4 4-4 4'); } },
    undo: { tags: ['deshacer', 'volver'], draw: ({ s }) => { s('M9 14 4 9l5-5'); s('M4 9h10.5a5.5 5.5 0 0 1 0 11H11'); } },
    redo: { tags: ['rehacer'], draw: ({ s }) => { s('M15 14l5-5-5-5'); s('M20 9H9.5a5.5 5.5 0 0 0 0 11H13'); } },
    'rotate-cw': { tags: ['girar', 'recargar', 'reload'], draw: ({ s }) => { s('M20 12a8 8 0 1 1-2.4-5.7L20 8.5'); s('M20 3.5v5h-5'); } },
    'rotate-ccw': { tags: ['girar', 'recargar'], draw: ({ s }) => { s('M4 12a8 8 0 1 0 2.4-5.7L4 8.5'); s('M4 3.5v5h5'); } },
    refresh: { tags: ['actualizar', 'sincronizar', 'sync'], draw: ({ s }) => {
      s('M19.5 10A8 8 0 0 0 5 8'); s('M4.5 3.5V8H9');
      s('M4.5 14A8 8 0 0 0 19 16'); s('M19.5 20.5V16H15');
    } },
    repeat: { tags: ['repetir', 'bucle', 'loop'], draw: ({ s }) => {
      s('M17 2.5 20.5 6 17 9.5'); s('M3.5 11.5V10a4 4 0 0 1 4-4h13');
      s('M7 21.5 3.5 18 7 14.5'); s('M20.5 12.5V14a4 4 0 0 1-4 4h-13');
    } },
    shuffle: { tags: ['aleatorio', 'mezclar', 'random'], draw: ({ s }) => {
      s('M16.5 3H21v4.5'); s('M4 20 21 3'); s('M21 16.5V21h-4.5'); s('M15 15l6 6'); s('M4 4l5 5');
    } },
    'arrows-left-right': { tags: ['intercambiar', 'swap'], draw: ({ s }) => { s('M7.5 4 4 7.5 7.5 11'); s('M4 7.5h16'); s('M16.5 13l3.5 3.5-3.5 3.5'); s('M20 16.5H4'); } },
    'arrows-up-down': { tags: ['ordenar', 'sort'], draw: ({ s }) => { s('M4 7.5 7.5 4 11 7.5'); s('M7.5 4v16'); s('M13 16.5l3.5 3.5 3.5-3.5'); s('M16.5 20V4'); } },
    move: { tags: ['mover', 'arrastrar', 'drag'], draw: ({ s }) => {
      s('M12 2.5v19'); s('M2.5 12h19'); s('M9 5.5l3-3 3 3'); s('M9 18.5l3 3 3-3'); s('M5.5 9l-3 3 3 3'); s('M18.5 9l3 3-3 3');
    } },
    maximize: { tags: ['pantalla completa', 'expandir', 'fullscreen'], draw: ({ s }) => {
      s('M3 8.5V4a1 1 0 0 1 1-1h4.5'); s('M15.5 3H20a1 1 0 0 1 1 1v4.5'); s('M21 15.5V20a1 1 0 0 1-1 1h-4.5'); s('M8.5 21H4a1 1 0 0 1-1-1v-4.5');
    } },
    minimize: { tags: ['salir pantalla completa', 'contraer'], draw: ({ s }) => {
      s('M8.5 3v4.5a1 1 0 0 1-1 1H3'); s('M21 8.5h-4.5a1 1 0 0 1-1-1V3'); s('M15.5 21v-4.5a1 1 0 0 1 1-1H21'); s('M3 15.5h4.5a1 1 0 0 1 1 1V21');
    } },
    expand: { tags: ['ampliar', 'abrir'], draw: ({ s }) => { s('M14.5 3H21v6.5'); s('M21 3l-7 7'); s('M9.5 21H3v-6.5'); s('M3 21l7-7'); } },
    'trending-up': { tags: ['subida', 'crecimiento', 'gráfico'], draw: ({ s }) => { s('M2.5 17.5l6.5-6.5 4 4 8.5-8.5'); s('M15.5 6.5h6v6'); } },
    'trending-down': { tags: ['bajada', 'caída', 'gráfico'], draw: ({ s }) => { s('M2.5 6.5 9 13l4-4 8.5 8.5'); s('M15.5 17.5h6v-6'); } },
    'corner-down-left': { tags: ['enter', 'intro', 'retorno'], draw: ({ s }) => { s('M9 10l-5 5 5 5'); s('M20 4v7a4 4 0 0 1-4 4H4'); } },
    'corner-up-right': { tags: ['reenviar', 'forward'], draw: ({ s }) => { s('M15 14l5-5-5-5'); s('M4 20v-7a4 4 0 0 1 4-4h12'); } },
  },
};

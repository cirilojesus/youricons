const FRAME = ({ rect }) => rect(3, 3, 18, 18, 2);

export default {
  category: 'layout',
  icons: {
    layout: { tags: ['diseño', 'plantilla', 'maquetación'], draw: (c) => { FRAME(c); c.s('M3 9h18'); c.s('M9 9v12'); } },
    'layout-dashboard': { tags: ['panel', 'dashboard', 'tablero'], draw: ({ rect }) => { rect(3, 3, 7, 9, 1.5); rect(14, 3, 7, 5, 1.5); rect(14, 12, 7, 9, 1.5); rect(3, 16, 7, 5, 1.5); } },
    sidebar: { tags: ['barra lateral', 'menú lateral'], draw: (c) => { FRAME(c); c.s('M9 3v18'); } },
    'sidebar-right': { tags: ['barra lateral', 'derecha'], draw: (c) => { FRAME(c); c.s('M15 3v18'); } },
    columns: { tags: ['columnas', 'dividir'], draw: (c) => { FRAME(c); c.s('M12 3v18'); } },
    rows: { tags: ['filas', 'dividir'], draw: (c) => { FRAME(c); c.s('M3 12h18'); } },
    'panel-top': { tags: ['cabecera', 'header'], draw: (c) => { FRAME(c); c.s('M3 9h18'); } },
    'panel-bottom': { tags: ['pie', 'footer'], draw: (c) => { FRAME(c); c.s('M3 15h18'); } },
    'app-window': { tags: ['ventana', 'aplicación', 'navegador'], draw: ({ rect, s, dot }) => {
      rect(2.5, 4, 19, 16, 2); s('M2.5 9h19'); dot(6, 6.5, 1); dot(9, 6.5, 1);
    } },
    'picture-in-picture': { tags: ['pip', 'vídeo flotante'], draw: ({ s, box }) => {
      s('M21 10V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4'); box(12.5, 13, 9.5, 8, 1.5);
    } },
    'grid-3x3': { tags: ['cuadrícula', 'tabla'], draw: (c) => { FRAME(c); c.s('M9 3v18'); c.s('M15 3v18'); c.s('M3 9h18'); c.s('M3 15h18'); } },
  },
};

export default {
  category: 'devices',
  icons: {
    monitor: { tags: ['pantalla', 'ordenador', 'desktop'], draw: ({ rect, s }) => { rect(2.5, 3.5, 19, 13, 2); s('M8 21h8'); s('M12 16.5V21'); } },
    laptop: { tags: ['portátil', 'ordenador', 'notebook'], draw: ({ rect, s }) => { rect(4, 4, 16, 11, 1.5); s('M2 19.5h20'); } },
    smartphone: { tags: ['móvil', 'teléfono', 'celular', 'mobile'], draw: ({ rect, s }) => { rect(6, 2.5, 12, 19, 2.5); s('M11 18h2'); } },
    tablet: { tags: ['tableta', 'ipad'], draw: ({ rect, s }) => { rect(4, 2.5, 16, 19, 2.5); s('M11 18h2'); } },
    watch: { tags: ['reloj', 'smartwatch'], draw: ({ circle, s }) => {
      circle(12, 12, 6); s('M12 9.5V12l1.5 1.5'); s('M9 6.5 9.5 2.5h5l.5 4'); s('M9 17.5l.5 4h5l.5-4');
    } },
    tv: { tags: ['televisión', 'tele'], draw: ({ rect, s }) => { rect(2.5, 7, 19, 14, 2); s('M7.5 2.5 12 7l4.5-4.5'); } },
    keyboard: { tags: ['teclado'], draw: ({ rect, s, dot }) => {
      rect(2, 5, 20, 14, 2); for (const x of [6, 10, 14, 18]) dot(x, 9, 1.1); dot(6, 12.5, 1.1); dot(18, 12.5, 1.1); s('M10 12.5h4'); s('M7.5 16h9');
    } },
    mouse: { tags: ['ratón'], draw: ({ rect, s }) => { rect(6, 2.5, 12, 19, 6); s('M12 6.5v3.5'); } },
    cpu: { tags: ['procesador', 'chip', 'hardware'], draw: ({ rect, s }) => {
      rect(5, 5, 14, 14, 2); rect(9, 9, 6, 6, 0.5);
      for (const v of [9.5, 14.5]) { s(`M${v} 2v3`); s(`M${v} 19v3`); s(`M2 ${v}h3`); s(`M19 ${v}h3`); }
    } },
    server: { tags: ['servidor', 'hosting'], draw: ({ rect, dot }) => { rect(3, 3, 18, 7.5, 2); rect(3, 13.5, 18, 7.5, 2); dot(7, 6.75); dot(7, 17.25); } },
    database: { tags: ['base de datos', 'db', 'sql'], draw: ({ s }) => {
      s('M4 5.5C4 3.6 7.6 2.5 12 2.5s8 1.1 8 3-3.6 3-8 3-8-1.1-8-3z');
      s('M4 5.5v13c0 1.9 3.6 3 8 3s8-1.1 8-3v-13'); s('M4 12c0 1.9 3.6 3 8 3s8-1.1 8-3');
    } },
    'hard-drive': { tags: ['disco duro', 'almacenamiento'], draw: ({ s, dot }) => {
      s('M22 12H2'); s('M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.7 4H7.3a2 2 0 0 0-1.8 1.1z'); dot(6, 16); dot(10, 16);
    } },
    battery: { tags: ['batería', 'pila'], draw: ({ rect, s }) => { rect(2, 7, 17, 10, 2); s('M22 11v2'); } },
    'battery-half': { tags: ['batería media'], draw: ({ rect, s, box }) => { rect(2, 7, 17, 10, 2); s('M22 11v2'); box(4.5, 9.5, 6, 5, 0.5); } },
    'battery-full': { tags: ['batería cargada'], draw: ({ rect, s, box }) => { rect(2, 7, 17, 10, 2); s('M22 11v2'); box(4.5, 9.5, 12, 5, 0.5); } },
    'battery-charging': { tags: ['cargando', 'batería'], draw: ({ s }) => {
      s('M6.5 17H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h3.5'); s('M14.5 7H17a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-3.5'); s('M22 11v2'); s('M11.5 6.5 9 12h4l-2.5 5.5');
    } },
    wifi: { tags: ['wifi', 'internet', 'conexión'], draw: ({ s, dot }) => { s('M2 8.8a15 15 0 0 1 20 0'); s('M5 12.5a10 10 0 0 1 14 0'); s('M8.5 16a5 5 0 0 1 7 0'); dot(12, 19.5); } },
    'wifi-off': { tags: ['sin conexión', 'offline'], draw: ({ s, dot, cutS }) => {
      s('M2 8.8a15 15 0 0 1 20 0'); s('M5 12.5a10 10 0 0 1 14 0'); s('M8.5 16a5 5 0 0 1 7 0'); dot(12, 19.5);
      cutS('M3 3l18 18', 5); s('M3 3l18 18');
    } },
    bluetooth: { tags: ['bluetooth', 'inalámbrico'], draw: ({ s }) => s('M6.5 7l11 10-5.5 5V2l5.5 5-11 10') },
    signal: { tags: ['señal', 'cobertura'], draw: ({ s }) => { s('M4 20v-2'); s('M9 20v-6'); s('M14 20V9'); s('M19 20V4'); } },
    power: { tags: ['encender', 'apagar', 'on off'], draw: ({ s }) => { s('M12 2.5V12'); s('M17.7 6.3a8 8 0 1 1-11.4 0'); } },
    plug: { tags: ['enchufe', 'conectar'], draw: ({ s }) => { s('M9 2.5V7'); s('M15 2.5V7'); s('M6 7h12v4a6 6 0 0 1-12 0z'); s('M12 17v4.5'); } },
    gamepad: { tags: ['mando', 'juegos', 'consola'], draw: ({ s, dot }) => {
      s('M6 7h12a4 4 0 0 1 4 4.4l-.6 5.1A2.8 2.8 0 0 1 16.5 18L15 16H9l-1.5 2a2.8 2.8 0 0 1-4.9-1.5L2 11.4A4 4 0 0 1 6 7z');
      s('M8 9.5v4'); s('M6 11.5h4'); dot(15.5, 10.5); dot(17.5, 12.75);
    } },
  },
};

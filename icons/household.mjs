export default {
  category: 'household',
  icons: {
    sofa: { tags: ['sofá', 'salón', 'muebles'], draw: ({ s }) => {
      s('M5 10.5V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v2.5'); s('M5 10.5a2 2 0 0 0-3 1.7V17a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-4.8a2 2 0 0 0-3-1.7V14H5z'); s('M5.5 18v2'); s('M18.5 18v2');
    } },
    armchair: { tags: ['sillón', 'butaca', 'muebles'], draw: ({ s }) => {
      s('M6 10.5V7a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v3.5'); s('M6 10.5a2 2 0 0 0-3 1.7V17a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-4.8a2 2 0 0 0-3-1.7V14H6z'); s('M6 18v2'); s('M18 18v2');
    } },
    bed: { tags: ['cama', 'dormitorio', 'dormir'], draw: ({ s }) => { s('M3 19V6'); s('M3 15h18v4'); s('M3 11h14a4 4 0 0 1 4 4'); s('M7 11V9'); } },
    lamp: { tags: ['lámpara', 'luz', 'iluminación'], draw: ({ s }) => { s('M8 3h8l3 8H5z'); s('M12 11v8'); s('M8 21h8'); } },
    door: { tags: ['puerta', 'entrada', 'salida'], draw: ({ s, dot }) => { s('M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17'); s('M3 21h18'); dot(15, 12.5); } },
    bath: { tags: ['bañera', 'baño', 'ducha'], draw: ({ s }) => {
      s('M2.5 12h19'); s('M4 12v3.5a4.5 4.5 0 0 0 4.5 4.5h7a4.5 4.5 0 0 0 4.5-4.5V12'); s('M6 12V5.5a2.5 2.5 0 0 1 4.8-1'); s('M7 20l-1 1.5'); s('M17 20l1 1.5');
    } },
    shower: { tags: ['ducha', 'baño'], draw: ({ s, dot }) => {
      s('M4 21V7a4 4 0 0 1 7.5-2'); s('M9 7.5a4 4 0 0 1 7 0z'); dot(10, 12); dot(12.5, 11); dot(15, 12); dot(11, 15); dot(14, 15); dot(12.5, 18);
    } },
    refrigerator: { tags: ['nevera', 'frigorífico', 'cocina'], draw: ({ rect, s }) => { rect(5, 2.5, 14, 19, 2); s('M5 10h14'); s('M9 6v1.5'); s('M9 13v3'); } },
    'washing-machine': { tags: ['lavadora', 'colada', 'ropa'], draw: ({ rect, circle, s, dot }) => {
      rect(4, 2.5, 16, 19, 2); s('M4 7h16'); dot(7.5, 4.75, 1); dot(10.5, 4.75, 1); circle(12, 14, 4.5);
    } },
    'plant-pot': { tags: ['maceta', 'planta', 'decoración'], draw: ({ s }) => {
      s('M6 14h12l-1.5 7.5h-9z'); s('M12 14V9'); s('M12 9C12 6 10 4 6.5 4c0 3 2 5 5.5 5z'); s('M12 10.5c0-2.5 1.7-4.5 5-4.5 0 2.5-1.7 4.5-5 4.5z');
    } },
    broom: { tags: ['escoba', 'limpiar', 'limpieza'], draw: ({ s }) => {
      s('M20.5 3.5 12 12'); s('M12.5 11.5a3 3 0 0 0-4.2 0L6.5 13.3 10.7 17.5l1.8-1.8a3 3 0 0 0 0-4.2z'); s('M6.5 13.3c-1.5 1.5-3 2-4 2 0 3 2 5.5 5.5 6.2 0-1.5.8-2.8 2.7-4');
    } },
  },
};

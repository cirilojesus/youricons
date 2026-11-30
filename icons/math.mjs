export default {
  category: 'math',
  icons: {
    'plus-minus': { tags: ['más menos', 'aproximado'], draw: ({ s }) => { s('M12 4v9'); s('M7.5 8.5h9'); s('M7.5 19h9'); } },
    divide: { tags: ['dividir', 'división'], draw: ({ s, dot }) => { s('M5 12h14'); dot(12, 6.5, 1.6); dot(12, 17.5, 1.6); } },
    equal: { tags: ['igual', 'igualdad'], draw: ({ s }) => { s('M5 9h14'); s('M5 15h14'); } },
    'not-equal': { tags: ['distinto', 'diferente'], draw: ({ s }) => { s('M5 9h14'); s('M5 15h14'); s('M16 4.5 8 19.5'); } },
    infinity: { tags: ['infinito', 'ilimitado'], draw: ({ s }) => {
      s('M12 12c-2-2.7-3.6-4-5.5-4a4 4 0 0 0 0 8c1.9 0 3.5-1.3 5.5-4s3.6-4 5.5-4a4 4 0 0 1 0 8c-1.9 0-3.5-1.3-5.5-4z');
    } },
    sigma: { tags: ['sumatorio', 'suma', 'sigma'], draw: ({ s }) => s('M18 6.5V4H6l6.5 8L6 20h12v-2.5') },
    pi: { tags: ['pi', 'círculo', 'matemáticas'], draw: ({ s }) => { s('M4 7h16'); s('M9 7v13'); s('M15.5 7v10a3 3 0 0 0 3 3'); } },
    'square-root': { tags: ['raíz cuadrada', 'raíz'], draw: ({ s }) => s('M3 13h3l3.5 7.5L15 4h6') },
    function: { tags: ['función', 'fx', 'fórmula'], draw: ({ s }) => { s('M15.5 4h-1.5a3 3 0 0 0-3 3v11a3 3 0 0 1-3 3H6.5'); s('M7.5 11h8'); } },
    'math-operations': { tags: ['operaciones', 'calcular'], draw: ({ s, dot }) => {
      s('M7 3.5v7'); s('M3.5 7h7'); s('M14 7h7'); s('M4.5 15.5l5 5'); s('M9.5 15.5l-5 5'); s('M14 16h7'); s('M14 20h7');
    } },
  },
};

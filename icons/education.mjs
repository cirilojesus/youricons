import { ellipse } from '../scripts/lib/geometry.mjs';

export default {
  category: 'education',
  icons: {
    'graduation-cap': { tags: ['graduación', 'universidad', 'estudiar'], draw: ({ s }) => {
      s('M12 4 2 9l10 5 10-5z'); s('M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5'); s('M22 9v6');
    } },
    school: { tags: ['escuela', 'colegio'], draw: ({ s, circle }) => {
      s('M3 21h18'); s('M5 21V10l7-5 7 5v11'); s('M10 21v-4a2 2 0 0 1 4 0v4'); circle(12, 11, 1.75);
    } },
    backpack: { tags: ['mochila', 'escuela', 'viaje'], draw: ({ s }) => {
      s('M5 10a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v9.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5z');
      s('M9 5V3.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V5'); s('M8.5 21v-5.5h7V21'); s('M8.5 11.5h7');
    } },
    calculator: { tags: ['calculadora', 'matemáticas'], draw: ({ rect, dot }) => {
      rect(4.5, 2.5, 15, 19, 2); rect(8, 6, 8, 3, 0.5); for (const y of [13, 17]) for (const x of [8.5, 12, 15.5]) dot(x, y, 1.15);
    } },
    flask: { tags: ['matraz', 'química', 'laboratorio', 'ciencia'], draw: ({ s }) => {
      s('M9.5 2.5h5'); s('M10 2.5v6.5L4.5 18.5A2 2 0 0 0 6.2 21.5h11.6a2 2 0 0 0 1.7-3L14 9V2.5'); s('M6.5 15h11');
    } },
    atom: { tags: ['átomo', 'física', 'ciencia', 'react'], draw: ({ s, dot }) => {
      dot(12, 12, 1.75); s(ellipse(12, 12, 10, 4, 0)); s(ellipse(12, 12, 10, 4, 60)); s(ellipse(12, 12, 10, 4, -60));
    } },
    ruler: { tags: ['regla', 'medir', 'medida'], draw: ({ rect, s }) => { rect(2, 7, 20, 10, 1.5); s('M6 7v4'); s('M10 7v3'); s('M14 7v4'); s('M18 7v3'); } },
    library: { tags: ['biblioteca', 'libros', 'estantería'], draw: ({ s }) => { s('M4 3.5v17'); s('M8.5 3.5v17'); s('M12.5 5l4.5 15.5'); s('M2.5 20.5h19'); } },
    microscope: { tags: ['microscopio', 'laboratorio', 'ciencia'], draw: ({ s }) => {
      s('M6 18h8'); s('M3 22h18'); s('M14 22a7 7 0 1 0 0-14h-1'); s('M9 14h2'); s('M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2z'); s('M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3');
    } },
    'pencil-ruler': { tags: ['lápiz', 'regla', 'diseño', 'medición', 'dibujo técnico'], draw: ({ rect, s }) => {
      s('M15.5 1.84a1.53 1.53 0 0 1 2.16 2.16L9.38 12.28l-2.88.72.72-2.88z'); s('M14.06 3.28l2.16 2.16');
      rect(2, 15.5, 20, 6, 1.5); s('M6 15.5v2.5'); s('M10 15.5v2'); s('M14 15.5v2.5'); s('M18 15.5v2');
    } },
    'pencil-line': { tags: ['escribir', 'apuntes', 'lápiz'], draw: ({ s }) => { s('M15.5 4.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4z'); s('M13.5 6.5l3 3'); s('M12 21h9'); } },
  },
};

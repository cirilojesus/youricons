import { star } from '../scripts/lib/geometry.mjs';

const BULB = 'M9 18h6v-1.6c0-1 .5-1.8 1.2-2.5A6.5 6.5 0 1 0 7.8 13.9c.7.7 1.2 1.5 1.2 2.5z';

export default {
  category: 'objects',
  icons: {
    award: { tags: ['premio', 'medalla', 'insignia'], draw: ({ circle, s }) => { circle(12, 9, 6); s('M8.5 13.9 7 22l5-3 5 3-1.5-8.1'); } },
    trophy: { tags: ['trofeo', 'ganador', 'copa'], draw: ({ s }) => {
      s('M7 3h10v6a5 5 0 0 1-10 0z'); s('M7 5H4.5a.5.5 0 0 0-.5.5V7a4 4 0 0 0 3.3 3.9'); s('M17 5h2.5a.5.5 0 0 1 .5.5V7a4 4 0 0 1-3.3 3.9');
      s('M12 14v3.5'); s('M8 21h8'); s('M9.5 21v-1a2.5 2.5 0 0 1 5 0v1');
    } },
    crown: { tags: ['corona', 'premium', 'rey'], draw: ({ s }) => { s('M3 7l4.5 4.5L12 4l4.5 7.5L21 7l-2 11H5z'); s('M5 21h14'); } },
    diamond: { tags: ['diamante', 'joya', 'premium'], draw: ({ s }) => { s('M6.5 3.5h11L22 9l-10 12L2 9z'); s('M2 9h20'); s('M9.5 3.5 8 9l4 12 4-12-1.5-5.5'); } },
    target: { tags: ['objetivo', 'diana', 'meta'], draw: ({ circle, dot }) => { circle(12, 12, 9); circle(12, 12, 5); dot(12, 12, 1.5); } },
    compass: { tags: ['brújula', 'explorar', 'navegación'], draw: ({ circle, s }) => { circle(12, 12, 9); s('M15.5 8.5 14 14l-5.5 1.5L10 10z'); } },
    anchor: { tags: ['ancla', 'barco', 'marina'], draw: ({ circle, s }) => { circle(12, 5, 2.5); s('M12 7.5V21'); s('M5 12H2a10 10 0 0 0 20 0h-3'); s('M8.5 11h7'); } },
    briefcase: { tags: ['maletín', 'trabajo', 'negocio'], draw: ({ rect, s }) => { rect(2.5, 7, 19, 13.5, 2); s('M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2'); s('M2.5 13h19'); } },
    building: { tags: ['edificio', 'empresa', 'oficina'], draw: ({ rect, s, dot }) => {
      rect(4, 2.5, 16, 19, 1.5); s('M9.5 21.5v-4h5v4'); for (const y of [7, 11]) for (const x of [8.5, 12, 15.5]) dot(x, y, 1.1);
    } },
    car: { tags: ['coche', 'auto', 'vehículo'], draw: ({ s, circle }) => {
      s('M5 17H3.5a1 1 0 0 1-1-1v-3.5a2 2 0 0 1 1.2-1.8L5 10l2-4.3A2 2 0 0 1 8.8 4.5h6.4a2 2 0 0 1 1.8 1.2L19 10l1.3.7a2 2 0 0 1 1.2 1.8V16a1 1 0 0 1-1 1H19');
      s('M5 10h14'); s('M9.5 17h5'); circle(7, 17, 2); circle(17, 17, 2);
    } },
    plane: { tags: ['avión', 'viaje', 'vuelo'], draw: ({ s }) => s('M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z') },
    rocket: { tags: ['cohete', 'lanzamiento', 'startup'], draw: ({ s, circle }) => {
      s('M12 2.5c3.5 2 5 5.5 5 9.5v4.5H7V12c0-4 1.5-7.5 5-9.5z'); circle(12, 9.5, 1.75);
      s('M7 13 4 15.5v3.5l3-2.5'); s('M17 13l3 2.5v3.5l-3-2.5'); s('M10 19.5v2'); s('M14 19.5v2');
    } },
    coffee: { tags: ['café', 'taza', 'descanso'], draw: ({ s }) => { s('M4 8h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z'); s('M17 9h1.5a3 3 0 0 1 0 6H17'); s('M8 2v2.5'); s('M12 2v2.5'); } },
    lightbulb: { tags: ['bombilla', 'idea', 'luz'], draw: ({ s }) => { s(BULB); s('M9.5 21.5h5'); } },
    'lightbulb-fill': { tags: ['bombilla', 'idea'], draw: ({ solid, s }) => { solid(BULB); s('M9.5 21.5h5'); } },
    palette: { tags: ['paleta', 'colores', 'diseño'], draw: ({ s, dot }) => {
      s('M12 21.5a9.5 9.5 0 1 1 9.5-9.5c0 2.5-2 4-4.5 4H15a2 2 0 0 0-1.5 3.3c.5.6.3 2.2-1.5 2.2z');
      dot(7.5, 11); dot(10, 7); dot(14.5, 7); dot(17, 10.5);
    } },
    brush: { tags: ['pincel', 'pintar', 'arte'], draw: ({ s }) => { s('M18.4 2.6a2 2 0 0 1 3 3L13 14l-3-3z'); s('M9.6 13.4a3 3 0 0 0-4.2 0C4 14.8 4.5 17 2.5 18.5c2 2 6.5 2.5 8.6-.6a3 3 0 0 0-.1-4.1z'); } },
    scissors: { tags: ['tijeras', 'cortar', 'cut'], draw: ({ circle, s }) => { circle(6, 6, 3); circle(6, 18, 3); s('M20 4 8.1 15.9'); s('M14.5 14.5 20 20'); s('M8.1 8.1 12 12'); } },
    wrench: { tags: ['llave inglesa', 'herramienta', 'ajustes'], draw: ({ s }) => s('M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z') },
    hammer: { tags: ['martillo', 'construir', 'herramienta'], draw: ({ s }) => { s('M14 12 5 21a2.1 2.1 0 0 1-3-3l9-9'); s('M17.6 15 22 10.6l-6.5-6.5a5 5 0 0 0-5.5-1L9 3.5l3 3V9l6 6z'); } },
    sparkles: { tags: ['brillo', 'magia', 'ia', 'nuevo'], draw: ({ s, solid }) => {
      s('M10 3.5l1.6 4.4a2 2 0 0 0 1.2 1.2l4.4 1.6-4.4 1.6a2 2 0 0 0-1.2 1.2L10 17.9l-1.6-4.4a2 2 0 0 0-1.2-1.2L2.8 10.7l4.4-1.6a2 2 0 0 0 1.2-1.2z');
      s('M19 2.5v4'); s('M17 4.5h4'); s('M19 16.5v4'); s('M17 18.5h4');
    } },
    medal: { tags: ['medalla', 'logro'], draw: ({ circle, s }) => { circle(12, 15, 5.5); s('M8.5 10.7 5 2.5h4l3 6'); s('M15.5 10.7 19 2.5h-4l-1.5 3'); } },
    'star-badge': { tags: ['destacado', 'verificado'], draw: ({ circle, s }) => { circle(12, 12, 9.5); s(star(12, 12.5, 5, 2.3)); } },
    glasses: { tags: ['gafas', 'lentes', 'leer'], draw: ({ circle, s }) => { circle(6, 15, 3.5); circle(18, 15, 3.5); s('M9.5 15a2.5 2.5 0 0 1 5 0'); s('M2.5 15 4.5 6'); s('M21.5 15l-2-9'); } },
    ticket: { tags: ['entrada', 'billete', 'evento'], draw: ({ s }) => {
      s('M2.5 9V7a1.5 1.5 0 0 1 1.5-1.5h16A1.5 1.5 0 0 1 21.5 7v2a3 3 0 0 0 0 6v2a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 17v-2a3 3 0 0 0 0-6z'); s('M14 5.5v2'); s('M14 11v2'); s('M14 16.5v2');
    } },
    'briefcase-fill': { tags: ['maletín', 'trabajo'], draw: ({ box, s, cutBox }) => {
      box(1.5, 6, 21, 15.5, 3); s('M16 6.5V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v1.5'); cutBox(1.5, 12, 21, 1.6);
    } },
  },
};

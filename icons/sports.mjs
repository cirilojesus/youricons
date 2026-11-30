import { regular, rays } from '../scripts/lib/geometry.mjs';

export default {
  category: 'sports',
  icons: {
    dumbbell: { tags: ['pesas', 'gimnasio', 'fitness'], draw: ({ s }) => {
      s('M6.5 6.5v11'); s('M17.5 6.5v11'); s('M3 9.5v5'); s('M21 9.5v5'); s('M6.5 12h11');
    } },
    'soccer-ball': { tags: ['fútbol', 'balón', 'pelota'], draw: ({ circle, s }) => {
      circle(12, 12, 9.5); s(regular(12, 12, 3.5, 5)); rays(12, 12, 3.5, 9.5, 5).forEach((d) => s(d));
    } },
    basketball: { tags: ['baloncesto', 'básquet', 'pelota'], draw: ({ circle, s }) => {
      circle(12, 12, 9.5); s('M2.5 12h19'); s('M12 2.5v19'); s('M5.3 5a10 10 0 0 1 0 14'); s('M18.7 5a10 10 0 0 0 0 14');
    } },
    tennis: { tags: ['tenis', 'pelota'], draw: ({ circle, s }) => {
      circle(12, 12, 9.5); s('M5.5 5a10 10 0 0 1 0 14'); s('M18.5 5a10 10 0 0 0 0 14');
    } },
    dice: { tags: ['dado', 'juego', 'azar'], draw: ({ rect, dot }) => {
      rect(3, 3, 18, 18, 3); dot(8, 8, 1.5); dot(16, 8, 1.5); dot(12, 12, 1.5); dot(8, 16, 1.5); dot(16, 16, 1.5);
    } },
    'flag-checkered': { tags: ['meta', 'carrera', 'final'], draw: ({ s, box }) => {
      s('M5 21V4'); s('M5 4h14v10H5');
      box(5, 4, 3.5, 3.33); box(12, 4, 3.5, 3.33); box(8.5, 7.33, 3.5, 3.33); box(15.5, 7.33, 3.5, 3.33); box(5, 10.67, 3.5, 3.33); box(12, 10.67, 3.5, 3.33);
    } },
  },
};

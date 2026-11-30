const HEAD = ({ circle, s }) => { circle(10, 8, 4); s('M2 21a8 8 0 0 1 16 0'); };

export default {
  category: 'people',
  icons: {
    'user-check': { tags: ['usuario', 'verificado', 'aprobado'], draw: (c) => { HEAD(c); c.s('M16 11l2 2 4-4'); } },
    'user-minus': { tags: ['usuario', 'eliminar'], draw: (c) => { HEAD(c); c.s('M16 11h6'); } },
    'user-x': { tags: ['usuario', 'bloquear', 'quitar'], draw: (c) => { HEAD(c); c.s('M17 8.5l4 4'); c.s('M21 8.5l-4 4'); } },
    'user-circle': { tags: ['perfil', 'avatar', 'cuenta'], draw: ({ circle, s }) => { circle(12, 12, 9.5); circle(12, 10, 3); s('M6.5 18.8a6.5 6.5 0 0 1 11 0'); } },
    'user-round': { tags: ['usuario', 'avatar'], draw: ({ circle, s }) => { circle(12, 8, 5); s('M3.5 21.5a8.5 8.5 0 0 1 17 0'); } },
    'users-fill': { tags: ['grupo', 'equipo'], draw: ({ disc, solid }) => {
      disc(9, 7.5, 4); solid('M1.5 20a7.5 7.5 0 0 1 15 0z', 1); disc(17, 8.5, 3); solid('M16 13a6 6 0 0 1 6.5 6.5V20H18.5a9 9 0 0 0-2.5-7z', 1);
    } },
    baby: { tags: ['bebé', 'niño', 'infantil'], draw: ({ circle, s, dot }) => {
      circle(12, 12.5, 8.5); s('M12 4c-1.5 0-2 1-2 1.8 0 1 1 1.7 2 1.2'); dot(9, 12); dot(15, 12); s('M10 16a2.5 2.5 0 0 0 4 0');
    } },
    'user-circle-fill': { tags: ['perfil', 'avatar', 'cuenta'], draw: ({ disc, cutDisc, cut }) => {
      disc(12, 12, 10.5); cutDisc(12, 9.5, 3.75); cut('M5.4 18.3a8 8 0 0 1 13.2 0A8.7 8.7 0 0 1 12 21.2a8.7 8.7 0 0 1-6.6-2.9z');
    } },
  },
};

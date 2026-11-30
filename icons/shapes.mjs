import { regular, star, ellipse } from '../scripts/lib/geometry.mjs';

export default {
  category: 'shapes',
  icons: {
    hexagon: { tags: ['hexágono', 'forma'], draw: ({ s }) => s(regular(12, 12, 9.5, 6)) },
    'hexagon-fill': { tags: ['hexágono', 'forma'], draw: ({ solid }) => solid(regular(12, 12, 9.5, 6)) },
    pentagon: { tags: ['pentágono', 'forma'], draw: ({ s }) => s(regular(12, 12.5, 9.5, 5)) },
    octagon: { tags: ['octágono', 'stop', 'forma'], draw: ({ s }) => s(regular(12, 12, 9.5, 8, 22.5)) },
    rhombus: { tags: ['rombo', 'diamante', 'forma'], draw: ({ s }) => s('M12 2.5 21.5 12 12 21.5 2.5 12z') },
    'triangle-fill': { tags: ['triángulo', 'forma'], draw: ({ solid }) => solid('M12 3.5 21 19.5H3z') },
    oval: { tags: ['óvalo', 'elipse', 'forma'], draw: ({ s }) => s(ellipse(12, 12, 9.5, 6.5)) },
    'star-4': { tags: ['estrella', 'destello', 'forma'], draw: ({ s }) => s(star(12, 12, 10, 3.2, 4)) },
    cube: { tags: ['cubo', '3d', 'caja'], draw: ({ s }) => { s('M12 2.5 20.5 7v10L12 21.5 3.5 17V7z'); s('M3.5 7 12 11.5 20.5 7'); s('M12 11.5v10'); } },
    cylinder: { tags: ['cilindro', '3d'], draw: ({ s }) => { s(ellipse(12, 5.5, 7.5, 3)); s('M4.5 5.5v13c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-13'); } },
    sphere: { tags: ['esfera', '3d', 'bola'], draw: ({ circle, s }) => { circle(12, 12, 9.5); s('M2.5 12c0 1.9 4.3 3.5 9.5 3.5s9.5-1.6 9.5-3.5'); } },
    cone: { tags: ['cono', '3d'], draw: ({ s }) => { s('M12 2.5 4.5 18'); s('M12 2.5 19.5 18'); s('M4.5 18c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3-3.4-3-7.5-3-7.5 1.3-7.5 3z'); } },
  },
};

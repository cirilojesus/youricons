// Logos de los proyectos propios (versiones monocromas para la cuadrícula 24x24).
import { fit } from '../scripts/lib/geometry.mjs';

// GUDWY: geometría original de private/marca/guia/simbolo-color.svg
const GUDWY_A = 'M311.9,108.1 A130,130 0 0 0 112.7,273.4 L220,430';
const GUDWY_B = 'M220,430 L300,290 L344,352 L398,252';
const gudwy = (ctx, k, dx, dy, cut = false) => {
  const draw = cut ? ctx.cutS : ctx.s;
  draw(fit(GUDWY_A, k, dx, dy), 64 * k);
  draw(fit(GUDWY_B, k, dx, dy), 64 * k);
  (cut ? ctx.cutDisc : ctx.disc)(340 * k + dx, 190 * k + dy, 31 * k);
};

export default {
  category: 'logos',
  fixedWeight: true,
  icons: {
    gudwy: { tags: ['gudwy', 'logo', 'marca'], draw: (c) => gudwy(c, 20 / 440, 12 - 255 * (20 / 440), 12 - 250 * (20 / 440)) },
    'gudwy-app': { tags: ['gudwy', 'logo', 'app'], draw: (c) => {
      c.box(0.5, 0.5, 23, 23, 5.25);
      const k = 0.76 * (24 / 512);
      gudwy(c, k, 70 * (24 / 512), 58 * (24 / 512), true);
    } },
    godex: { tags: ['godex', 'logo', 'marca'], draw: ({ box, cutS }) => {
      box(1.5, 1.5, 21, 21, 4.5); cutS('M16 8.6A5.2 5.2 0 1 0 17 13.2h-4.4', 2.8);
    } },
    requezaft: { tags: ['requezaft', 'logo', 'rayo'], draw: ({ box, cut, cutDisc }) => {
      box(0.5, 0.5, 23, 23, 6);
      const k = 24 / 64;
      cut(fit('M37 8 L17 35 H30 L25 56 L47 27 H34 Z', k));
      cutDisc(47 * k, 15 * k, 3.5 * k);
    } },
    itsonlypaper: { tags: ['itsonlypaper', 'logo', 'papel'], draw: ({ s, dot }) => {
      s('M4.5 5 15 3.5l5 4.5 .5 12.5-15 1.5z'); s('M15 3.5l.5 5 4.5-.5'); dot(10.5, 11); dot(14.5, 10.5); s('M9.5 15a4 4 0 0 0 6-.5');
    } },
    logosquest: { tags: ['logosquest', 'logo', 'libro'], draw: ({ circle, s }) => {
      circle(10, 14, 7); s('M13.5 17.5l5 4.5');
      s('M13.5 3c1.5-1 3-1 4.25 0 1.25-1 2.75-1 4.25 0v4.5c-1.5-1-3-1-4.25 0-1.25-1-2.75-1-4.25 0z', 1.4); s('M17.75 3v4.5', 1.2);
    } },
    easynat: { also: ['development'], tags: ['easynat', 'logo', 'marca'], draw: ({ s, rect }) => {
      s('M2.5 7.5h6', 2.4); s('M2.5 12h4', 2.4); s('M2.5 16.5h6', 2.4); rect(11.5, 6, 8, 12, 1, 2.4); s('M22 8.5v7', 2.4);
    } },
    'epc-tracker': { tags: ['epc tracker', 'logo', 'marca'], draw: ({ disc, solid, cutS }) => {
      disc(10, 12, 8); solid('M10 4 21.5 12 10 20z'); cutS('M6.5 12.5h7a3.5 3.5 0 1 0-1.3 2.8', 2);
    } },
  },
};

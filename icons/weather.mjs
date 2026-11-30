import { rays } from '../scripts/lib/geometry.mjs';

const CLOUD = 'M7 19a5 5 0 0 1-.6-9.96A6.5 6.5 0 0 1 18.5 9.5a4.75 4.75 0 0 1-1 9.5z';
const CLOUD_HI = 'M7 15.5a4.5 4.5 0 0 1-.55-8.97A6 6 0 0 1 17.8 6.8a4.3 4.3 0 0 1-.8 8.7z';
const MOON = 'M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z';
const DROP = 'M12 2.5s6.5 7 6.5 12a6.5 6.5 0 0 1-13 0c0-5 6.5-12 6.5-12z';

export default {
  category: 'weather',
  icons: {
    sun: { tags: ['sol', 'día', 'claro', 'light mode'], draw: ({ circle, s }) => { circle(12, 12, 4); rays(12, 12, 7.5, 10, 8).forEach((d) => s(d)); } },
    'sun-fill': { tags: ['sol', 'día'], draw: ({ disc, s }) => { disc(12, 12, 5.5); rays(12, 12, 8, 10, 8).forEach((d) => s(d)); } },
    moon: { tags: ['luna', 'noche', 'dark mode'], draw: ({ s }) => s(MOON) },
    'moon-fill': { tags: ['luna', 'noche'], draw: ({ solid }) => solid(MOON) },
    'cloud-sun': { tags: ['nublado', 'parcial'], draw: ({ s, cutS }) => {
      s('M9.4 6.2A4 4 0 0 1 15.6 9'); s('M10 2v1.5'); s('M3.6 4.6l1.1 1.1'); s('M2 11h1.5'); s('M16.4 4.6l-1.1 1.1');
      s('M8 20a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17.8 12a4 4 0 0 1-.3 8z');
    } },
    'cloud-fill': { tags: ['nube'], draw: ({ solid }) => solid(CLOUD) },
    'cloud-rain': { tags: ['lluvia', 'llover'], draw: ({ s }) => { s(CLOUD_HI); s('M8 18.5 7 21'); s('M12.5 18.5l-1 2.5'); s('M17 18.5 16 21'); } },
    'cloud-snow': { tags: ['nieve', 'nevar'], draw: ({ s, dot }) => { s(CLOUD_HI); dot(8, 19); dot(12, 19); dot(16, 19); dot(10, 22, 1.1); dot(14, 22, 1.1); } },
    'cloud-lightning': { tags: ['tormenta', 'rayo'], draw: ({ s }) => { s(CLOUD_HI); s('M12.5 13.5 10 18h4l-2.5 4.5'); } },
    umbrella: { tags: ['paraguas', 'lluvia'], draw: ({ s }) => { s('M2.5 12a9.5 9.5 0 0 1 19 0z'); s('M12 12v7a2.5 2.5 0 0 1-5 0'); s('M12 2.5v.5'); } },
    droplet: { tags: ['gota', 'agua', 'humedad'], draw: ({ s }) => s(DROP) },
    'droplet-fill': { tags: ['gota', 'agua'], draw: ({ solid }) => solid(DROP) },
    snowflake: { tags: ['nieve', 'frío', 'invierno'], draw: ({ s }) => {
      for (const a of [0, 60, 120]) {
        const r = (a * Math.PI) / 180, c = Math.cos(r), si = Math.sin(r);
        const P = (x, y) => `${(12 + x * c - y * si).toFixed(3)} ${(12 + x * si + y * c).toFixed(3)}`;
        s(`M${P(0, -9.5)}L${P(0, 9.5)}`);
        s(`M${P(-2.5, -9)}L${P(0, -6.5)}L${P(2.5, -9)}`);
        s(`M${P(-2.5, 9)}L${P(0, 6.5)}L${P(2.5, 9)}`);
      }
    } },
    thermometer: { tags: ['temperatura', 'termómetro', 'calor'], draw: ({ s, disc }) => { s('M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z'); } },
    wind: { tags: ['viento', 'aire'], draw: ({ s }) => {
      s('M3 8h11a3 3 0 1 0-3-3'); s('M3 12h16a3 3 0 1 1-3 3'); s('M3 16h7');
    } },
    sunrise: { tags: ['amanecer', 'mañana'], draw: ({ s }) => {
      s('M17 18a5 5 0 0 0-10 0'); s('M2 18h20'); s('M12 2v6'); s('M9 5l3-3 3 3'); s('M4.2 10.2l1.4 1.4'); s('M19.8 10.2l-1.4 1.4'); s('M5 22h14');
    } },
    rainbow: { tags: ['arcoíris'], draw: ({ s }) => { s('M2.5 18a9.5 9.5 0 0 1 19 0'); s('M6.5 18a5.5 5.5 0 0 1 11 0'); s('M10.5 18a1.5 1.5 0 0 1 3 0'); } },
    flame: { tags: ['fuego', 'llama', 'trending', 'hot'], draw: ({ s }) => s('M12 22a7 7 0 0 0 7-7c0-4-3-6.5-4-10.5-2 1.5-3 3.5-3 6-1-1-1.6-2.3-1.8-3.8C7.5 9 5 11.6 5 15a7 7 0 0 0 7 7z') },
  },
};

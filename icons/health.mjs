import { rays } from '../scripts/lib/geometry.mjs';

export default {
  category: 'health',
  icons: {
    pill: { tags: ['pastilla', 'medicina', 'salud'], draw: ({ s }) => { s('M10.5 20.5a5 5 0 0 1-7-7l6-6a5 5 0 0 1 7 7z'); s('M7 10.5l6.5 6.5'); } },
    stethoscope: { tags: ['médico', 'salud', 'doctor'], draw: ({ s, circle }) => {
      s('M5 2.5H4a1 1 0 0 0-1 1V8a5 5 0 0 0 10 0V3.5a1 1 0 0 0-1-1h-1'); s('M8 13v1a6 6 0 0 0 12 0v-2'); circle(20, 10, 2);
    } },
    activity: { tags: ['actividad', 'pulso', 'salud', 'ritmo'], draw: ({ s }) => s('M22 12h-4l-3 9L9 3l-3 9H2') },
    'heart-pulse': { tags: ['salud', 'pulso', 'cardio'], draw: ({ s }) => {
      s('M12 20C7 17 3.5 13.5 3.5 9.2A4.5 4.5 0 0 1 12 6.5a4.5 4.5 0 0 1 8.5 2.7C20.5 13.5 17 17 12 20z'); s('M3.5 12.5h5l1.5-2.5 2.5 4.5 1.5-2h6.5');
    } },
    syringe: { tags: ['jeringa', 'vacuna', 'inyección'], draw: ({ s }) => {
      s('M15 5 19 9 9.5 18.5H5.5v-4z'); s('M17 3l4 4'); s('M19 5l-2 2'); s('M5.5 18.5 3 21'); s('M11 9.5l1.5 1.5'); s('M8.5 12l1.5 1.5');
    } },
    'first-aid': { tags: ['botiquín', 'primeros auxilios', 'emergencia'], draw: ({ rect, s }) => {
      rect(2.5, 6.5, 19, 14, 2); s('M8 6.5V4.5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2'); s('M12 10.5v6'); s('M9 13.5h6');
    } },
    hospital: { tags: ['hospital', 'clínica', 'salud'], draw: ({ s }) => {
      s('M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16'); s('M2.5 21h19'); s('M12 6.5v5'); s('M9.5 9h5'); s('M10 21v-4h4v4');
    } },
    'medical-cross': { tags: ['cruz', 'médico', 'farmacia'], draw: ({ s }) => s('M9.5 3.5h5v6h6v5h-6v6h-5v-6h-6v-5h6z') },
    virus: { tags: ['virus', 'bacteria', 'infección', 'covid'], draw: ({ circle, s, dot }) => {
      circle(12, 12, 5);
      rays(12, 12, 6, 8.5, 8).forEach((d) => s(d));
      for (let i = 0; i < 8; i++) {
        const a = ((i * 45 - 90) * Math.PI) / 180;
        dot(12 + 9.5 * Math.cos(a), 12 + 9.5 * Math.sin(a), 1.5);
      }
    } },
    dna: { tags: ['adn', 'genética', 'ciencia'], draw: ({ s }) => {
      s('M7 2.5c0 5 10 5 10 9.5S7 16.5 7 21.5'); s('M17 2.5c0 5-10 5-10 9.5s10 4.5 10 9.5'); s('M8.5 5.5h7'); s('M8.5 18.5h7');
    } },
    tooth: { tags: ['diente', 'dentista', 'dental'], draw: ({ s }) => {
      s('M12 5.5C10 4 8.5 3.5 7 3.5A4 4 0 0 0 3.5 8c0 3 1.5 4.5 2 7.5.5 3 1 6 2.5 6s2-3 2.5-5c.3-1.2.8-2 1.5-2s1.2.8 1.5 2c.5 2 1 5 2.5 5s2-3 2.5-6c.5-3 2-4.5 2-7.5A4 4 0 0 0 17 3.5c-1.5 0-3 .5-5 2z');
    } },
    accessibility: { tags: ['accesibilidad', 'persona', 'a11y'], draw: ({ s, dot }) => {
      dot(12, 4.5, 2); s('M5 8.5l7 1.5 7-1.5'); s('M12 10v4.5'); s('M12 14.5l-3.5 6.5'); s('M12 14.5l3.5 6.5');
    } },
  },
};

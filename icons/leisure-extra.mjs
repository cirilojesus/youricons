import { star, poly, pt, rays, ellipse } from '../scripts/lib/geometry.mjs';

// ---------- helpers locales ----------
const r3 = (n) => Math.round(n * 1000) / 1000;
// rota un punto [x, y] alrededor de (cx, cy) en grados (horario en pantalla)
const rot = ([x, y], deg, cx = 12, cy = 12) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return [r3(cx + (x - cx) * c - (y - cy) * s), r3(cy + (x - cx) * s + (y - cy) * c)];
};
// path con comandos M/L/C/Z en coordenadas locales, trasladado y rotado
const tpath = (cmds, deg, ox, oy) => cmds.map(([c, ...p]) => {
  const out = [];
  for (let i = 0; i < p.length; i += 2) out.push(...rot([p[i] + ox, p[i + 1] + oy], deg, ox, oy));
  return c + out.join(' ');
}).join('');
// onda horizontal
const wave = (x0, x1, y, amp = 0.9, n = 4) => {
  const w = (x1 - x0) / n;
  let d = `M${x0} ${y}`;
  for (let i = 0; i < n; i++) d += `q${w / 4} ${i % 2 ? amp * 1.6 : -amp * 1.6} ${w / 2} 0`, d += `t${w / 2} 0`;
  return d;
};
const SHIELD = 'M12 2.5 4.5 5.5v6c0 4.6 3.2 8.2 7.5 10 4.3-1.8 7.5-5.4 7.5-10v-6z';
const DIE = ({ rect }) => rect(3, 3, 18, 18, 3.5);
const BASE = ({ rect }) => rect(5, 18, 14, 3.5, 1);
const LOCK = ({ rect, s }) => { rect(4.5, 11, 15, 10, 2); s('M8 11V7a4 4 0 0 1 8 0v4'); };
const CORNERS = ({ s }) => {
  s('M3 8V5a2 2 0 0 1 2-2h3'); s('M16 3h3a2 2 0 0 1 2 2v3'); s('M21 16v3a2 2 0 0 1-2 2h-3'); s('M8 21H5a2 2 0 0 1-2-2v-3');
};
// trébol (picas/trébol de cartas): contorno de tres círculos unidos
const clubPath = () => {
  const r = 4, T = [12, 7.3], L = [8.2, 13.3], R = [15.8, 13.3];
  const inter = (a, b, pick) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy), h = Math.sqrt(r * r - (d / 2) ** 2);
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, ux = -dy / d, uy = dx / d;
    const p1 = [r3(mx + ux * h), r3(my + uy * h)], p2 = [r3(mx - ux * h), r3(my - uy * h)];
    return pick(p1, p2);
  };
  const TL = inter(T, L, (p, q) => (p[0] < q[0] ? p : q));
  const TR = inter(T, R, (p, q) => (p[0] > q[0] ? p : q));
  const LR = inter(L, R, (p, q) => (p[1] > q[1] ? p : q));
  return `M${TL.join(' ')}A${r} ${r} 0 1 1 ${TR.join(' ')}A${r} ${r} 0 1 1 ${r3(LR[0] + 1.2)} ${r3(LR[1] + 1.2)}L13.5 20.5h-3L${r3(LR[0] - 1.2)} ${r3(LR[1] + 1.2)}A${r} ${r} 0 1 1 ${TL.join(' ')}z`;
};
const FLUTE = [['M', -3, -14.5], ['L', -3, -9.5], ['C', -3, -7.3, -1.8, -6, 0, -6], ['C', 1.8, -6, 3, -7.3, 3, -9.5], ['L', 3, -14.5], ['Z']];

export default {
  category: 'sports',
  icons: {
    // ================= SALUD =================
    'pill-round': { categories: ['health'], tags: ['pastilla', 'comprimido', 'medicina', 'tablet'], draw: ({ s }) => {
      s(ellipse(12, 10, 9, 5)); s('M3 10v3.5c0 2.8 4 5 9 5s9-2.2 9-5V10'); s('M7.5 10h9');
    } },
    pills: { categories: ['health'], tags: ['pastillas', 'medicamentos', 'cápsula', 'pills'], draw: ({ s }) => {
      s('M4.5 16.3a3.2 3.2 0 0 1 0-4.5l6.3-6.3a3.2 3.2 0 0 1 4.5 4.5L9 16.3a3.2 3.2 0 0 1-4.5 0z'); s('M7.6 8.6l3.8 3.8');
      s('M14.5 21a3.6 3.6 0 1 0 5.6-4.6A3.6 3.6 0 0 0 14.5 21z'); s('M15 20.5l4.6-3.6');
    } },
    'pill-bottle': { categories: ['health'], tags: ['frasco', 'medicamento', 'farmacia', 'pill bottle'], draw: ({ rect, s }) => {
      rect(5.5, 2.5, 13, 4, 1); s('M7 6.5v13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-13'); s('M12 11v5.5'); s('M9.25 13.75h5.5');
    } },
    bandage: { categories: ['health'], tags: ['tirita', 'curita', 'vendaje', 'bandage'], draw: ({ s, dot }) => {
      s('M13.77 3.87A4.5 4.5 0 0 1 20.13 10.23L10.23 20.13A4.5 4.5 0 0 1 3.87 13.77z');
      s('M10.4 7.2 16.8 13.6'); s('M7.2 10.4l6.4 6.4'); dot(12, 12, 1.1);
    } },
    lungs: { categories: ['health'], tags: ['pulmones', 'respirar', 'neumología', 'lungs'], draw: ({ s }) => {
      s('M12 3v6'); s('M12 9l-3 3'); s('M12 9l3 3');
      s('M9 8a1.5 1.5 0 0 0-1.5-1.5C5 6.5 2.5 11 2.5 17c0 2 1 3 2.5 3 2 0 4-1 4-3z');
      s('M15 8a1.5 1.5 0 0 1 1.5-1.5C19 6.5 21.5 11 21.5 17c0 2-1 3-2.5 3-2 0-4-1-4-3z');
    } },
    bone: { categories: ['health'], tags: ['hueso', 'fractura', 'traumatología', 'bone'], draw: ({ s }) => {
      s('M16.5 10.5 10.5 16.5a2.4 2.4 0 1 1-3.6 3.4 2.4 2.4 0 1 1-2.8-2.8 2.4 2.4 0 1 1 3.4-3.6l6-6a2.4 2.4 0 1 1 3.6-3.4 2.4 2.4 0 1 1 2.8 2.8 2.4 2.4 0 1 1-3.4 3.6z');
    } },
    brain: { categories: ['health'], also: ['education'], tags: ['cerebro', 'mente', 'pensar', 'brain'], draw: ({ s }) => {
      s('M12 5A3 3 0 0 0 6.5 4 3 3 0 0 0 3.5 8.5 3 3 0 0 0 3.5 13.5 3.5 3.5 0 0 0 6 19 3 3 0 0 0 12 19.5 3 3 0 0 0 18 19 3.5 3.5 0 0 0 20.5 13.5 3 3 0 0 0 20.5 8.5 3 3 0 0 0 17.5 4 3 3 0 0 0 12 5z');
      s('M12 5v14.5');
      s('M6.5 9.5c1.7 0 2.8 1 2.8 2.8'); s('M17.5 9.5c-1.7 0-2.8 1-2.8 2.8');
    } },
    'blood-bag': { categories: ['health'], tags: ['sangre', 'donación', 'transfusión', 'blood bag'], draw: ({ rect, s }) => {
      rect(5.5, 5, 13, 13.5, 3); s('M10 5V2.5h4V5'); s('M12 18.5v3');
      s('M12 8.5c1.6 2 2.6 3.3 2.6 4.6a2.6 2.6 0 0 1-5.2 0c0-1.3 1-2.6 2.6-4.6z');
    } },
    'face-mask': { categories: ['health'], tags: ['mascarilla', 'cubrebocas', 'protección', 'mask'], draw: ({ s }) => {
      s('M5.5 8.5C8 7.5 10 7 12 7s4 .5 6.5 1.5v5c0 3-3 5.5-6.5 5.5s-6.5-2.5-6.5-5.5z');
      s('M5.5 9.5H4.5a2 2 0 0 0-2 2v.5a3 3 0 0 0 3 3'); s('M18.5 9.5h1a2 2 0 0 1 2 2v.5a3 3 0 0 1-3 3');
      s('M9 11h6'); s('M9 14.5h6');
    } },
    crutch: { categories: ['health'], tags: ['muleta', 'lesión', 'apoyo', 'crutch'], draw: ({ s }) => {
      s('M7.5 3h9'); s('M9 3l2.3 12h1.4L15 3'); s('M10 9.5h4'); s('M12 15v6.5');
    } },
    'bathroom-scale': { categories: ['health'], also: ['sports'], tags: ['báscula', 'peso', 'balanza', 'weight'], draw: ({ rect, s }) => {
      rect(3, 3, 18, 18, 4); s('M7 11a5 5 0 0 1 10 0z'); s('M12 11l1.8-2.6');
    } },
    yoga: { categories: ['health', 'sports'], tags: ['yoga', 'postura', 'estiramiento', 'fitness'], draw: ({ s, dot }) => {
      dot(12, 4, 2); s('M5.5 3.5 12 8.5l6.5-5'); s('M12 8.5V14'); s('M12 14v7.5'); s('M12 14l4.5 2.5-4.5 2.5');
    } },
    meditation: { categories: ['health'], tags: ['meditación', 'calma', 'mindfulness', 'zen'], draw: ({ s, dot }) => {
      dot(12, 4.5, 2.25); s('M12 9v5'); s('M12 9.5 8.5 12.5 5.5 14'); s('M12 9.5l3.5 3 3 1.5');
      s('M3 18.5c1.5-2 4.5-3 9-3s7.5 1 9 3c-1 1.5-3 2-9 2s-8-.5-9-2z');
    } },
    sleep: { categories: ['health'], tags: ['dormir', 'sueño', 'descanso', 'zzz'], draw: ({ s }) => {
      s('M3 11h7l-7 8h7'); s('M13 4h5l-5 6h5'); s('M15.5 14.5h5l-5 5h5');
    } },
    prescription: { categories: ['health'], tags: ['receta', 'prescripción', 'rx', 'farmacia'], draw: ({ s }) => {
      s('M6 20.5v-17h5a3.5 3.5 0 0 1 0 7H6'); s('M10 10.5l8.5 10'); s('M18.5 13.5l-6 7');
    } },
    'mortar-pestle': { categories: ['health'], tags: ['mortero', 'farmacia', 'botica', 'pharmacy'], draw: ({ s }) => {
      s('M14 10l5.5-7'); s('M3.5 10h17a8.5 8.5 0 0 1-17 0z'); s('M9.5 18.2l-.7 3.3h6.4l-.7-3.3');
    } },
    footprints: { categories: ['health', 'sports'], tags: ['huellas', 'pasos', 'caminar', 'steps'], draw: ({ fill }) => {
      fill(ellipse(7.5, 7.5, 3.25, 4.75)); fill(ellipse(7.5, 15, 2.5, 1.75));
      fill(ellipse(16.5, 12.5, 3.25, 4.75)); fill(ellipse(16.5, 20, 2.5, 1.75));
    } },
    'awareness-ribbon': { categories: ['health'], also: ['celebration'], tags: ['lazo', 'cinta', 'conciencia', 'ribbon'], draw: ({ s }) => {
      s('M9.4 7.5A3 3 0 1 1 14.6 7.5C14 10 11 14 6.5 20.5'); s('M9.4 7.5C10 10 13 14 17.5 20.5');
    } },
    'iv-drip': { categories: ['health'], tags: ['suero', 'gotero', 'hospital', 'iv'], draw: ({ s, rect }) => {
      s('M5.5 3.5V21'); s('M3 21h5'); s('M5.5 3.5h9'); s('M14.5 3.5v2'); rect(10, 5.5, 9, 9.5, 2.5); s('M14.5 15v6.5'); s('M12.5 9h4'); s('M12.5 11.5h4');
    } },

    // ================= DEPORTES =================
    'american-football': { tags: ['fútbol americano', 'rugby', 'balón', 'football'], draw: ({ s }) => {
      s(ellipse(12, 12, 10, 6, -45)); s('M9.5 14.5l5-5'); s('M9.8 12.2l2 2'); s('M12.2 9.8l2 2');
    } },
    baseball: { tags: ['béisbol', 'bate', 'pelota', 'baseball'], draw: ({ s, circle }) => {
      s('M16.94 3.94A2.2 2.2 0 0 1 20.06 7.06L11.07 14.07 9.93 12.93z'); s('M10.5 13.5l-5 5'); s('M4 17l3 3'); circle(17.5, 17.5, 3);
    } },
    volleyball: { tags: ['voleibol', 'balón', 'playa', 'volleyball'], draw: ({ circle, s }) => {
      circle(12, 12, 9.5);
      for (const a of [0, 120, 240]) {
        const P = (x, y) => rot([x, y], a).join(' ');
        s(`M${P(12, 12)}C${P(15.5, 9.5)} ${P(16, 5.5)} ${P(14.5, 2.8)}`);
      }
    } },
    golf: { tags: ['golf', 'hoyo', 'bandera', 'green'], draw: ({ s, circle }) => {
      s('M8 19.5V3'); s('M8 3.5l8 3-8 3'); s('M3.5 19.5c0 1.1 2 2 4.5 2s4.5-.9 4.5-2-2-2-4.5-2-4.5.9-4.5 2z'); circle(17.5, 17.5, 2.5);
    } },
    bowling: { tags: ['bolos', 'boliche', 'bola', 'bowling'], draw: ({ s, circle, cutDisc, dot }) => {
      s('M17.5 2.5c-1.2 0-1.8 1-1.8 2.4 0 1 .5 2 .5 3 0 1.5-1.7 3-1.7 6 0 3 1 5 1.5 7.6h3c.5-2.6 1.5-4.6 1.5-7.6s-1.7-4.5-1.7-6c0-1 .5-2 .5-3 0-1.4-.6-2.4-1.8-2.4z');
      cutDisc(8, 15.5, 7.3); circle(8, 15.5, 5.5); dot(6.3, 13.6, 1); dot(9.5, 13.3, 1); dot(8.6, 16.4, 1);
    } },
    hockey: { tags: ['hockey', 'palo', 'disco', 'puck'], draw: ({ s }) => {
      s('M7.5 2.5l6.6 15.6a1.5 1.5 0 0 0 1.4.9H21');
      s('M2.5 17.5c0-1 2-1.8 4.25-1.8S11 16.5 11 17.5V19c0 1-2 1.8-4.25 1.8S2.5 20 2.5 19z');
    } },
    'ping-pong': { tags: ['ping pong', 'tenis de mesa', 'pala', 'table tennis'], draw: ({ s, disc }) => {
      s('M14 15.7V20a1.5 1.5 0 0 1-1.5 1.5h-1A1.5 1.5 0 0 1 10 20v-4.3A7 7 0 1 1 14 15.7z'); disc(19.5, 19.5, 1.9);
    } },
    'boxing-glove': { tags: ['boxeo', 'guante', 'pelea', 'boxing'], draw: ({ s, rect }) => {
      s('M7 17.5c-1.6-1.2-2.5-3.2-2.5-6V9A6.5 6.5 0 0 1 11 2.5h3A5.5 5.5 0 0 1 19.5 8v4.5c0 2.2-.8 3.8-2.5 5z');
      rect(7, 17.5, 10, 4, 1); s('M4.6 11h3.4a2.5 2.5 0 0 1 2.5 2.5v.5');
    } },
    'running-shoe': { tags: ['zapatilla', 'correr', 'deportiva', 'sneaker'], draw: ({ s }) => {
      s('M2.5 19V6.5l4 .5c.8 1.8 2.3 2.8 4.5 2.8l7.3 3A4 4 0 0 1 21.5 16.5V18a1 1 0 0 1-1 1z'); s('M2.5 15.5h19'); s('M10.5 9.8l1-2'); s('M13.5 11l1-2');
    } },
    swimming: { tags: ['natación', 'nadar', 'piscina', 'swim'], draw: ({ s, dot }) => {
      dot(17.5, 8, 2.25); s('M3.5 12.5 9.5 8l4.5 4'); s(wave(2, 22, 16.5)); s(wave(2, 22, 20.5));
    } },
    surfboard: { tags: ['surf', 'tabla', 'playa', 'surfboard'], draw: ({ s }) => {
      s('M20 4C13 4.5 6.5 9 4.2 16.5a2.6 2.6 0 0 0 3.3 3.3C15 17.5 19.5 11 20 4z'); s('M7.5 16.5l8.5-8.5');
    } },
    skateboard: { tags: ['monopatín', 'patineta', 'skate', 'skateboard'], draw: ({ s, circle }) => {
      s('M2.5 10.5c1 1 2 1.5 3.5 1.5h12c1.5 0 2.5-.5 3.5-1.5'); s('M7 12v1.5'); s('M17 12v1.5'); circle(7, 16.5, 2); circle(17, 16.5, 2);
    } },
    podium: { tags: ['podio', 'ganadores', 'ranking', 'podium'], draw: ({ s }) => {
      s('M2.5 21v-7h6v7'); s('M8.5 21V8.5h7V21'); s('M15.5 21v-5h6v5'); s('M2 21h20'); s('M11.2 12.5l1-1v5');
    } },
    'medal-star': { tags: ['medalla', 'estrella', 'campeón', 'medal'], draw: ({ circle, s, fill }) => {
      circle(12, 15, 5.5); s('M8.5 10.7 5 2.5h4l3 6'); s('M15.5 10.7 19 2.5h-4l-1.5 3'); fill(star(12, 15.3, 3, 1.35));
    } },
    whistle: { tags: ['silbato', 'árbitro', 'pito', 'whistle'], draw: ({ s, dot }) => {
      s('M8.5 7H21.5v4.5H14V12.5A5.5 5.5 0 1 1 8.5 7z'); dot(8.5, 12.5, 1.5); s('M4 8.5 2.5 6');
    } },
    kettlebell: { tags: ['pesa rusa', 'kettlebell', 'gimnasio', 'fuerza'], draw: ({ s }) => {
      s('M8.5 10.5 8 8a3.5 3.5 0 0 1 3.4-4.5h1.2A3.5 3.5 0 0 1 16 8l-.5 2.5');
      s('M7 10.5h10a6.5 6.5 0 0 1 1.7 8.7L17.5 21h-11l-1.2-1.8A6.5 6.5 0 0 1 7 10.5z');
    } },
    barbell: { tags: ['barra', 'halterofilia', 'pesas', 'barbell'], draw: ({ s, rect }) => {
      s('M2 12h3'); s('M8 12h8'); s('M19 12h3'); rect(5, 5, 3, 14, 1.5); rect(16, 5, 3, 14, 1.5);
    } },
    'target-arrow': { tags: ['tiro con arco', 'diana', 'flecha', 'archery'], draw: ({ circle, s, cutS }) => {
      circle(10, 14, 8); circle(10, 14, 4); cutS('M10 14 20 4', 4); s('M10 14 20 4'); s('M17 3v4h4');
    } },
    shuttlecock: { tags: ['bádminton', 'volante', 'pluma', 'badminton'], draw: ({ s }) => {
      s('M9.5 16.5 6.5 3h11l-3 13.5'); s('M10.5 3l.8 13.5'); s('M13.5 3l-.8 13.5'); s('M8 10h8'); s('M9.5 16.5h5v1.5a2.5 2.5 0 0 1-5 0z');
    } },
    'goal-net': { tags: ['portería', 'arco', 'gol', 'goal'], draw: ({ s }) => {
      s('M2.5 20V5h19v15'); s('M7.25 5v15'); s('M12 5v15'); s('M16.75 5v15'); s('M2.5 10h19'); s('M2.5 15h19');
    } },
    'sports-jersey': { tags: ['camiseta', 'equipo', 'uniforme', 'jersey'], draw: ({ s }) => {
      s('M8 3 3 5.5l1.5 5 2.5-1V21h10V9.5l2.5 1 1.5-5L16 3c-.5 1.5-2 2.5-4 2.5S8.5 4.5 8 3z'); s('M10 10.5h4l-2.5 6.5');
    } },
    'ice-skate': { tags: ['patín', 'patinaje', 'hielo', 'skate'], draw: ({ s }) => {
      s('M6 3h5v6l5.5 2.3a2.5 2.5 0 0 1 1.5 2.3V16H6z'); s('M8.5 16v4'); s('M15.5 16v4'); s('M4 20h14.5a2 2 0 0 0 2-2');
    } },
    'trophy-star': { tags: ['trofeo', 'campeón', 'estrella', 'trophy'], draw: ({ s, fill }) => {
      s('M7 3h10v6a5 5 0 0 1-10 0z'); s('M7 5H4.5a.5.5 0 0 0-.5.5V7a4 4 0 0 0 3.3 3.9'); s('M17 5h2.5a.5.5 0 0 1 .5.5V7a4 4 0 0 1-3.3 3.9');
      s('M12 14v3.5'); s('M8 21h8'); s('M9.5 21v-1a2.5 2.5 0 0 1 5 0v1'); fill(star(12, 8.2, 2.7, 1.2));
    } },

    // ================= JUEGOS =================
    'dice-one': { categories: ['games'], tags: ['dado', 'uno', 'azar', 'dice'], draw: (c) => { DIE(c); c.dot(12, 12, 1.6); } },
    'dice-two': { categories: ['games'], tags: ['dado', 'dos', 'azar', 'dice'], draw: (c) => { DIE(c); c.dot(8, 8, 1.5); c.dot(16, 16, 1.5); } },
    'dice-three': { categories: ['games'], tags: ['dado', 'tres', 'azar', 'dice'], draw: (c) => { DIE(c); c.dot(8, 8, 1.5); c.dot(12, 12, 1.5); c.dot(16, 16, 1.5); } },
    'dice-four': { categories: ['games'], tags: ['dado', 'cuatro', 'azar', 'dice'], draw: (c) => {
      DIE(c); for (const [x, y] of [[8, 8], [16, 8], [8, 16], [16, 16]]) c.dot(x, y, 1.5);
    } },
    'dice-six': { categories: ['games'], tags: ['dado', 'seis', 'azar', 'dice'], draw: (c) => {
      DIE(c); for (const y of [7.5, 12, 16.5]) { c.dot(8, y, 1.5); c.dot(16, y, 1.5); }
    } },
    dices: { categories: ['games'], tags: ['dados', 'casino', 'apuesta', 'dice'], draw: ({ rect, cutBox, dot }) => {
      rect(9.5, 2.5, 12, 12, 2.5); dot(18.3, 5.7, 1.3);
      cutBox(1.5, 8.5, 14, 14, 3.5); rect(2.5, 9.5, 12, 12, 2.5); dot(5.7, 12.7, 1.3); dot(8.5, 15.5, 1.3); dot(11.3, 18.3, 1.3);
    } },
    'chess-pawn': { categories: ['games'], tags: ['ajedrez', 'peón', 'pawn', 'chess'], draw: (c) => {
      c.circle(12, 5.25, 2.75); c.s('M9 11h6'); c.s('M10.5 11C10.5 13.5 9.5 16.5 8 18h8c-1.5-1.5-2.5-4.5-2.5-7'); BASE(c);
    } },
    'chess-rook': { categories: ['games'], tags: ['ajedrez', 'torre', 'rook', 'chess'], draw: (c) => {
      c.s('M6 3h2v2.5h3V3h2v2.5h3V3h2v5l-2 2v8H8v-8L6 8z'); BASE(c);
    } },
    'chess-knight': { categories: ['games'], tags: ['ajedrez', 'caballo', 'knight', 'chess'], draw: (c) => {
      c.s('M8 18c0-3.5 1.5-5 3-6.5l-3.5 1.5L5 11l4-6 1-2.5 1.5 2.5c4.5.5 7 4 7 8.5V18z'); c.dot(11.5, 8, 1); BASE(c);
    } },
    'chess-bishop': { categories: ['games'], tags: ['ajedrez', 'alfil', 'bishop', 'chess'], draw: (c) => {
      c.dot(12, 3, 1.25); c.s('M12 5.5c-2.2 1.8-3.5 3.6-3.5 5.5a3.5 3.5 0 0 0 7 0c0-1.9-1.3-3.7-3.5-5.5z'); c.s('M13.2 8.3l-1.6 2');
      c.s('M10 14.2 9 18h6l-1-3.8'); BASE(c);
    } },
    'chess-queen': { categories: ['games'], tags: ['ajedrez', 'reina', 'dama', 'chess'], draw: (c) => {
      c.s('M8 18 6 9l3.5 3L12 6.5l2.5 5.5 3.5-3-2 9z'); c.dot(6, 6.2, 1.25); c.dot(12, 3.5, 1.25); c.dot(18, 6.2, 1.25); BASE(c);
    } },
    'chess-king': { categories: ['games'], tags: ['ajedrez', 'rey', 'king', 'chess'], draw: (c) => {
      c.s('M12 2.5v4.5'); c.s('M10 4.5h4'); c.s('M8 18l-1.2-6.5C6.8 9.8 9 9 12 9s5.2.8 5.2 2.5L16 18'); c.s('M8.6 14.5h6.8'); BASE(c);
    } },
    'playing-cards': { categories: ['games'], tags: ['cartas', 'naipes', 'póker', 'cards'], draw: ({ rect, s, fill }) => {
      s('M8.5 5.5 4.6 6.6a1.5 1.5 0 0 0-1 1.9l3.6 12.3a1.5 1.5 0 0 0 1.9 1l5.4-1.6'); rect(8.5, 2.5, 12, 17, 2);
      fill('M14.5 15c-2-1.4-3.3-2.6-3.3-4a1.7 1.7 0 0 1 3.3-.6 1.7 1.7 0 0 1 3.3.6c0 1.4-1.3 2.6-3.3 4z');
    } },
    spade: { categories: ['games'], tags: ['picas', 'cartas', 'póker', 'spade'], draw: ({ s }) => {
      s('M12 3C9 6.5 4.5 9 4.5 13a3.8 3.8 0 0 0 6.5 2.6L10.3 20.5h3.4L13 15.6A3.8 3.8 0 0 0 19.5 13C19.5 9 15 6.5 12 3z');
    } },
    club: { categories: ['games'], tags: ['tréboles', 'cartas', 'póker', 'club'], draw: ({ s }) => { s(clubPath()); } },
    ghost: { categories: ['games'], also: ['celebration'], tags: ['fantasma', 'halloween', 'espíritu', 'ghost'], draw: ({ s, dot }) => {
      s('M5 21V10a7 7 0 0 1 14 0v11l-2.3-1.8-2.4 1.8-2.3-1.8-2.3 1.8-2.4-1.8z'); dot(9.5, 10, 1.25); dot(14.5, 10, 1.25);
    } },
    sword: { categories: ['games'], tags: ['espada', 'arma', 'rpg', 'sword'], draw: ({ s, dot }) => {
      s('M21 3l-1 4.5-9 9-3.5-3.5 9-9z'); s('M4.5 10l9.5 9.5'); s('M9.25 14.75 5.5 18.5'); dot(4.3, 19.7, 1.5);
    } },
    potion: { categories: ['games'], tags: ['poción', 'elixir', 'magia', 'potion'], draw: ({ s, dot }) => {
      s('M9.5 2.5h5'); s('M10.5 2.5v5.3A6.5 6.5 0 1 0 13.5 7.8V2.5'); s('M6 14c2-1 4 1 6 0s4-1 6 0'); dot(11, 17.5, 1); dot(14, 16.5, 0.8);
    } },
    'treasure-chest': { categories: ['games'], tags: ['cofre', 'tesoro', 'botín', 'chest'], draw: ({ s, rect }) => {
      s('M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'); s('M3 11V8.5A4.5 4.5 0 0 1 7.5 4h9A4.5 4.5 0 0 1 21 8.5V11'); rect(10, 9, 4, 5, 1);
    } },
    domino: { categories: ['games'], tags: ['dominó', 'ficha', 'juego de mesa', 'domino'], draw: ({ rect, s, dot }) => {
      rect(6.5, 2, 11, 20, 2.5); s('M6.5 12h11'); dot(12, 7, 1.4); dot(9.5, 14.75, 1.3); dot(14.5, 19.25, 1.3);
    } },
    'poker-chip': { categories: ['games'], tags: ['ficha', 'casino', 'apuesta', 'poker chip'], draw: ({ circle, s }) => {
      circle(12, 12, 9.5); circle(12, 12, 4.5); rays(12, 12, 7, 9.5, 8, 22.5).forEach((d) => s(d));
    } },
    'gamepad-retro': { categories: ['games'], tags: ['mando retro', 'consola', 'clásico', 'retro'], draw: ({ rect, s, dot }) => {
      rect(2, 6.5, 20, 11, 2); s('M7 9.5v5'); s('M4.5 12h5'); dot(15, 13.25, 1.4); dot(18.25, 10.75, 1.4);
    } },
    'arcade-machine': { categories: ['games'], tags: ['arcade', 'máquina', 'recreativa', 'retro'], draw: ({ s, rect, dot }) => {
      s('M5.5 21.5V14l1.5-1.5V4a1.5 1.5 0 0 1 1.5-1.5h7A1.5 1.5 0 0 1 17 4v8.5l1.5 1.5v7.5'); rect(9, 5, 6, 5, 1); s('M5.5 14h13');
      dot(10, 17.5, 1.1); dot(14, 17.5, 1.1);
    } },
    bomb: { categories: ['games'], tags: ['bomba', 'explosivo', 'boom', 'bomb'], draw: ({ circle, s }) => {
      circle(10, 14, 7); s('M14.5 8.5 16.5 6.5'); s('M16.5 6.5c.5-1.5 1.5-2.5 3-2.5'); s('M20.5 2v1'); s('M22 5.5h-1');
    } },
    meeple: { categories: ['games'], tags: ['juego de mesa', 'ficha', 'peón', 'meeple'], draw: ({ s }) => {
      s('M12 2.5a3 3 0 0 0-3 3c0 .8.3 1.5.8 2C6 8 3 9 3 11c0 1.3 2 1.5 4.5 2L5 20a1 1 0 0 0 1 1.5h3.5L12 17l2.5 4.5H18a1 1 0 0 0 1-1.5l-2.5-7c2.5-.5 4.5-.7 4.5-2 0-2-3-3-6.8-3.5.5-.5.8-1.2.8-2a3 3 0 0 0-3-3z');
    } },
    skull: { categories: ['games'], also: ['celebration'], tags: ['calavera', 'peligro', 'halloween', 'skull'], draw: ({ s, circle }) => {
      s('M8 21v-3.5a1 1 0 0 0-.6-.9C4.8 15.3 3.5 13 3.5 10a8.5 8.5 0 0 1 17 0c0 3-1.3 5.3-3.9 6.6a1 1 0 0 0-.6.9V21z');
      circle(8.5, 11, 2); circle(15.5, 11, 2); s('M12 21v-2.5');
    } },

    // ================= EDUCACIÓN =================
    books: { categories: ['education'], tags: ['libros', 'pila', 'estudiar', 'books'], draw: ({ rect, s }) => {
      s('M3 17.5a2 2 0 0 1 2-2h15v5.5H5a2 2 0 0 1-2-2z'); s('M20 18.25h-9'); s('M20 10h-13a2 2 0 0 0-2 2v1.5a2 2 0 0 0 2 2'); s('M7 12.75h13'); s('M3.5 10V6.5a2 2 0 0 1 2-2H18v5.5'); s('M3.5 7.25h11');
    } },
    'set-square': { categories: ['education'], tags: ['escuadra', 'geometría', 'dibujo técnico', 'set square'], draw: ({ s }) => {
      s('M3.5 3.5v17h17z'); s('M7.5 11.5v5h5z'); s('M3.5 8h2'); s('M3.5 12h2'); s('M3.5 16h2');
    } },
    protractor: { categories: ['education'], tags: ['transportador', 'ángulo', 'geometría', 'protractor'], draw: ({ s }) => {
      s('M2.5 18a9.5 9.5 0 0 1 19 0z'); s('M8.5 18a3.5 3.5 0 0 1 7 0');
      for (const a of [-60, -30, 0, 30, 60]) s('M' + pt(12, 18, 6.3, a).join(' ') + 'L' + pt(12, 18, 8.5, a).join(' '));
    } },
    'drawing-compass': { categories: ['education'], tags: ['compás', 'geometría', 'dibujo', 'compass'], draw: ({ s, circle }) => {
      s('M12 2.5v1.5'); circle(12, 6, 2); s('M11 7.8 5.5 21'); s('M13 7.8l5.5 13.2'); s('M4.5 14.5c4.5 3 10.5 3 15 0');
    } },
    abacus: { categories: ['education'], tags: ['ábaco', 'contar', 'matemáticas', 'abacus'], draw: ({ s, fill }) => {
      s('M4 2.5v19'); s('M20 2.5v19'); s('M2.5 21.5h3'); s('M18.5 21.5h3');
      for (const y of [6.5, 12, 17.5]) s(`M4 ${y}h16`);
      for (const [x, y] of [[6, 6.5], [9.5, 6.5], [6, 12], [15.5, 12], [12, 17.5], [15.5, 17.5]]) fill(ellipse(x + 1.2, y, 1.8, 2.4));
    } },
    certificate: { categories: ['education'], tags: ['certificado', 'diploma', 'título', 'certificate'], draw: ({ rect, s, circle, cutDisc }) => {
      rect(2.5, 3.5, 19, 14, 2); s('M6.5 7.5h11'); s('M6.5 11h5'); cutDisc(16, 14.5, 4.8); circle(16, 14.5, 2.8);
      s('M14.5 16.9l-.7 4.6 2.2-1.2 2.2 1.2-.7-4.6');
    } },
    'exam-grade': { categories: ['education'], tags: ['examen', 'nota', 'calificación', 'exam'], draw: ({ rect, s }) => {
      rect(3, 2.5, 18, 19, 2); s('M6.5 16.5 9.5 8l3 8.5'); s('M7.7 13.5h3.6'); s('M16 9v4.5'); s('M13.75 11.25h4.5');
    } },
    diploma: { categories: ['education'], also: ['celebration'], tags: ['diploma', 'graduación', 'pergamino', 'diploma'], draw: ({ s }) => {
      s('M5 5h14a3 3 0 0 1 0 6H5a3 3 0 0 1 0-6z'); s('M5 5a3 3 0 0 1 0 6'); s('M10.5 5v6'); s('M13.5 5v6'); s('M10.5 11 9 19l3-1.8 3 1.8-1.5-8');
    } },
    'lightbulb-idea': { categories: ['education'], tags: ['idea', 'bombilla', 'creatividad', 'lightbulb'], draw: ({ s }) => {
      s('M9.5 17c0-1.4-.5-2-1.4-3a4.5 4.5 0 1 1 7.8 0c-.9 1-1.4 1.6-1.4 3z'); s('M10 20.5h4');
      for (const a of [-90, -45, 0, 45, 90]) s('M' + pt(12, 11.5, 7.2, a).join(' ') + 'L' + pt(12, 11.5, 9.2, a).join(' '));
    } },
    'globe-stand': { categories: ['education'], tags: ['globo terráqueo', 'geografía', 'mundo', 'globe'], draw: ({ circle, s }) => {
      circle(11, 9.5, 6); s('M5 9.5h12'); s(ellipse(11, 9.5, 2.5, 6).replace(/Z$/, '')); s('M17 3.5A8.5 8.5 0 0 1 11 18'); s('M11 18v3'); s('M7 21.5h8');
    } },
    chalkboard: { categories: ['education'], tags: ['pizarra', 'clase', 'profesor', 'chalkboard'], draw: ({ rect, s }) => {
      rect(2.5, 3, 19, 13.5, 1.5); s('M7 16.5 5.5 21'); s('M17 16.5l1.5 4.5'); s('M6 13l2.5-6.5 2.5 6.5'); s('M7 11h3'); s('M14 8h4'); s('M14 11.5h3');
    } },

    // ================= SEGURIDAD =================
    'lock-keyhole': { categories: ['security'], tags: ['candado', 'cerradura', 'bloqueado', 'lock'], draw: (c) => { LOCK(c); c.dot(12, 15, 1.5); c.s('M12 15.5v2.5'); } },
    'lock-check': { categories: ['security'], tags: ['candado', 'seguro', 'verificado', 'lock'], draw: (c) => { LOCK(c); c.s('M9 16l2 2 4-4'); } },
    'lock-round': { categories: ['security'], tags: ['candado', 'cerrojo', 'proteger', 'padlock'], draw: ({ circle, s, dot }) => {
      s('M8 11.3V8a4 4 0 0 1 8 0v3.3'); circle(12, 15.5, 6); dot(12, 15.5, 1.5);
    } },
    'key-skeleton': { categories: ['security'], tags: ['llave antigua', 'llave', 'acceso', 'key'], draw: ({ circle, s }) => {
      circle(12, 6, 3.5); s('M12 9.5v12'); s('M12 16h3'); s('M12 19.5h3');
    } },
    keyhole: { categories: ['security'], tags: ['cerradura', 'ojo de cerradura', 'acceso', 'keyhole'], draw: ({ circle, fill }) => {
      circle(12, 12, 9.5); fill('M12 6.5a2.6 2.6 0 0 0-1.4 4.8L9.8 17h4.4l-.8-5.7A2.6 2.6 0 0 0 12 6.5z');
    } },
    'two-factor-auth': { categories: ['security'], tags: ['2fa', 'verificación', 'autenticación', 'two factor'], draw: ({ rect, s }) => {
      rect(5.5, 2, 13, 20, 2.5); rect(9, 11, 6, 4.5, 1); s('M10.5 11V9.5a1.5 1.5 0 0 1 3 0V11'); s('M10.5 18.5h3');
    } },
    'shield-lock': { categories: ['security'], tags: ['escudo', 'candado', 'protección', 'shield lock'], draw: ({ s, rect }) => {
      s(SHIELD); rect(9, 11, 6, 5, 1); s('M10.25 11V9.5a1.75 1.75 0 0 1 3.5 0V11');
    } },
    'shield-user': { categories: ['security'], tags: ['escudo', 'usuario', 'cuenta protegida', 'user shield'], draw: ({ s, circle }) => {
      s(SHIELD); circle(12, 9.5, 2.25); s('M8 16.5a4 4 0 0 1 8 0');
    } },
    'shield-x': { categories: ['security'], tags: ['escudo', 'bloqueado', 'amenaza', 'shield x'], draw: ({ s }) => {
      s(SHIELD); s('M9.5 9.5l5 5'); s('M14.5 9.5l-5 5');
    } },
    'shield-half': { categories: ['security'], tags: ['escudo', 'protección parcial', 'seguridad', 'shield'], draw: ({ s, fill }) => {
      s(SHIELD); fill('M12 2.5v19c4.3-1.8 7.5-5.4 7.5-10v-6z');
    } },
    'scan-eye': { categories: ['security'], tags: ['escáner de retina', 'iris', 'biometría', 'eye scan'], draw: (c) => {
      CORNERS(c); c.s('M6 12c1.5-2.8 3.5-4 6-4s4.5 1.2 6 4c-1.5 2.8-3.5 4-6 4s-4.5-1.2-6-4z'); c.dot(12, 12, 1.6);
    } },
    'sheriff-badge': { categories: ['security'], tags: ['placa', 'policía', 'sheriff', 'badge'], draw: ({ s, circle }) => {
      s(star(12, 12, 9.5, 5.2, 6)); circle(12, 12, 2.2);
    } },
    handcuffs: { categories: ['security'], tags: ['esposas', 'policía', 'arresto', 'handcuffs'], draw: ({ circle, s }) => {
      circle(6.5, 15.5, 4.5); circle(17.5, 15.5, 4.5); s('M6.5 11V8.5a1.5 1.5 0 0 1 1.5-1.5h1.5'); s('M17.5 11V8.5A1.5 1.5 0 0 0 16 7h-1.5');
      circle(12, 7, 1.6);
    } },
    incognito: { categories: ['security'], tags: ['incógnito', 'privado', 'espía', 'incognito'], draw: ({ s, circle }) => {
      s('M2.5 11h19'); s('M5.5 11 7.2 4.6A1.5 1.5 0 0 1 8.7 3.5h6.6a1.5 1.5 0 0 1 1.5 1.1L18.5 11'); circle(7.5, 16.5, 3); circle(16.5, 16.5, 3);
      s('M10.5 16.5a1.5 1.5 0 0 1 3 0');
    } },
    firewall: { categories: ['security'], tags: ['cortafuegos', 'red', 'protección', 'firewall'], draw: ({ rect, s }) => {
      s('M12 2c2 2 3 3.4 3 4.8a3 3 0 0 1-6 0C9 5.4 10 4 12 2z'); rect(2.5, 12, 19, 9.5, 1); s('M2.5 16.75h19'); s('M8 12v4.75'); s('M16 12v4.75'); s('M12 16.75v4.75');
    } },
    'fire-extinguisher': { categories: ['security'], tags: ['extintor', 'incendio', 'emergencia', 'extinguisher'], draw: ({ s }) => {
      s('M8 21.5v-11a4 4 0 0 1 8 0v11z'); s('M12 6.5v-3'); s('M9 3.5h6l3 2'); s('M8 6.5c-2 0-3.5 1.5-3.5 3.5v3'); s('M8 14.5h8');
    } },

    // ================= CELEBRACIONES =================
    'party-popper': { categories: ['celebration'], tags: ['fiesta', 'cotillón', 'celebrar', 'party'], draw: ({ s, dot }) => {
      s('M3 21l4.5-12.5 8 8z'); s('M6 12.7l5.3 5.3'); s('M11 6.5c1-1.5 0-3 1-4.5'); s('M17.5 13c1.5-1 3-.5 4.5-1.5'); s('M15 9l4.5-4.5');
      dot(15.5, 3.5, 1.2); dot(20.5, 8, 1.2); dot(21, 16, 1.2);
    } },
    balloon: { categories: ['celebration'], tags: ['globo', 'cumpleaños', 'fiesta', 'balloon'], draw: ({ s }) => {
      s('M12 16c-3.5 0-6-3-6-6.5a6 6 0 0 1 12 0C18 13 15.5 16 12 16z'); s('M10.8 17.6 12 16l1.2 1.6z'); s('M12 17.6c-1 1.5 1 2.5 0 4');
    } },
    balloons: { categories: ['celebration'], tags: ['globos', 'fiesta', 'cumpleaños', 'balloons'], draw: ({ s, cut }) => {
      s(ellipse(15.5, 7.5, 4.5, 5.5)); s('M15.5 13 12 21.5');
      cut(ellipse(8.5, 9.5, 6.5, 7.5)); s(ellipse(8.5, 9.5, 4.5, 5.5)); s('M8.5 15 12 21.5');
    } },
    confetti: { categories: ['celebration'], tags: ['confeti', 'fiesta', 'celebración', 'confetti'], draw: ({ s, dot }) => {
      s('M4 4.5l2.5 1'); s('M12 3v2.5'); s('M18.5 5l1.5-2'); s('M9 10c1-1 2-.5 3-1.5'); s('M16 10.5l3 .5'); s('M3.5 13l2 1.5');
      s('M11 15.5l-1.5 2'); s('M15.5 16c1 1 1 2 2 3'); s('M5 20.5l2.5-.5'); dot(8, 6.5, 1.1); dot(15, 7, 1.1); dot(20, 14.5, 1.1); dot(13, 12.5, 1.1); dot(6.5, 17, 1.1); dot(13, 20.5, 1.1);
    } },
    fireworks: { categories: ['celebration'], tags: ['fuegos artificiales', 'año nuevo', 'celebración', 'fireworks'], draw: ({ s, dot }) => {
      rays(9.5, 9.5, 3, 7, 8).forEach((d) => s(d)); dot(9.5, 9.5, 1.2); rays(18, 18, 1.6, 3.6, 6).forEach((d) => s(d, 1.6));
    } },
    'christmas-tree': { categories: ['celebration'], tags: ['árbol de navidad', 'navidad', 'pino', 'christmas'], draw: ({ s }) => {
      s('M12 2.5l5 6h-2.5l4.5 6h-3l4 5.5H4L8 14.5H5l4.5-6H7z'); s('M12 20v2');
    } },
    'jack-o-lantern': { categories: ['celebration'], tags: ['calabaza', 'halloween', 'linterna', 'pumpkin'], draw: ({ s, fill }) => {
      s(ellipse(12, 14, 9.5, 7)); s('M12 7V4.5c0-1 .5-1.5 1.5-2'); fill('M6.8 13.2 9 10l2 3.2z'); fill('M13 13.2 15 10l2.2 3.2z');
      s('M7 16l2 1.5 1.5-1 1.5 1 1.5-1 1.5 1 2-1.5');
    } },
    candle: { categories: ['celebration'], tags: ['vela', 'luz', 'cumpleaños', 'candle'], draw: ({ s, rect }) => {
      s('M12 2.5c1.4 1.4 2 2.5 2 3.5a2 2 0 0 1-4 0c0-1 .6-2.1 2-3.5z'); s('M12 8v3'); rect(8.5, 11, 7, 10.5, 1.5); s('M8.5 14.5h3v1.5');
    } },
    ornament: { categories: ['celebration'], tags: ['bola de navidad', 'adorno', 'navidad', 'ornament'], draw: ({ circle, rect, s }) => {
      circle(12, 14, 7.5); rect(10, 4.5, 4, 2.5, 0.5); s('M11 4.5a1.2 1.2 0 0 1 2 0'); s('M4.6 13c2.5 1.6 4.9 1.6 7.4 0s4.9-1.6 7.4 0');
    } },
    snowman: { categories: ['celebration'], tags: ['muñeco de nieve', 'invierno', 'navidad', 'snowman'], draw: ({ circle, s, dot }) => {
      circle(12, 6.5, 3.5); circle(12, 16, 5.5); s('M6.5 13 3.5 11'); s('M17.5 13l3-2'); dot(12, 14.5, 1); dot(12, 17.5, 1);
    } },
    'party-hat': { categories: ['celebration'], tags: ['gorro de fiesta', 'cumpleaños', 'fiesta', 'party hat'], draw: ({ s, circle }) => {
      s('M12 5 5.5 20c4.3 1.7 8.7 1.7 13 0z'); circle(12, 3.5, 1.5); s('M9.6 10.5c1.6.5 3.2.5 4.8 0'); s('M7.8 15c2.8.8 5.6.8 8.4 0');
    } },
    cheers: { categories: ['celebration'], tags: ['brindis', 'copas', 'champán', 'cheers'], draw: ({ s }) => {
      for (const [x, d] of [[7.8, 14], [16.2, -14]]) {
        s(tpath(FLUTE, d, x, 20.5));
        s(tpath([['M', 0, -6], ['L', 0, 0]], d, x, 20.5)); s(tpath([['M', -2.3, 0], ['L', 2.3, 0]], d, x, 20.5));
      }
    } },
    rings: { categories: ['celebration'], tags: ['anillos', 'boda', 'compromiso', 'wedding'], draw: ({ circle, s }) => {
      s('M4 15a5 5 0 1 0 10 0 5 5 0 1 0-10 0'); s('M10 15a5 5 0 1 0 10 0 5 5 0 1 0-10 0'); s('M7 7.5 8 6h2l1 1.5-2 2z');
    } },
    bunting: { categories: ['celebration'], tags: ['banderines', 'guirnalda', 'fiesta', 'bunting'], draw: ({ s }) => {
      s('M2 5c6.5 3.5 13.5 3.5 20 0'); s('M4.5 6.4 6 12.5 8.5 7.6'); s('M10 8.2l2 6 2-6'); s('M15.5 7.6 18 12.5l1.5-6.1');
    } },
    'disco-ball': { categories: ['celebration'], tags: ['bola de discoteca', 'fiesta', 'baile', 'disco'], draw: ({ circle, s }) => {
      s('M12 2v3.5'); circle(12, 13.5, 8); s('M4.4 11h15.2'); s('M4.4 16h15.2'); s(ellipse(12, 13.5, 3.5, 8).replace(/Z$/, ''));
    } },
    'candy-cane': { categories: ['celebration'], tags: ['bastón de caramelo', 'navidad', 'dulce', 'candy cane'], draw: ({ s }) => {
      s('M7 21.5V8a5 5 0 0 1 10 0v2h-3.5V8a1.5 1.5 0 0 0-3 0v13.5z'); s('M7 14.5l3.5-2'); s('M7 19l3.5-2'); s('M7 10l3.5-2'); s('M13.5 7.3l3.4-1.6');
    } },
    'carnival-mask': { categories: ['celebration'], tags: ['antifaz', 'carnaval', 'máscara', 'mask'], draw: ({ s }) => {
      s('M2.5 8c3-1 6-1 9.5 1 3.5-2 6.5-2 9.5-1 0 5-2 8-5 8-2 0-3.5-2-4.5-2s-2.5 2-4.5 2c-3 0-5-3-5-8z');
      s(ellipse(7.5, 11, 2, 1.2, 10)); s(ellipse(16.5, 11, 2, 1.2, -10));
    } },
    'easter-egg': { categories: ['celebration'], tags: ['huevo de pascua', 'pascua', 'primavera', 'easter'], draw: ({ s }) => {
      s('M12 2.5c-4 0-7 6-7 11a7 7 0 0 0 14 0c0-5-3-11-7-11z'); s('M5.5 11l2.2 1.5 2.1-1.5 2.2 1.5 2.1-1.5 2.2 1.5 2.2-1.5'); s('M5.2 16h13.6');
    } },
  },
};

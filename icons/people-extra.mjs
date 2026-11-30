// Personas, comunicación, emociones y accesibilidad.
import { star, gear } from '../scripts/lib/geometry.mjs';

// ---------- utilidades ----------
const r3 = (n) => Math.round(n * 1000) / 1000;
// transforma un path con comandos ABSOLUTOS (M L H V A C Z): escala, rota, refleja y desplaza
const tf = (d, { sc = 1, rot = 0, dx = 0, dy = 0, cx = 12, cy = 12, flip = false } = {}) => {
  const a = (rot * Math.PI) / 180, co = Math.cos(a), si = Math.sin(a);
  const map = (x, y) => {
    let X = (flip ? 2 * cx - x : x) - cx, Y = y - cy;
    X *= sc; Y *= sc;
    return [r3(cx + X * co - Y * si + dx), r3(cy + X * si + Y * co + dy)];
  };
  let out = '', px = 0, py = 0, sx = 0, sy = 0;
  for (const [, cmd, args] of d.matchAll(/([MLHVACZ])([^MLHVACZ]*)/g)) {
    const n = (args.match(/-?\d*\.?\d+/g) || []).map(Number);
    if (cmd === 'Z') { out += 'Z'; px = sx; py = sy; continue; }
    if (cmd === 'H' || cmd === 'V') {
      for (const v of n) { if (cmd === 'H') px = v; else py = v; out += 'L' + map(px, py).join(' '); }
      continue;
    }
    const step = { M: 2, L: 2, C: 6, A: 7 }[cmd];
    for (let i = 0; i < n.length; i += step) {
      const g = n.slice(i, i + step);
      if (cmd === 'A') {
        const [rx, ry, xr, la, sw, x, y] = g;
        out += `A${r3(rx * sc)} ${r3(ry * sc)} ${r3(xr + rot)} ${la} ${flip ? 1 - sw : sw} ${map(x, y).join(' ')}`;
        px = x; py = y;
      } else if (cmd === 'C') {
        out += 'C' + [map(g[0], g[1]), map(g[2], g[3]), map(g[4], g[5])].map((p) => p.join(' ')).join(' ');
        px = g[4]; py = g[5];
      } else {
        out += (cmd === 'M' && i === 0 ? 'M' : 'L') + map(g[0], g[1]).join(' ');
        px = g[0]; py = g[1];
        if (cmd === 'M' && i === 0) { sx = px; sy = py; }
      }
    }
  }
  return out;
};

const HEART_ABS = 'M12 20.5C6.5 17 3 13.5 3 9.5A4.75 4.75 0 0 1 12 7A4.75 4.75 0 0 1 21 9.5C21 13.5 17.5 17 12 20.5Z';
// corazón centrado en (cx, cy) con escala sc (sc=1 ≈ 18 de ancho)
const heart = (cx, cy, sc) => tf(HEART_ABS, { sc, cx: 12, cy: 12.5, dx: cx - 12, dy: cy - 12.5 });

const HEAD = ({ circle, s }) => { circle(10, 8, 4); s('M2 21a8 8 0 0 1 16 0'); };
// usuario con distintivo abajo a la derecha (centro 18,17)
const USER_BADGE = (c) => { HEAD(c); c.cutDisc(18, 17, 5.5); };
const FACE = ({ circle }) => circle(12, 12, 9);
const EYES = ({ dot }) => { dot(9, 9.5); dot(15, 9.5); };

const SQUARE_BUBBLE = 'M21 15a2 2 0 0 1-2 2H7.5L3 21V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z';
const BUBBLE = 'M21 11.5a8.5 8.5 0 0 1-12.6 7.45L3 20.5l1.6-5A8.5 8.5 0 1 1 21 11.5z';
const PHONE = 'M21 16.4v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.6 5.2 2 2 0 0 1 4.6 3h3a2 2 0 0 1 2 1.7c.13 1 .37 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.6 10.8a16 16 0 0 0 4.6 4.6l1.2-1.2a2 2 0 0 1 2.1-.45c.9.33 1.8.57 2.8.7a2 2 0 0 1 1.7 2z';
const MAIL = ({ rect, s }) => { rect(2.5, 5, 19, 14, 2); s('M3 7l9 6 9-6'); };
const MAIL_BADGE = (c) => { MAIL(c); c.cutDisc(18.5, 17.5, 5.5); };
const PIN = 'M12 21.5s-7-6-7-11.5a7 7 0 0 1 14 0c0 5.5-7 11.5-7 11.5z';

// mano abierta (palma), comandos absolutos para poder transformarla
const HAND = 'M6.5 14.5V5.75A1.75 1.75 0 0 1 10 5.75V11M10 5.75V3.75A1.75 1.75 0 0 1 13.5 3.75V11M13.5 4.75A1.75 1.75 0 0 1 17 4.75V11.5M17 7.75A1.75 1.75 0 0 1 20.5 7.75V14A7.5 7.5 0 0 1 13 21.5H11.5A6.5 6.5 0 0 1 6 18.6L3.2 14.8A1.6 1.6 0 0 1 5.6 12.8L6.5 14.5';
const EAR = 'M6.5 9.5a5.5 5.5 0 0 1 11 0c0 3-1.8 4.3-2.8 5.6-.9 1.2-1 4.4-3.7 4.4a3 3 0 0 1-3-2.5';
const EAR_IN = 'M9.5 10a2.5 2.5 0 0 1 5 0c0 1.4-1.3 1.9-2 2.6';

const P = ['people'], E = ['emoji'], A11Y = ['accessibility'];

export default {
  category: 'people',
  icons: {
    // ---------- personas ----------
    'person-standing': { tags: ['persona', 'de pie', 'person'], draw: ({ circle, s }) => {
      circle(12, 4.5, 2.25); s('M9 21v-5.5H7.5V11A2.5 2.5 0 0 1 10 8.5h4a2.5 2.5 0 0 1 2.5 2.5v4.5H15V21'); s('M12 15v6');
    } },
    'person-dress': { tags: ['mujer', 'persona', 'woman'], draw: ({ circle, s }) => {
      circle(12, 4.5, 2.25); s('M10.6 8.5h2.8a1.5 1.5 0 0 1 1.4 1l2.4 6.5H6.8l2.4-6.5a1.5 1.5 0 0 1 1.4-1z'); s('M10.5 16v5'); s('M13.5 16v5');
    } },
    'person-walking': { tags: ['caminar', 'peatón', 'walk'], draw: ({ circle, s }) => {
      circle(13.5, 4.5, 2.25); s('M12.5 9l-1.5 6 3 2.5V21.5'); s('M11 15l-3 6.5'); s('M7 12.5l2-3.5 3.5 0 2.5 3 2.5.8');
    } },
    'person-arms-up': { tags: ['celebrar', 'éxito', 'persona', 'cheer'], draw: ({ circle, s }) => {
      circle(12, 5, 2.25); s('M4.5 3.5l2.8 5a2 2 0 0 0 1.8 1h5.8a2 2 0 0 0 1.8-1l2.8-5'); s('M9.5 10v11'); s('M14.5 10v11'); s('M9.5 15h5');
    } },
    'person-cane': { tags: ['anciano', 'mayor', 'bastón', 'elderly'], categories: [...P, ...A11Y], draw: ({ circle, s }) => {
      circle(10, 4.5, 2.25); s('M10 9l-1.5 5.5 2.5 2.5v4.5'); s('M8.5 14.5l-2.5 7'); s('M9.7 10l3 3h1.8'); s('M15.5 21.5v-9a1.5 1.5 0 0 1 3 0');
    } },
    child: { tags: ['niño', 'infancia', 'kid'], draw: ({ circle, s }) => {
      circle(12, 6.5, 3); s('M9.5 21v-3H8v-3a2.5 2.5 0 0 1 2.5-2.5h3A2.5 2.5 0 0 1 16 15v3h-1.5v3');
    } },
    family: { tags: ['familia', 'padres', 'family'], draw: ({ circle, s, cutDisc, cut }) => {
      circle(6.5, 6, 2.5); s('M2.5 19v-4.5a4 4 0 0 1 8 0'); circle(17.5, 6, 2.5); s('M21.5 19v-4.5a4 4 0 0 0-8 0');
      cutDisc(12, 13.5, 4); cut('M6.5 22v-3a5.5 5.5 0 0 1 11 0v3z');
      circle(12, 13.5, 2); s('M8.5 21.5v-1a3.5 3.5 0 0 1 7 0v1');
    } },
    restroom: { tags: ['aseos', 'baño', 'hombre y mujer', 'restroom'], draw: ({ circle, s }) => {
      circle(6.5, 4.5, 2); s('M5 21v-5H3.8v-4.5a2 2 0 0 1 2-2h1.4a2 2 0 0 1 2 2V16H8v5');
      circle(17.5, 4.5, 2); s('M16.6 9.5h1.8a1.3 1.3 0 0 1 1.2.9l1.9 5.6h-8l1.9-5.6a1.3 1.3 0 0 1 1.2-.9z'); s('M16 16v5'); s('M19 16v5');
    } },

    // ---------- usuarios ----------
    'user-search': { tags: ['buscar usuario', 'user search'], draw: (c) => { USER_BADGE(c); c.circle(17.5, 16.5, 2.75); c.s('M19.5 18.5l2 2'); } },
    'user-lock': { tags: ['usuario', 'bloqueado', 'privado'], draw: (c) => { USER_BADGE(c); c.rect(14.5, 16, 7, 5.5, 1); c.s('M16.2 16v-1.3a1.8 1.8 0 0 1 3.6 0V16'); } },
    'user-settings': { tags: ['ajustes de usuario', 'cuenta', 'user cog'], draw: (c) => { USER_BADGE(c); c.s(gear(18, 17, 4.3, 3.1, 6, 0.5)); } },
    'user-shield': { tags: ['usuario protegido', 'seguridad', 'admin'], draw: (c) => { USER_BADGE(c); c.s('M18 12.5l-3.5 1.4v2.8c0 2.2 1.5 3.8 3.5 4.8 2-1 3.5-2.6 3.5-4.8v-2.8z'); } },
    'user-edit': { tags: ['editar perfil', 'usuario', 'edit user'], draw: (c) => { USER_BADGE(c); c.s('M14.5 21.5v-2.6l4.8-4.8a1.5 1.5 0 0 1 2.1 2.1l-4.8 4.8z'); } },
    'user-question': { tags: ['usuario desconocido', 'ayuda', 'unknown'], draw: (c) => { USER_BADGE(c); c.s('M16 14.8a2 2 0 1 1 2.8 1.8c-.5.3-.8.7-.8 1.3'); c.dot(18, 20.5); } },
    'user-clock': { tags: ['usuario', 'pendiente', 'historial', 'pending'], draw: (c) => { USER_BADGE(c); c.circle(18, 17, 4); c.s('M18 15v2l1.3 1'); } },
    'user-heart': { tags: ['usuario favorito', 'seguidor', 'follower'], draw: (c) => { USER_BADGE(c); c.solid(heart(18, 17, 0.36), 1.5); } },
    'user-star': { tags: ['usuario destacado', 'vip', 'favorito'], draw: (c) => { USER_BADGE(c); c.solid(star(18, 17.3, 4.2, 1.9), 1.5); } },
    'user-crown': { tags: ['administrador', 'propietario', 'admin', 'owner'], draw: (c) => { HEAD(c); c.solid('M16.5 12.5l-1-5 2.5 1.8 2-3 2 3 .5-.5-.5 3.7z', 1.5); } },
    'user-off': { tags: ['usuario desactivado', 'sin usuario', 'user slash'], draw: ({ circle, s, cutS }) => {
      circle(12, 8, 4); s('M4 21a8 8 0 0 1 16 0'); cutS('M3 3l18 18', 5); s('M3 3l18 18');
    } },
    'user-square': { tags: ['avatar', 'perfil', 'foto de perfil'], draw: ({ rect, circle, s }) => {
      rect(3, 3, 18, 18, 3); circle(12, 10, 3); s('M7 20.5a5 5 0 0 1 10 0');
    } },
    'user-tie': { tags: ['ejecutivo', 'empleado', 'business'], draw: ({ circle, s, fill }) => {
      circle(12, 7, 4); s('M4 21v-.5a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v.5'); fill('M11 15h2l.8 1.2-.8 4.8h-2l-.8-4.8z');
    } },
    'user-student': { tags: ['estudiante', 'graduado', 'student'], draw: ({ circle, s, cut, solid }) => {
      circle(12, 10, 3.2); s('M5.5 22a6.5 6.5 0 0 1 13 0'); cut('M2.5 5.5 12 1.5l9.5 4-9.5 4z'); solid('M4 5.5l8-3.2 8 3.2-8 3.2z', 1.5); s('M20 6v4', 1.5);
    } },
    'user-headset': { tags: ['soporte', 'atención al cliente', 'agente', 'support'], draw: ({ circle, s, box }) => {
      circle(12, 9, 3); s('M4.5 22a7.5 7.5 0 0 1 15 0'); s('M5.5 10a6.5 6.5 0 0 1 13 0'); box(4, 8.5, 3, 5, 1.2); box(17, 8.5, 3, 5, 1.2); s('M18.5 13.5c0 1.5-1 2-2.5 2h-1.5', 1.5);
    } },
    'user-pin': { tags: ['ubicación de usuario', 'cerca de mí', 'location'], draw: ({ s, circle }) => { s(PIN); circle(12, 8.5, 2); s('M8.6 14.2a3.6 3.6 0 0 1 6.8 0'); } },
    'user-list': { tags: ['lista de usuarios', 'miembros', 'contactos'], draw: ({ circle, s }) => {
      circle(8, 8, 3.5); s('M1.5 20.5a6.5 6.5 0 0 1 13 0'); s('M17 7h5'); s('M17 11.5h5'); s('M18.5 16h3.5');
    } },
    'user-message': { tags: ['mensaje de usuario', 'hablar', 'chat'], also: ['communication'], draw: ({ circle, s }) => {
      circle(8.5, 11, 3.5); s('M2 21.5a6.5 6.5 0 0 1 13 0'); s('M14.5 2.5h6a1.5 1.5 0 0 1 1.5 1.5v4.5a1.5 1.5 0 0 1-1.5 1.5H17.5l-3 2.5z');
    } },
    'user-voice': { tags: ['voz', 'hablar', 'locutor', 'speak'], also: ['communication', 'accessibility'], draw: ({ circle, s }) => {
      circle(8.5, 8, 4); s('M1.5 21a7 7 0 0 1 14 0'); s('M14.5 4.5a6.5 6.5 0 0 1 0 7'); s('M17.5 2a10 10 0 0 1 0 12');
    } },
    'users-plus': { tags: ['añadir grupo', 'invitar', 'add team'], draw: ({ circle, s }) => {
      circle(8, 8, 3.5); s('M1.5 20a6.5 6.5 0 0 1 13 0'); s('M12.5 4.7a3.5 3.5 0 0 1 0 6.6'); s('M19 11v6'); s('M16 14h6');
    } },
    'users-group': { tags: ['comunidad', 'grupo', 'equipo', 'community'], also: ['social'], draw: ({ circle, s }) => {
      circle(4.5, 8.5, 2); s('M1.5 17.5a3.5 3.5 0 0 1 4.6-3.3'); circle(19.5, 8.5, 2); s('M22.5 17.5a3.5 3.5 0 0 0-4.6-3.3');
      circle(12, 7.5, 3); s('M6.5 20a5.5 5.5 0 0 1 11 0');
    } },
    'address-book': { tags: ['agenda', 'contactos', 'libreta', 'contacts'], categories: ['communication'], draw: ({ rect, circle, s }) => {
      rect(5, 2.5, 15, 19, 2); s('M3 7h3.5'); s('M3 12h3.5'); s('M3 17h3.5'); circle(12.5, 10, 2.5); s('M8.5 17a4 4 0 0 1 8 0');
    } },

    // ---------- bebés ----------
    'baby-stroller': { tags: ['carrito de bebé', 'cochecito', 'stroller'], draw: ({ s, circle }) => {
      s('M11 3.5a8.5 8.5 0 0 1 8.5 7.5H11z'); s('M3.5 11H20a5 5 0 0 1-5 5H8.5a5 5 0 0 1-5-5'); s('M3.5 11 2.5 8'); circle(7.5, 20, 1.5); circle(16, 20, 1.5);
    } },
    'baby-bottle': { tags: ['biberón', 'bebé', 'leche'], draw: ({ s, rect }) => {
      s('M10.5 6V4.5a1.5 1.5 0 0 1 3 0V6'); rect(8.5, 6, 7, 3, 1); s('M9 9l-1 2.5v8a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-8L15 9'); s('M8 14h2.5'); s('M8 17.5h2.5');
    } },
    pacifier: { tags: ['chupete', 'bebé', 'pacifier'], draw: ({ s, circle }) => {
      s('M10 8V5.5a2 2 0 0 1 4 0V8'); s('M4 11c0-2 3.5-3 8-3s8 1 8 3-3.5 3-8 3-8-1-8-3z'); circle(12, 18.5, 2.75);
    } },

    // ---------- género ----------
    'gender-male': { tags: ['masculino', 'hombre', 'male'], draw: ({ circle, s }) => { circle(10, 14, 6); s('M14.3 9.7 20.5 3.5'); s('M15 3.5h5.5V9'); } },
    'gender-female': { tags: ['femenino', 'mujer', 'female'], draw: ({ circle, s }) => { circle(12, 9, 6); s('M12 15v7'); s('M9 18.5h6'); } },
    'gender-transgender': { tags: ['transgénero', 'trans', 'transgender'], draw: ({ circle, s }) => {
      circle(12, 12.5, 4.5); s('M12 17v5'); s('M9.5 19.5h5'); s('M15.2 9.3 20 4.5'); s('M16.5 4H20.5v4'); s('M8.8 9.3 4 4.5'); s('M7.5 4H3.5v4'); s('M4.5 8 7 5.5');
    } },
    'gender-nonbinary': { tags: ['no binario', 'género', 'nonbinary'], draw: ({ circle, s }) => {
      circle(12, 15, 6); s('M12 9V2'); s('M9 3.5l6 3.5'); s('M15 3.5 9 7');
    } },

    // ---------- manos ----------
    hand: { tags: ['mano', 'palma', 'alto', 'stop'], draw: ({ s }) => s(HAND) },
    'hand-wave': { tags: ['saludar', 'hola', 'wave'], draw: ({ s }) => {
      s(tf(HAND, { sc: 0.85, rot: 18, dx: 0.5, dy: 1 })); s('M3.5 7.5a6 6 0 0 1 2.5-4'); s('M20.5 16.5a6 6 0 0 1-2.5 4');
    } },
    'hand-pointer': { tags: ['señalar', 'dedo', 'pointer'], draw: ({ s }) => {
      s('M7.5 14.5V4.5A1.5 1.5 0 0 1 10.5 4.5V11M10.5 10A1.5 1.5 0 0 1 13.5 10V11.5M13.5 10.5A1.5 1.5 0 0 1 16.5 10.5V12M16.5 11.5A1.5 1.5 0 0 1 19.5 11.5V15A6.5 6.5 0 0 1 13 21.5H11.5A6.5 6.5 0 0 1 6.4 19L3.7 15.1A1.6 1.6 0 0 1 6.3 13.2L7.5 14.5');
    } },
    'hand-peace': { tags: ['paz', 'victoria', 'peace'], draw: ({ s }) => {
      s(tf('M8 12V4.5A1.5 1.5 0 0 1 11 4.5V12', { rot: -12, cx: 9.5, cy: 12 }));
      s(tf('M12 12V4.5A1.5 1.5 0 0 1 15 4.5V12', { rot: 12, cx: 13.5, cy: 12 }));
      s('M7.7 12.5 7.5 14.5M15 11.5A1.5 1.5 0 0 1 18 11.5V15A6.5 6.5 0 0 1 11.5 21.5H11A6.5 6.5 0 0 1 5.9 19L3.7 15.6A1.6 1.6 0 0 1 6.3 13.7L7.5 14.5M11 15.5h3.5');
    } },
    'hand-fist': { tags: ['puño', 'fuerza', 'fist'], draw: ({ s }) => {
      s('M6 11V8.5a1.75 1.75 0 0 1 3.5 0V11M9.5 8a1.75 1.75 0 0 1 3.5 0v3M13 8.5a1.75 1.75 0 0 1 3.5 0V11M16.5 9.5a1.75 1.75 0 0 1 3.5 0V15a6.5 6.5 0 0 1-6.5 6.5h-2A6.5 6.5 0 0 1 5 15v-3.5a1.75 1.75 0 0 1 1.75-1.75H11a2 2 0 0 1 0 4H8.5');
    } },
    'hand-heart': { tags: ['cuidado', 'caridad', 'voluntariado', 'care'], also: ['social'], draw: ({ s, solid }) => {
      solid(heart(13.5, 7.2, 0.33), 1.5);
      s('M2.5 15.5h3l3.5 2h3.5a1.5 1.5 0 0 0 0-3H10'); s('M12.5 17.5l5-2.5a1.7 1.7 0 0 1 2 2.7l-5 3.8H5.5L2.5 21');
    } },

    // ---------- emoji ----------
    'face-neutral': { tags: ['neutral', 'indiferente', 'emoji'], categories: E, draw: (c) => { FACE(c); EYES(c); c.s('M9 15h6'); } },
    'face-happy': { tags: ['contento', 'alegre', 'emoji', 'happy'], categories: E, draw: (c) => {
      FACE(c); c.s('M7.5 10.5a1.75 1.75 0 0 1 3.5 0'); c.s('M13 10.5a1.75 1.75 0 0 1 3.5 0'); c.s('M8 14a4.5 4.5 0 0 0 8 0');
    } },
    'face-laugh': { tags: ['risa', 'carcajada', 'emoji', 'laugh'], categories: E, draw: (c) => {
      FACE(c); c.s('M7.5 9.5a1.75 1.75 0 0 1 3.5 0'); c.s('M13 9.5a1.75 1.75 0 0 1 3.5 0'); c.s('M7.5 13h9a4.5 4.5 0 0 1-9 0z');
    } },
    'face-grin': { tags: ['sonrisa amplia', 'emoji', 'grin'], categories: E, draw: (c) => { FACE(c); EYES(c); c.s('M7.5 13h9a4.5 4.5 0 0 1-9 0z'); } },
    'face-wink': { tags: ['guiño', 'emoji', 'wink'], categories: E, draw: (c) => { FACE(c); c.dot(9, 9.5); c.s('M13.5 9.5h3'); c.s('M8.5 14.5a4.5 4.5 0 0 0 7 0'); } },
    'face-love': { tags: ['enamorado', 'amor', 'emoji', 'love'], categories: E, draw: (c) => {
      FACE(c); c.fill(heart(8.8, 9.6, 0.25)); c.fill(heart(15.2, 9.6, 0.25)); c.s('M8.5 14.5a4.5 4.5 0 0 0 7 0');
    } },
    'face-kiss': { tags: ['beso', 'emoji', 'kiss'], categories: E, draw: (c) => {
      FACE(c); EYES(c); c.s('M11 12.5h.8a1.2 1.2 0 0 1 0 2.4h-.3M11.5 14.9h.3a1.2 1.2 0 0 1 0 2.4H11');
    } },
    'face-surprised': { tags: ['sorpresa', 'asombro', 'emoji', 'wow'], categories: E, draw: (c) => { FACE(c); EYES(c); c.circle(12, 15.5, 1.75); } },
    'face-angry': { tags: ['enfadado', 'ira', 'emoji', 'angry'], categories: E, draw: (c) => {
      FACE(c); c.s('M7.5 7.5l3 1.5'); c.s('M16.5 7.5l-3 1.5'); c.dot(9, 11.5); c.dot(15, 11.5); c.s('M9 16.5a4 4 0 0 1 6 0');
    } },
    'face-sad-tear': { tags: ['triste', 'lágrima', 'emoji', 'sad'], categories: E, draw: (c) => {
      FACE(c); EYES(c); c.s('M9.5 17a3.5 3.5 0 0 1 5 0'); c.fill('M16.5 12.2c.9 1.3 1.4 2 1.4 2.6a1.4 1.4 0 0 1-2.8 0c0-.6.5-1.3 1.4-2.6z');
    } },
    'face-cry': { tags: ['llorar', 'llanto', 'emoji', 'cry'], categories: E, draw: (c) => {
      FACE(c); c.s('M7.5 9.5h3'); c.s('M13.5 9.5h3'); c.s('M9 17a4 4 0 0 1 6 0');
      c.fill('M7.5 11.8c.9 1.3 1.4 2 1.4 2.6a1.4 1.4 0 0 1-2.8 0c0-.6.5-1.3 1.4-2.6z'); c.fill('M16.5 11.8c.9 1.3 1.4 2 1.4 2.6a1.4 1.4 0 0 1-2.8 0c0-.6.5-1.3 1.4-2.6z');
    } },
    'face-cool': { tags: ['gafas de sol', 'genial', 'emoji', 'cool'], categories: E, draw: (c) => {
      FACE(c); c.fill('M5.5 8.5h5.5v1.5a2.5 2.5 0 0 1-2.5 2.5h-.5A2.5 2.5 0 0 1 5.5 10z'); c.fill('M13 8.5h5.5V10a2.5 2.5 0 0 1-2.5 2.5h-.5A2.5 2.5 0 0 1 13 10z');
      c.s('M10.5 9h3', 1.5); c.s('M9 15.5a4 4 0 0 0 6 0');
    } },
    'face-tongue': { tags: ['lengua', 'broma', 'emoji', 'tongue'], categories: E, draw: (c) => {
      FACE(c); EYES(c); c.s('M8 13.5h8'); c.s('M10.5 13.5v1.5a1.5 1.5 0 0 0 3 0v-1.5');
    } },
    'face-confused': { tags: ['confundido', 'dudoso', 'emoji', 'confused'], categories: E, draw: (c) => {
      FACE(c); EYES(c); c.s('M8 16c1.3-1.2 2.7-1.2 4 0s2.7 1.2 4 0');
    } },
    'face-smirk': { tags: ['sonrisa pícara', 'ironía', 'emoji', 'smirk'], categories: E, draw: (c) => { FACE(c); EYES(c); c.s('M9.5 15.5c2 .6 4 0 5.5-1.8'); } },
    'face-grimace': { tags: ['mueca', 'incómodo', 'emoji', 'grimace'], categories: E, draw: (c) => {
      FACE(c); EYES(c); c.rect(7.5, 13, 9, 4, 2); c.s('M7.5 15h9', 1.5);
    } },
    'face-dizzy': { tags: ['mareado', 'aturdido', 'emoji', 'dizzy'], categories: E, draw: (c) => {
      FACE(c); c.s('M7.5 8l3 3'); c.s('M10.5 8l-3 3'); c.s('M13.5 8l3 3'); c.s('M16.5 8l-3 3'); c.circle(12, 15.5, 1.5);
    } },
    'face-sleep': { tags: ['dormido', 'sueño', 'emoji', 'sleepy'], categories: E, draw: (c) => {
      FACE(c); c.s('M7.5 10a1.75 1.75 0 0 0 3.5 0'); c.s('M13 10a1.75 1.75 0 0 0 3.5 0'); c.s('M10.5 15.5h3');
    } },
    'face-expressionless': { tags: ['inexpresivo', 'serio', 'emoji', 'blank'], categories: E, draw: (c) => {
      FACE(c); c.s('M7.5 10h3'); c.s('M13.5 10h3'); c.s('M9 15h6');
    } },
    'face-angel': { tags: ['ángel', 'inocente', 'emoji', 'angel'], categories: E, draw: (c) => {
      c.circle(12, 13.5, 8); c.cutS('M5.5 4.5c0-1 2.9-1.8 6.5-1.8s6.5.8 6.5 1.8-2.9 1.8-6.5 1.8-6.5-.8-6.5-1.8z', 4);
      c.s('M6 4.5c0-.9 2.7-1.6 6-1.6s6 .7 6 1.6-2.7 1.6-6 1.6-6-.7-6-1.6z'); c.dot(9, 11.5); c.dot(15, 11.5); c.s('M8.8 16a4 4 0 0 0 6.4 0');
    } },
    'face-smile-plus': { tags: ['añadir reacción', 'emoji', 'add reaction'], categories: [...E, 'social'], draw: (c) => {
      c.s('M20 13a8.5 8.5 0 1 1-8.5-8.5'); c.dot(8.5, 11); c.dot(14.5, 11); c.s('M8 15.5a4.5 4.5 0 0 0 7 0'); c.s('M19 2v6'); c.s('M16 5h6');
    } },

    // ---------- reacciones sociales ----------
    'heart-broken': { tags: ['corazón roto', 'desamor', 'heartbreak'], categories: ['social', 'emoji'], draw: ({ s }) => {
      s(HEART_ABS); s('M12 7l-1.8 4.2 3.3 2.3-1.5 4');
    } },
    hearts: { tags: ['corazones', 'amor', 'love'], categories: ['social', 'emoji'], draw: ({ s, cut, solid }) => {
      s(heart(9.5, 14, 0.72)); s(heart(17.8, 6.8, 0.4));
    } },

    // ---------- mensajes ----------
    'message-plus': { tags: ['nuevo mensaje', 'chat', 'new message'], categories: ['communication'], draw: ({ s }) => { s(SQUARE_BUBBLE); s('M12 6.5v7'); s('M8.5 10h7'); } },
    'message-check': { tags: ['mensaje leído', 'enviado', 'chat'], categories: ['communication'], draw: ({ s }) => { s(SQUARE_BUBBLE); s('M8.5 10l2.5 2.5 4.5-4.5'); } },
    'message-x': { tags: ['borrar mensaje', 'chat', 'delete message'], categories: ['communication'], draw: ({ s }) => { s(SQUARE_BUBBLE); s('M9.5 7.5l5 5'); s('M14.5 7.5l-5 5'); } },
    'message-heart': { tags: ['mensaje de amor', 'chat', 'like'], categories: ['communication', 'social'], draw: ({ s }) => { s(SQUARE_BUBBLE); s(heart(12, 10, 0.34), 1.75); } },
    'message-smile': { tags: ['chat', 'emoji', 'reacción'], categories: ['communication', 'emoji'], draw: ({ s, dot }) => { s(SQUARE_BUBBLE); dot(9.5, 8); dot(14.5, 8); s('M9 11.5a3.5 3.5 0 0 0 6 0'); } },
    'message-question': { tags: ['pregunta', 'ayuda', 'faq', 'chat'], categories: ['communication'], draw: ({ s, dot }) => {
      s(SQUARE_BUBBLE); s('M10 7.6a2 2 0 1 1 2.8 1.8c-.5.3-.8.7-.8 1.3'); dot(12, 13.4);
    } },
    'message-alert': { tags: ['aviso', 'mensaje importante', 'chat'], categories: ['communication'], draw: ({ s, dot }) => { s(SQUARE_BUBBLE); s('M12 6.5v4'); dot(12, 13.5); } },
    'message-text': { tags: ['comentario', 'texto', 'chat'], categories: ['communication'], draw: ({ s }) => { s(SQUARE_BUBBLE); s('M7.5 8h9'); s('M7.5 12h6'); } },
    'message-reply': { tags: ['responder', 'contestar', 'reply'], categories: ['communication'], draw: ({ s }) => {
      s(SQUARE_BUBBLE); s('M10.5 6.5 8 9l2.5 2.5'); s('M8 9h5a2.5 2.5 0 0 1 2.5 2.5v1');
    } },
    'message-audio': { tags: ['mensaje de voz', 'nota de voz', 'audio'], categories: ['communication'], draw: ({ s }) => {
      s(SQUARE_BUBBLE); s('M8 9v2'); s('M10.7 7v6'); s('M13.3 8v4'); s('M16 9.2v1.6');
    } },
    'message-off': { tags: ['chat desactivado', 'sin comentarios', 'mute'], categories: ['communication'], draw: ({ s, cutS }) => {
      s(SQUARE_BUBBLE); cutS('M2 2l20 20', 5); s('M2 2l20 20');
    } },
    'message-circle-dots': { tags: ['escribiendo', 'chat', 'conversación'], categories: ['communication'], draw: ({ s, dot }) => {
      s(BUBBLE); dot(8, 11.5); dot(12, 11.5); dot(16, 11.5);
    } },

    // ---------- correo ----------
    'mail-plus': { tags: ['nuevo correo', 'redactar', 'compose'], categories: ['communication'], draw: (c) => { MAIL_BADGE(c); c.s('M18.5 14.5v6'); c.s('M15.5 17.5h6'); } },
    'mail-check': { tags: ['correo enviado', 'verificado', 'email'], categories: ['communication'], draw: (c) => { MAIL_BADGE(c); c.s('M15.5 17.5l2 2 3.5-3.5'); } },
    'mail-x': { tags: ['correo eliminado', 'error', 'email'], categories: ['communication'], draw: (c) => { MAIL_BADGE(c); c.s('M16.5 15.5l4 4'); c.s('M20.5 15.5l-4 4'); } },
    'mail-forward': { tags: ['reenviar correo', 'enviar', 'forward'], categories: ['communication'], draw: (c) => { MAIL_BADGE(c); c.s('M15 17.5h6'); c.s('M18.5 15l2.5 2.5-2.5 2.5'); } },
    'mail-unread': { tags: ['correo no leído', 'nuevo', 'unread'], categories: ['communication'], draw: (c) => { MAIL(c); c.cutDisc(19.5, 5.5, 4.25); c.disc(19.5, 5.5, 2.75); } },
    mails: { tags: ['correos', 'bandeja', 'emails'], categories: ['communication'], draw: ({ rect, s }) => {
      rect(2, 8.5, 16, 12, 2); s('M2.5 10.5l7.5 5 7.5-5'); s('M6 5.5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2');
    } },
    mailbox: { tags: ['buzón', 'correo postal', 'mailbox'], categories: ['communication'], draw: ({ s }) => {
      s('M3 18v-7a4.5 4.5 0 0 1 4.5-4.5h9A4.5 4.5 0 0 1 21 11v7z'); s('M12 18v-7a4.5 4.5 0 0 0-4.5-4.5'); s('M16 6.5V2.5h3.5V5H16'); s('M15 18v3.5');
    } },
    'mail-heart': { tags: ['carta de amor', 'correo', 'love letter'], categories: ['communication', 'social'], draw: ({ rect, s }) => {
      rect(2.5, 5, 19, 14, 2); s('M3 7.5l4.5 3.5'); s('M21 7.5 16.5 11'); s(heart(12, 12, 0.36), 1.75);
    } },

    // ---------- llamadas ----------
    'phone-call': { tags: ['llamada', 'sonando', 'ringing'], categories: ['communication'], draw: ({ s }) => { s(PHONE); s('M14.5 2.5a7 7 0 0 1 7 7'); s('M14.5 6a3.5 3.5 0 0 1 3.5 3.5'); } },
    'phone-incoming': { tags: ['llamada entrante', 'recibir', 'incoming'], categories: ['communication'], draw: ({ s }) => { s(PHONE); s('M21 3l-6 6'); s('M15 4v5h5'); } },
    'phone-outgoing': { tags: ['llamada saliente', 'llamar', 'outgoing'], categories: ['communication'], draw: ({ s }) => { s(PHONE); s('M15 9l6-6'); s('M16 3h5v5'); } },
    'phone-missed': { tags: ['llamada perdida', 'missed call'], categories: ['communication'], draw: ({ s }) => { s(PHONE); s('M14.5 3l3.5 3.5L21.5 3'); s('M14.5 6.5V3H18'); } },
    'phone-forwarded': { tags: ['desviar llamada', 'transferir', 'forward'], categories: ['communication'], draw: ({ s }) => { s(PHONE); s('M14.5 6h6.5'); s('M18 3l3 3-3 3'); } },
    'phone-paused': { tags: ['llamada en espera', 'pausa', 'hold'], categories: ['communication'], draw: ({ s }) => { s(PHONE); s('M16 3v5'); s('M20 3v5'); } },

    // ---------- accesibilidad ----------
    wheelchair: { tags: ['silla de ruedas', 'movilidad reducida', 'wheelchair'], categories: A11Y, draw: ({ s, dot }) => {
      dot(11, 4, 2); s('M11 8v6h5l2.5 5.5 2-1'); s('M11 11h4'); s('M7.4 11.6A5.2 5.2 0 1 0 14.3 19');
    } },
    'wheelchair-active': { tags: ['silla de ruedas', 'accesible', 'accessible'], categories: A11Y, draw: ({ s, dot }) => {
      dot(16, 3.5, 2); s('M6.5 8.5l4-2.5 3.5 2.5-2.5 4.5h5l-1 6'); s('M8 12.4A5 5 0 1 0 14.2 19');
    } },
    blind: { tags: ['ciego', 'invidente', 'bastón', 'blind'], categories: A11Y, draw: ({ circle, s }) => {
      circle(10, 4.5, 2.25); s('M10 9v6.5l-2.5 6'); s('M10 15.5l2.5 6'); s('M10 10.5l3.5 2.5'); s('M13.5 13l6 8.5');
    } },
    ear: { tags: ['oído', 'oreja', 'escuchar', 'ear'], categories: [...A11Y, 'people'], draw: ({ s }) => { s(EAR); s(EAR_IN); } },
    'ear-off': { tags: ['sordo', 'sordera', 'deaf'], categories: A11Y, draw: ({ s, cutS }) => { s(EAR); s(EAR_IN); cutS('M3 3l18 18', 5); s('M3 3l18 18'); } },
    'ear-hearing': { tags: ['audición', 'bucle magnético', 'hearing'], categories: A11Y, draw: ({ s }) => {
      s('M3.5 9.5a5.5 5.5 0 0 1 11 0c0 3-1.8 4.3-2.8 5.6-.9 1.2-1 4.4-3.7 4.4a3 3 0 0 1-3-2.5'); s('M6.5 10a2.5 2.5 0 0 1 5 0c0 1.4-1.3 1.9-2 2.6');
      s('M17.5 7a5 5 0 0 1 0 6'); s('M20.5 4.5a9 9 0 0 1 0 11');
    } },
    braille: { tags: ['braille', 'ciego', 'lectura táctil'], categories: A11Y, draw: ({ disc, circle }) => {
      disc(5.5, 6, 1.75); circle(10, 6, 1, 1); disc(5.5, 12, 1.75); disc(10, 12, 1.75); circle(5.5, 18, 1, 1); circle(10, 18, 1, 1);
      disc(14.5, 6, 1.75); disc(19, 6, 1.75); circle(14.5, 12, 1, 1); disc(19, 12, 1.75); disc(14.5, 18, 1.75); circle(19, 18, 1, 1);
    } },
    'accessibility-circle': { tags: ['accesibilidad', 'a11y', 'accesible'], categories: A11Y, draw: ({ circle, s, dot }) => {
      circle(12, 12, 9.5); dot(12, 7, 1.5); s('M7.5 9.7l4.5 1 4.5-1'); s('M12 10.7v3'); s('M12 13.7l-2.2 3.8'); s('M12 13.7l2.2 3.8');
    } },
  },
};

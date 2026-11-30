import { star, poly, rays, ellipse } from '../scripts/lib/geometry.mjs';

const T = ['transport'];
const B = ['buildings'];

const PIN = 'M12 21.5s-7-6-7-11.5a7 7 0 0 1 14 0c0 5.5-7 11.5-7 11.5z';
const HOUSE = 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z';

// coche de frente; y = altura del arranque izquierdo (techo en y-8), low = alto del cuerpo bajo
const carFront = (y, low = 4.5) =>
  `M3.5 ${y}a2 2 0 0 1 .6-1.4l1.4-1.6 1.7-3.9a2 2 0 0 1 1.8-1.1h6a2 2 0 0 1 1.8 1.1l1.7 3.9 1.4 1.6a2 2 0 0 1 .6 1.4v${low}a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z`;

// avión visto desde arriba (morro arriba), rotado/escalado alrededor de (12,12)
const PLANE = [[12, 2], [13, 2.5], [13.7, 4], [13.7, 8.8], [21.5, 13.2], [21.5, 15.3], [13.7, 13.3], [13.7, 17.6], [16.2, 19.5], [16.2, 21],
  [12, 20], [7.8, 21], [7.8, 19.5], [10.3, 17.6], [10.3, 13.3], [2.5, 15.3], [2.5, 13.2], [10.3, 8.8], [10.3, 4], [11, 2.5]];
// circunferencia como trazo abierto (en Solid sigue siendo un aro)
const ring = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
const xf = (pts, deg, sc = 1, tx = 0, ty = 0) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), si = Math.sin(a);
  return pts.map(([x, y]) => {
    const dx = (x - 12) * sc, dy = (y - 12) * sc;
    return [+(12 + dx * c - dy * si + tx).toFixed(3), +(12 + dx * si + dy * c + ty).toFixed(3)];
  });
};

export default {
  category: 'travel',
  icons: {
    // ---------- transporte ----------
    subway: { tags: ['metro', 'subterráneo', 'subway'], categories: T, draw: ({ s, rect, dot }) => {
      s('M5 17V8a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z'); rect(8, 6.5, 8, 4.5, 1);
      dot(9, 14.5); dot(15, 14.5); s('M8 18l-2.5 3.5'); s('M16 18l2.5 3.5'); s('M7 20.5h10');
    } },
    tram: { tags: ['tranvía', 'tram', 'transporte'], categories: T, draw: ({ s, rect, dot }) => {
      s('M8.5 2.5h7'); s('M10 2.5l2 4 2-4'); rect(5, 6.5, 14, 12.5, 3); s('M5 12h14'); s('M12 6.5V12');
      dot(8.5, 15.5); dot(15.5, 15.5); s('M8 19l-1.5 2.5'); s('M16 19l1.5 2.5');
    } },
    locomotive: { tags: ['locomotora', 'tren de vapor', 'locomotive'], categories: T, draw: ({ s, circle }) => {
      s('M5 17H3v-6a2 2 0 0 1 2-2h8'); s('M12 4h9'); s('M13 4v13'); s('M20.5 4v13H18'); s('M13 10h7.5'); s('M9 17h5');
      s('M6.5 9V5.5'); s('M5 5.5h3'); circle(7, 17, 2); circle(16, 17, 2);
    } },
    'bullet-train': { tags: ['tren bala', 'alta velocidad', 'bullet train'], categories: T, draw: ({ s }) => {
      s('M2.5 6.5h10.5a9 9 0 0 1 8.4 5.8l.4 1.2a1.5 1.5 0 0 1-1.4 2H2.5z'); s('M5.5 10.5h2'); s('M10.5 10.5h2'); s('M15.5 10.5h2.5');
      s('M2.5 19.5h19');
    } },
    railway: { tags: ['vía férrea', 'ferrocarril', 'railway'], categories: T, draw: ({ s }) => {
      s('M10 2.5 4 21.5'); s('M14 2.5l6 19'); s('M8 6h8'); s('M6 11.5h12'); s('M3.5 17.5h17');
    } },
    'car-front': { tags: ['coche de frente', 'auto', 'car'], categories: T, draw: ({ s, dot }) => {
      s(carFront(12.5)); s('M5.5 9.5h13'); dot(7.5, 13.5); dot(16.5, 13.5); s('M10.5 14h3'); s('M6 18v2'); s('M18 18v2');
    } },
    taxi: { tags: ['taxi', 'cab', 'coche'], categories: T, draw: ({ s, box, dot }) => {
      box(9.5, 2.5, 5, 3.5, 1); s(carFront(14)); s('M5.5 11h13'); dot(7.5, 15); dot(16.5, 15); s('M6 19.5v2'); s('M18 19.5v2');
    } },
    'police-car': { tags: ['policía', 'patrulla', 'police'], categories: T, draw: ({ s, dot }) => {
      s('M10 6a2 2 0 0 1 4 0'); s('M8 3.5 7 2.5'); s('M16 3.5l1-1'); s(carFront(14)); s('M5.5 11h13'); dot(7.5, 15); dot(16.5, 15);
      s('M6 19.5v2'); s('M18 19.5v2');
    } },
    'electric-car': { tags: ['coche eléctrico', 'vehículo eléctrico', 'ev'], categories: T, draw: ({ s, dot }) => {
      s(carFront(12.5)); s('M5.5 9.5h13'); dot(7, 13.5); dot(17, 13.5); s('M12.75 11.5 11 14.25h2.5L11.75 17'); s('M6 18v2'); s('M18 18v2');
    } },
    'car-wash': { tags: ['lavado de coches', 'autolavado', 'car wash'], categories: T, draw: ({ s, dot }) => {
      s('M8 2.5V5'); s('M12 2V4.5'); s('M16 2.5V5'); s(carFront(15.5, 3)); s('M5.5 12.5h13'); dot(7.5, 16.5); dot(16.5, 16.5);
      s('M6 19.5v2'); s('M18 19.5v2');
    } },
    van: { tags: ['furgoneta', 'van', 'reparto'], categories: T, draw: ({ s, circle }) => {
      s('M5 16.5H3.5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1H15l4 4.5 1.5.6a1.5 1.5 0 0 1 1 1.4v3.5a1 1 0 0 1-1 1H19');
      s('M9 16.5h6'); s('M15 5.5V10h4'); circle(7, 16.5, 2); circle(17, 16.5, 2);
    } },
    ambulance: { tags: ['ambulancia', 'emergencia', 'ambulance'], categories: T, draw: ({ s, circle }) => {
      s('M5 16.5H3.5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1H15l4 4.5 1.5.6a1.5 1.5 0 0 1 1 1.4v3.5a1 1 0 0 1-1 1H19');
      s('M9 16.5h6'); s('M15 5.5V10h4'); s('M8.5 8v5'); s('M6 10.5h5'); circle(7, 16.5, 2); circle(17, 16.5, 2);
    } },
    'pickup-truck': { tags: ['camioneta', 'pickup', 'vehículo'], categories: T, draw: ({ s, circle }) => {
      s('M5 16.5H3.5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1H10V6.5a1 1 0 0 1 1-1h4.5a1 1 0 0 1 .8.4l3.2 4.6h1a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H19');
      s('M9 16.5h6'); s('M10 10.5h9.5'); circle(7, 16.5, 2); circle(17, 16.5, 2);
    } },
    'fire-truck': { tags: ['camión de bomberos', 'bomberos', 'fire truck'], categories: T, draw: ({ s, circle }) => {
      s('M4.5 17H3a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1h12V7.5h3.4a1 1 0 0 1 .9.6l1.6 3.5a1 1 0 0 1 .1.4V16a1 1 0 0 1-1 1H19');
      s('M8.5 17h6.5'); s('M15 11.5h5.8'); s('M2.5 7h10'); s('M2.5 4h10'); s('M5.5 4v3'); s('M9.5 4v3');
      circle(6.5, 17, 2); circle(17, 17, 2);
    } },
    tractor: { tags: ['tractor', 'campo', 'agricultura'], categories: T, draw: ({ s, circle, dot }) => {
      s('M4.5 10.5V4h6l1.5 6.5'); s('M3 10.5h17.5V15'); s('M16 10.5V7'); circle(7.5, 16.5, 3.5); circle(18, 18.5, 2); dot(7.5, 16.5, 1);
    } },
    motorcycle: { tags: ['moto', 'motocicleta', 'motorcycle'], categories: T, draw: ({ s, circle }) => {
      circle(5.5, 17, 3); circle(18.5, 17, 3); s('M18.5 17 15.5 7.5h-2.5'); s('M3.5 11.5h5.5l1.5 1.5h5.8l-2.8 4h-4z');
    } },
    scooter: { tags: ['patinete', 'scooter', 'movilidad'], categories: T, draw: ({ s, circle }) => {
      circle(5, 19, 2); circle(19, 19, 2); s('M19 19 16.5 3.5'); s('M14 3.5h4.5'); s('M5 17h12.7');
    } },
    moped: { tags: ['ciclomotor', 'vespa', 'moped'], categories: T, draw: ({ s, circle }) => {
      circle(6, 17.5, 2.5); circle(18.5, 17.5, 2.5); s('M18.5 17.5 16 5h-2.5'); s('M3 13.5h7a3 3 0 0 1 3 3v1h4.5');
      s('M4 13.5V12a1 1 0 0 1 1-1h4');
    } },
    helicopter: { tags: ['helicóptero', 'helicopter', 'vuelo'], categories: T, draw: ({ s }) => {
      s('M3.5 4h15'); s('M11 4v3'); s('M5 12a5 5 0 0 1 5-5h2.5A3.5 3.5 0 0 1 16 10.5V13a2 2 0 0 1-2 2H8a3 3 0 0 1-3-3z');
      s('M5.2 11H10V7'); s('M16 10.5h4.5'); s('M20.5 8v5'); s('M8 15v3.5'); s('M13 15v3.5'); s('M5 18.5h11');
    } },
    sailboat: { tags: ['velero', 'vela', 'sailboat'], categories: T, draw: ({ s }) => {
      s('M3 16h18l-2 3.5a1 1 0 0 1-.9.5H5.9a1 1 0 0 1-.9-.5z'); s('M12 3v10H5z'); s('M12 13v3'); s('M14.5 6.5l5 6.5h-5z');
    } },
    ferry: { tags: ['ferri', 'transbordador', 'ferry'], categories: T, draw: ({ s, dot }) => {
      s('M2.5 14h19l-1.6 4.4a1 1 0 0 1-.9.6H5a1 1 0 0 1-.9-.6z'); s('M5.5 14V10a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v4');
      s('M9 9V6.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V9'); dot(8.5, 11.5, 1); dot(12, 11.5, 1); dot(15.5, 11.5, 1); s('M3 21.5h18');
    } },
    kayak: { tags: ['kayak', 'canoa', 'remo'], categories: T, draw: ({ s, solid }) => {
      s('M2.5 15c5-3.5 14-3.5 19 0-5 3.5-14 3.5-19 0z'); s('M7 4.5l10 17'); solid(ellipse(6, 3.5, 1.2, 2.2, -30)); solid(ellipse(18, 21, 1.2, 2.2, -30));
    } },
    submarine: { tags: ['submarino', 'submarine', 'mar'], categories: T, draw: ({ s, dot }) => {
      s('M7 12h10a4 4 0 0 1 0 8H7a4 4 0 0 1 0-8z'); s('M9 12V9a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 .8l.6 3.2'); s('M11.5 8V5h2');
      dot(8, 16, 1); dot(12, 16, 1); dot(16, 16, 1);
    } },
    speedboat: { tags: ['lancha', 'lancha motora', 'speedboat'], categories: T, draw: ({ s }) => {
      s('M2.5 11h14l5-2-1.6 4.8a2 2 0 0 1-1.9 1.4H4a1.5 1.5 0 0 1-1.5-1.5z'); s('M9 11l2.5-3.5h3'); s('M2.5 18.5c2-1 4-1 6 0s4 1 6 0 4-1 7 0');
    } },
    pier: { tags: ['muelle', 'embarcadero', 'pier'], categories: T, draw: ({ s, rect }) => {
      rect(2.5, 8, 19, 3, 1); s('M6 11v5.5'); s('M12 11v5.5'); s('M18 11v5.5'); s('M19.5 8V4');
      s('M2.5 19.5c1.5 1 3 1 4.75 0s3.25-1 4.75 0 3.25 1 4.75 0 3.25-1 4.75 0');
    } },
    'ship-wheel': { tags: ['timón', 'navegar', 'ship wheel'], categories: T, draw: ({ circle, s }) => {
      s(ring(12, 12, 6.5)); circle(12, 12, 2); for (const r of rays(12, 12, 4, 10, 8)) s(r);
    } },
    'cable-car': { tags: ['teleférico', 'funicular', 'cable car'], categories: T, draw: ({ s, rect }) => {
      s('M2.5 6.5 21.5 3'); s('M12 4.75V8'); rect(5.5, 8, 13, 12.5, 2.5); s('M5.5 13.5h13'); s('M12 8v5.5');
    } },
    caravan: { tags: ['caravana', 'autocaravana', 'camping'], categories: T, draw: ({ s, circle, rect }) => {
      s('M7 16H4.5a2 2 0 0 1-2-2V8a3 3 0 0 1 3-3H15a4 4 0 0 1 4 4v6a1 1 0 0 1-1 1h-7'); circle(9, 16, 2); s('M19 14h3');
      rect(5.5, 8, 5, 3.5, 1); s('M14 16V9.5h2V16');
    } },
    'plane-takeoff': { tags: ['despegue', 'salida', 'takeoff'], categories: T, also: ['travel'], draw: ({ s }) => {
      s(poly(xf(PLANE, 65, 0.8, 0.5, -2))); s('M3 21h18');
    } },
    'plane-landing': { tags: ['aterrizaje', 'llegada', 'landing'], categories: T, also: ['travel'], draw: ({ s }) => {
      s(poly(xf(PLANE, 120, 0.8, 0, -2.5))); s('M3 21h18');
    } },
    'hot-air-balloon': { tags: ['globo aerostático', 'globo', 'hot air balloon'], categories: ['travel', 'transport'], draw: ({ s, box }) => {
      s('M12 2.5a7 7 0 0 0-7 7c0 3 2.5 5.5 4.5 7.5h5c2-2 4.5-4.5 4.5-7.5a7 7 0 0 0-7-7z'); s('M12 2.5c-3 3-3 10-1.5 14.5'); s('M12 2.5c3 3 3 10 1.5 14.5');
      box(9.5, 19, 5, 3, 1);
    } },
    'bus-double-decker': { tags: ['autobús de dos pisos', 'bus turístico', 'double decker'], categories: T, draw: ({ rect, s, dot }) => {
      rect(4.5, 2.5, 15, 16.5, 2.5); s('M4.5 9h15'); s('M4.5 14h15'); dot(8, 16.5, 1); dot(16, 16.5, 1); s('M7.5 19v2.5'); s('M16.5 19v2.5');
    } },
    'traffic-light': { tags: ['semáforo', 'tráfico', 'traffic light'], categories: T, draw: ({ rect, dot, s }) => {
      rect(7.5, 2.5, 9, 19, 3); dot(12, 7, 1.75); dot(12, 12, 1.75); dot(12, 17, 1.75); s('M7.5 7H5'); s('M19 7h-2.5');
    } },
    road: { tags: ['carretera', 'camino', 'road'], categories: T, draw: ({ s }) => {
      s('M8 3 4 21'); s('M16 3l4 18'); s('M12 4v2.5'); s('M12 10.5v3'); s('M12 17.5V21');
    } },
    'traffic-cone': { tags: ['cono', 'obras', 'traffic cone'], categories: T, draw: ({ s }) => {
      s('M10.5 3h3l5 17.5h-13z'); s('M3.5 20.5h17'); s('M8.8 9h6.4'); s('M7.2 14.5h9.6');
    } },
    'road-barrier': { tags: ['barrera', 'valla', 'obras'], categories: T, draw: ({ rect, s }) => {
      rect(2.5, 7, 19, 6, 1.5); s('M8.5 7.5 5 12.5'); s('M14 7.5l-3.5 5'); s('M19.5 7.5 16 12.5'); s('M6 13v8'); s('M18 13v8');
      s('M4 21h4'); s('M16 21h4');
    } },
    'railroad-crossing': { tags: ['paso a nivel', 'cruce ferroviario', 'railroad crossing'], categories: T, draw: ({ s }) => {
      s('M4 3.5l16 8'); s('M20 3.5l-16 8'); s('M12 7.5v14'); s('M9 21.5h6');
    } },
    'steering-wheel': { tags: ['volante', 'conducir', 'steering wheel'], categories: T, draw: ({ circle, s }) => {
      s(ring(12, 12, 9)); circle(12, 12, 2.5); s('M3 12h6.5'); s('M14.5 12H21'); s('M12 14.5V21');
    } },
    tire: { tags: ['neumático', 'rueda', 'tire'], categories: T, draw: ({ circle, s }) => {
      circle(12, 12, 9); circle(12, 12, 3); for (const r of rays(12, 12, 6, 6.2, 8, 22.5)) s(r);
    } },
    'parking-meter': { tags: ['parquímetro', 'aparcamiento', 'parking meter'], categories: T, draw: ({ s }) => {
      s('M7 9a5 5 0 0 1 10 0v3.5a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z'); s('M12 9.5l2.25-2.25'); s('M12 13.5V21'); s('M8.5 21h7');
    } },
    'charging-station': { tags: ['estación de carga', 'cargador', 'ev charger'], categories: T, draw: ({ s, rect }) => {
      s('M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16'); s('M3 21h12'); s('M9.5 7 7.5 11h3l-2 4');
      s('M14 10h1a2 2 0 0 1 2 2v4a1.5 1.5 0 0 0 3 0V8'); rect(18.5, 5, 3, 3, 1);
    } },
    'fuel-can': { tags: ['bidón', 'gasolina', 'jerrycan'], categories: T, draw: ({ s }) => {
      s('M6 5h7l5 5v10.5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z'); s('M8 5V2.5h3V5'); s('M15.5 7.5l3-3'); s('M17.5 3.5l2 2');
      s('M8.5 11l5 6.5'); s('M13.5 11l-5 6.5');
    } },
    tunnel: { tags: ['túnel', 'paso', 'tunnel'], categories: T, draw: ({ s }) => {
      s('M2.5 21.5V12a9.5 9.5 0 0 1 19 0v9.5'); s('M6.5 21.5V14a5.5 5.5 0 0 1 11 0v7.5'); s('M12 15.5v1.5'); s('M12 20v1.5');
    } },

    // ---------- mapas ----------
    'map-pin-plus': { tags: ['añadir ubicación', 'nuevo lugar', 'add location'], draw: ({ s }) => { s(PIN); s('M12 7v6'); s('M9 10h6'); } },
    'map-pin-check': { tags: ['ubicación confirmada', 'llegada', 'location check'], draw: ({ s }) => { s(PIN); s('M9 10l2 2 4-4'); } },
    'map-pin-off': { tags: ['sin ubicación', 'ubicación desactivada', 'location off'], draw: ({ s, circle, cutS }) => {
      s(PIN); circle(12, 10, 2.5); cutS('M3 3l18 18', 5); s('M3 3l18 18');
    } },
    'map-pin-star': { tags: ['lugar favorito', 'destacado', 'favorite place'], draw: ({ s }) => { s(PIN); s(star(12, 10.25, 3.6, 1.6)); } },
    'map-pins': { tags: ['ubicaciones', 'lugares', 'locations'], draw: ({ s, circle, cut, cutS }) => {
      const F = 'M15 21.5s-5.5-4.7-5.5-9a5.5 5.5 0 0 1 11 0c0 4.3-5.5 9-5.5 9z';
      s('M8.5 16s-5-4.3-5-8a5 5 0 0 1 10 0c0 3.7-5 8-5 8z'); cut(F); cutS(F, 5); s(F); circle(15, 12.5, 2);
    } },
    'map-pin-area': { tags: ['zona', 'área', 'alrededores'], draw: ({ s, circle }) => {
      s('M12 17s-5.5-4.5-5.5-9a5.5 5.5 0 0 1 11 0c0 4.5-5.5 9-5.5 9z'); circle(12, 8, 2);
      s('M8 15.5c-3 .5-5 1.5-5 2.8C3 20 7 21.5 12 21.5s9-1.5 9-3.2c0-1.3-2-2.3-5-2.8');
    } },
    'map-location': { tags: ['mapa con ubicación', 'destino', 'map location'], draw: ({ s, dot, cut, cutS }) => {
      const P = 'M17 21.5s-4.5-3.8-4.5-7.5a4.5 4.5 0 0 1 9 0c0 3.7-4.5 7.5-4.5 7.5z';
      s('M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20z'); s('M9 4v13.5'); s('M15 6.5V20'); cut(P); cutS(P, 4.5); s(P); dot(17, 14, 1.25);
    } },
    locate: { tags: ['mi ubicación', 'localizar', 'gps'], draw: ({ circle, dot, s }) => {
      circle(12, 12, 7); dot(12, 12, 2.25); s('M12 2v3'); s('M12 19v3'); s('M2 12h3'); s('M19 12h3');
    } },
    'navigation-arrow': { tags: ['flecha de navegación', 'rumbo', 'gps'], draw: ({ s }) => s('M12 2.5 19.5 20.5 12 16.5 4.5 20.5z') },
    directions: { tags: ['indicaciones', 'cómo llegar', 'directions'], draw: ({ s }) => {
      s('M10.6 2.9a2 2 0 0 1 2.8 0l7.7 7.7a2 2 0 0 1 0 2.8l-7.7 7.7a2 2 0 0 1-2.8 0l-7.7-7.7a2 2 0 0 1 0-2.8z');
      s('M9 15.5V13a2 2 0 0 1 2-2h4.5'); s('M13.5 8.5 16 11l-2.5 2.5');
    } },
    signpost: { tags: ['señal', 'poste indicador', 'signpost'], draw: ({ s }) => {
      s('M12 2.5v19'); s('M9 21.5h6'); s('M12 4.5h6l2.5 2.5L18 9.5h-6z'); s('M12 11.5H6l-2.5 2.5L6 16.5h6z');
    } },
    'compass-rose': { tags: ['rosa de los vientos', 'orientación', 'compass rose'], draw: ({ s, dot }) => {
      s(star(12, 12, 10, 2.8, 4)); for (const r of rays(12, 12, 5, 6.5, 4, 45)) s(r);
    } },
    distance: { tags: ['distancia', 'trayecto', 'de A a B'], draw: ({ s, dot }) => {
      s('M6 11s-3.5-3-3.5-6a3.5 3.5 0 0 1 7 0c0 3-3.5 6-3.5 6z'); s('M18 21s-3.5-3-3.5-6a3.5 3.5 0 0 1 7 0c0 3-3.5 6-3.5 6z');
      dot(6, 14.5, 1); dot(7.5, 18, 1); dot(11, 20, 1); dot(14.5, 21, 1);
    } },

    // ---------- viajes ----------
    'suitcase-rolling': { tags: ['maleta con ruedas', 'equipaje', 'trolley'], draw: ({ rect, s, dot }) => {
      rect(6, 7, 12, 11.5, 2); s('M10 7V3h4v4'); s('M10 10.5v4.5'); s('M14 10.5v4.5'); dot(9, 21); dot(15, 21);
    } },
    'boarding-pass': { tags: ['tarjeta de embarque', 'billete de avión', 'boarding pass'], draw: ({ s, dot }) => {
      s('M2.5 7a2 2 0 0 1 2-2h15a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2z'); dot(16, 8.5, 1); dot(16, 12, 1); dot(16, 15.5, 1);
      s(poly(xf(PLANE, 90, 0.36, -3, 0)));
    } },
    'beach-umbrella': { tags: ['sombrilla', 'playa', 'vacaciones'], draw: ({ s }) => {
      s('M3.5 10.5a8.5 8 0 0 1 17 0c-1.4-1-2.9-1-4.25 0-1.4-1-2.9-1-4.25 0-1.4-1-2.9-1-4.25 0-1.4-1-2.9-1-4.25 0z');
      s('M12 10.5V20'); s('M3 21c3-1.3 6-1.3 9 0s6 1.3 9 0');
    } },
    island: { tags: ['isla', 'playa', 'palmera'], draw: ({ s }) => {
      s('M5 18.5a7 3.5 0 0 1 14 0'); s('M2.5 21.5h19'); s('M12.5 16 11 8.5'); s('M11 8.5C9.5 6 6.5 5.5 4 7.5');
      s('M11 8.5c2-2.5 5-2.5 7.5-.5'); s('M11 8.5c-.5-2.5.5-4.5 3-6');
    } },
    summit: { tags: ['cumbre', 'cima', 'montañismo'], draw: ({ s }) => {
      s('M2.5 20.5 10 8l7.5 12.5z'); s('M14.5 15.5 16.5 12.5l5 8h-3'); s('M10 8V2.5'); s('M10 2.5h4.5l-1.2 1.5 1.2 1.5H10');
    } },
    campfire: { tags: ['hoguera', 'fogata', 'camping'], draw: ({ s }) => {
      s('M12 15.5a4 4 0 0 1-4-4c0-2 1.2-3 2-4.5.5 1 1 1.5 1.8 1.7C11.5 6.5 12.5 4.5 14 3c.5 2.5 2 4 2 7.5 0 3-1.8 5-4 5z'); s('M4 21.5l16-4'); s('M4 17.5l16 4');
    } },
    'concierge-bell': { tags: ['timbre de recepción', 'hotel', 'servicio'], draw: ({ s }) => {
      s('M4 17a8 8 0 0 1 16 0z'); s('M2.5 20.5h19'); s('M12 9V6'); s('M10.5 6h3');
    } },
    'ferris-wheel': { tags: ['noria', 'feria', 'parque de atracciones'], draw: ({ circle, s, dot }) => {
      s(ring(12, 10, 7.5)); for (const r of rays(12, 10, 0, 7.5, 6, 30)) s(r);
      s('M12 10l-5 11.5'); s('M12 10l5 11.5'); s('M4.5 21.5h15'); dot(12, 10, 1.5);
    } },
    'eiffel-tower': { tags: ['torre eiffel', 'parís', 'monumento'], categories: ['travel', 'buildings'], draw: ({ s }) => {
      s('M5.5 21.5C8.5 16 10.5 9 11.5 2.5h1c1 6.5 3 13.5 6 19'); s('M8.5 15h7'); s('M10.3 9.5h3.4'); s('M9 21.5a3 3 0 0 1 6 0');
    } },
    pyramids: { tags: ['pirámides', 'egipto', 'monumento'], categories: ['travel', 'buildings'], draw: ({ s }) => {
      s('M2.5 20.5 10 6l7.5 14.5z'); s('M17.5 20.5h4l-4.5-8.5-1.8 3.4'); s('M10 6l2 14.5');
    } },
    'torii-gate': { tags: ['torii', 'santuario', 'japón'], categories: ['travel', 'buildings'], draw: ({ s }) => {
      s('M2.5 4c3 1.3 16 1.3 19 0'); s('M5 9.5h14'); s('M7 5.5v16'); s('M17 5.5v16'); s('M12 5.5v4');
    } },
    'circus-tent': { tags: ['circo', 'carpa', 'espectáculo'], draw: ({ s }) => {
      s('M3 20.5 5 11l7-6.5 7 6.5 2 9.5z'); s('M12 4.5V2'); s('M12 4.5 9 20.5'); s('M12 4.5l3 16'); s('M5 11h14');
    } },
    bench: { tags: ['banco', 'parque', 'bench'], draw: ({ s, rect }) => {
      rect(3, 4, 18, 5.5, 1.5); s('M6.5 9.5v4.5'); s('M17.5 9.5v4.5'); s('M2.5 14h19'); s('M5 14v6.5'); s('M19 14v6.5');
    } },
    fountain: { tags: ['fuente', 'plaza', 'fountain'], draw: ({ s }) => {
      s('M3 14.5h18a9 4 0 0 1-18 0z'); s('M12 14.5V6'); s('M12 6c-2-2.5-5-2.5-6.5 2'); s('M12 6c2-2.5 5-2.5 6.5 2'); s('M8 21.5h8'); s('M12 18.5v3');
    } },
    'luggage-cart': { tags: ['carrito de equipaje', 'aeropuerto', 'luggage cart'], draw: ({ s, rect, circle }) => {
      s('M2.5 3.5h2.5l2 14h13'); rect(9, 9, 5, 6, 1); rect(14, 5.5, 6, 9.5, 1); circle(9, 20.5, 1.5); circle(18, 20.5, 1.5);
    } },

    // ---------- edificios ----------
    'house-chimney': { tags: ['casa', 'chimenea', 'hogar'], categories: B, draw: ({ s }) => {
      s(HOUSE); s('M16 6.3V3.5h3v5.3'); s('M9.5 21v-6h5v6');
    } },
    'house-heart': { tags: ['hogar', 'casa', 'home sweet home'], categories: B, draw: ({ s }) => {
      s(HOUSE); s('M12 18l-2.9-2.9a1.9 1.9 0 0 1 2.9-2.4 1.9 1.9 0 0 1 2.9 2.4z');
    } },
    'house-plus': { tags: ['añadir casa', 'nueva vivienda', 'add home'], categories: B, draw: ({ s }) => {
      s(HOUSE); s('M12 12v6'); s('M9 15h6');
    } },
    houses: { tags: ['barrio', 'vecindario', 'casas'], categories: B, draw: ({ s }) => {
      s('M10 21.5V14.5l5.5-4.5 5.5 4.5v7z'); s('M7.5 21.5H3V11l5.5-4.5L13 10.2'); s('M14 21.5v-3.5h3v3.5');
    } },
    garage: { tags: ['garaje', 'cochera', 'garage'], categories: B, draw: ({ s }) => {
      s('M2.5 21V9.5L12 3.5l9.5 6V21'); s('M6 21v-9h12v9'); s('M6 15h12'); s('M6 18h12');
    } },
    apartment: { tags: ['apartamentos', 'edificio residencial', 'pisos'], categories: B, draw: ({ rect, s, dot }) => {
      rect(10, 2.5, 10.5, 19, 1.5); s('M10 9H4.5a1 1 0 0 0-1 1v11.5H10');
      for (const y of [6.5, 10.5, 14.5]) { dot(13.25, y, 1); dot(17.25, y, 1); } dot(6.75, 13, 1); dot(6.75, 17, 1); s('M14 21.5v-3h2.5v3');
    } },
    skyscraper: { tags: ['rascacielos', 'torre', 'skyscraper'], categories: B, draw: ({ s }) => {
      s('M7 21.5V7h10v14.5'); s('M9.5 7V4.5h5V7'); s('M12 4.5V2'); s('M10 10.5h4'); s('M10 14h4'); s('M10 17.5h4'); s('M4 21.5h16');
    } },
    city: { tags: ['ciudad', 'skyline', 'urbano'], categories: B, draw: ({ s, dot }) => {
      s('M2.5 21.5h19'); s('M4 21.5V11h5'); s('M9 21.5V4.5h6.5v17'); s('M15.5 9H20v12.5'); dot(12.25, 8.5, 1); dot(12.25, 12.5, 1); dot(12.25, 16.5, 1);
      dot(6.5, 14.5, 1); dot(17.75, 12.5, 1); dot(17.75, 16.5, 1);
    } },
    factory: { tags: ['fábrica', 'industria', 'factory'], categories: B, draw: ({ s, dot }) => {
      s('M2.5 21V11.5l5 3v-3l5 3v-3l5 3V3.5h4V21z'); dot(6.5, 17.5, 1); dot(11, 17.5, 1); dot(15.5, 17.5, 1);
    } },
    warehouse: { tags: ['almacén', 'nave', 'hangar', 'warehouse'], categories: B, draw: ({ s }) => {
      s('M2.5 21v-9.5a9.5 7.5 0 0 1 19 0V21'); s('M2 21h20'); s('M7 21v-7.5h10V21'); s('M7 16.5h10');
    } },
    church: { tags: ['iglesia', 'templo', 'church'], categories: B, draw: ({ s }) => {
      s('M12 2.5v4'); s('M10.5 4h3'); s('M8 21.5V10l4-3.5 4 3.5v11.5'); s('M8 14H4.5a1 1 0 0 0-1 1v6.5'); s('M16 14h3.5a1 1 0 0 1 1 1v6.5');
      s('M10.5 21.5V18a1.5 1.5 0 0 1 3 0v3.5'); s('M2.5 21.5h19');
    } },
    mosque: { tags: ['mezquita', 'templo', 'mosque'], categories: B, draw: ({ s }) => {
      s('M6.5 14c0-3.5 2.5-5 4-6L12 6.5 13.5 8c1.5 1 4 2.5 4 6z'); s('M12 6.5V3.5'); s('M5.5 14h13v7.5'); s('M5.5 14v7.5');
      s('M3 21.5V10'); s('M21 21.5V10'); s('M2 21.5h20'); s('M10.5 21.5v-2.5a1.5 1.5 0 0 1 3 0v2.5');
    } },
    synagogue: { tags: ['sinagoga', 'templo', 'synagogue'], categories: B, draw: ({ s }) => {
      s('M4 21.5V9l8-5.5L20 9v12.5'); s('M2.5 21.5h19'); s(star(12, 14.5, 4.5, 2.6, 6));
    } },
    pagoda: { tags: ['pagoda', 'templo', 'asia'], categories: B, draw: ({ s }) => {
      s('M5.5 7.5c2.5-.5 4.5-2 6.5-4.5 2 2.5 4 4 6.5 4.5z'); s('M8 7.5V11'); s('M16 7.5V11');
      s('M3.5 11c1 .7 2 1 3.5 1h10c1.5 0 2.5-.3 3.5-1'); s('M7 12v4'); s('M17 12v4');
      s('M2.5 16c1 .7 2 1 3.5 1h12c1.5 0 2.5-.3 3.5-1'); s('M6 17v4.5'); s('M18 17v4.5'); s('M3.5 21.5h17');
    } },
    castle: { tags: ['castillo', 'fortaleza', 'castle'], categories: B, draw: ({ s }) => {
      s('M3.5 21.5V6.5h3V9h3V6.5h5V9h3V6.5h3v15z'); s('M9.5 21.5V17a2.5 2.5 0 0 1 5 0v4.5'); s('M7 12.5v1.5'); s('M17 12.5v1.5'); s('M12 12.5v1.5');
    } },
    stadium: { tags: ['estadio', 'arena', 'stadium'], categories: B, draw: ({ s }) => {
      s(ellipse(12, 10, 9.5, 4)); s('M2.5 10v6c0 2.5 4.3 4.5 9.5 4.5s9.5-2 9.5-4.5v-6'); s(ellipse(12, 10.5, 4.5, 1.5)); s('M12 14.5v6');
    } },
    lighthouse: { tags: ['faro', 'costa', 'lighthouse'], categories: B, draw: ({ s }) => {
      s('M9 21.5 10 10h4l1 11.5'); s('M9.5 10V6.5h5V10'); s('M9 6.5l3-3.5 3 3.5z'); s('M17.5 7l3-1'); s('M17.5 10l3 1'); s('M6.5 7l-3-1'); s('M6.5 10l-3 1'); s('M9.6 15.5h4.8'); s('M5 21.5h14');
    } },
    bridge: { tags: ['puente', 'cruce', 'bridge'], categories: B, draw: ({ s }) => {
      s('M2 15h20'); s('M7 5v16'); s('M17 5v16'); s('M2.5 9c2 0 3.5-1 4.5-3.5 2.5 4.5 7.5 4.5 10 0 1 2.5 2.5 3.5 4.5 3.5');
      s('M10 9.5V15'); s('M14 9.5V15');
    } },
    barn: { tags: ['granero', 'establo', 'granja'], categories: B, draw: ({ s }) => {
      s('M3 21.5V10.5L6 5.5 12 3l6 2.5 3 5v11z'); s('M8 21.5V14h8v7.5'); s('M8 14l8 7.5'); s('M16 14l-8 7.5'); s('M10.5 9.5h3');
    } },
    igloo: { tags: ['iglú', 'nieve', 'igloo'], categories: B, draw: ({ s }) => {
      s('M2.5 19.5A9.5 11 0 0 1 21.5 19.5z'); s('M9 19.5v-2a3 3 0 0 1 6 0v2'); s('M3.5 14.5h5'); s('M15.5 14.5h5'); s('M6.5 10.5h11');
      s('M12 10.5v-3'); s('M9 14.5v-4'); s('M15 14.5v-4');
    } },
    capitol: { tags: ['capitolio', 'gobierno', 'parlamento'], categories: B, draw: ({ s }) => {
      s('M2.5 21.5h19'); s('M4 14h16'); s('M6.5 14v7.5'); s('M10 14v7.5'); s('M14 14v7.5'); s('M17.5 14v7.5'); s('M7 14a5 5 0 0 1 10 0'); s('M12 9V5.5');
    } },
    windmill: { tags: ['molino', 'molino de viento', 'windmill'], categories: B, draw: ({ s, dot }) => {
      s('M8.5 21.5 10 11h4l1.5 10.5'); s('M6 21.5h12'); s('M5 2.5l14 14'); s('M19 2.5l-14 14'); dot(12, 9.5, 1.5);
    } },
    'clock-tower': { tags: ['torre del reloj', 'big ben', 'campanario'], categories: B, draw: ({ s, circle }) => {
      s('M7 21.5V9.5h10v12'); s('M7 9.5l5-7 5 7'); circle(12, 13.5, 2.5); s('M4.5 21.5h15'); s('M10.5 21.5v-3h3v3');
    } },
    'control-tower': { tags: ['torre de control', 'aeropuerto', 'airport'], categories: B, also: ['transport'], draw: ({ s }) => {
      s('M5 5h14l-2 5H7z'); s('M9 10v11.5'); s('M15 10v11.5'); s('M12 5V2.5'); s('M6 21.5h12'); s('M9 15h6');
    } },
    'water-tower': { tags: ['depósito de agua', 'torre de agua', 'water tower'], categories: B, draw: ({ s }) => {
      s('M6 5a6 2.5 0 0 1 12 0v6a6 2.5 0 0 1-12 0z'); s('M7 13l-1.5 8.5'); s('M17 13l1.5 8.5'); s('M12 13.5v8'); s('M6.5 17h11');
    } },
    cabin: { tags: ['cabaña', 'casa de campo', 'cabin'], categories: B, draw: ({ s }) => {
      s('M2.5 11 12 3.5l9.5 7.5'); s('M4.5 9.5v12h15v-12'); s('M4.5 13.5h4'); s('M15.5 13.5h4'); s('M4.5 17.5h4'); s('M15.5 17.5h4');
      s('M10.5 21.5V15h3v6.5');
    } },
    'street-light': { tags: ['farola', 'alumbrado', 'street light'], categories: B, draw: ({ s }) => {
      s('M7 21.5V7a4 4 0 0 1 4-4h4'); s('M12.5 8.5h6L17 4.5h-3z'); s('M15.5 11.5v1.5'); s('M4.5 21.5h5');
    } },
    'fire-hydrant': { tags: ['hidrante', 'boca de incendios', 'fire hydrant'], categories: B, draw: ({ s }) => {
      s('M8 21.5V9a4 4 0 0 1 8 0v12.5'); s('M6 21.5h12'); s('M7 9h10'); s('M5 13h3'); s('M16 13h3'); s('M12 5V3');
    } },
  },
};

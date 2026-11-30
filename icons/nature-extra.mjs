import { paper, toItem, pathData, pt, poly, star, ellipse, rays, regular } from '../scripts/lib/geometry.mjs';

// ---------- helpers locales ----------
const P = (x, y) => new paper.Point(x, y);
const f3 = (n) => +n.toFixed(3);
/** Gira un path `deg` grados alrededor de (cx, cy). */
const rot = (d, deg, cx = 12, cy = 12) => { const it = toItem(d); it.rotate(deg, P(cx, cy)); return pathData(it); };
/** Escala un path con origen (ox, oy) y lo lleva a (x, y). */
const tr = (d, ox, oy, x, y, k = 1) => { const it = toItem(d); it.scale(k, P(ox, oy)); it.translate(P(x - ox, y - oy)); return pathData(it); };
const mirror = (d, cx = 12) => { const it = toItem(d); it.scale(-1, 1, P(cx, 12)); return pathData(it); };
/** Arco de elipse (rotada) como polilínea suave, t en grados (0 = derecha, 90 = abajo). */
const ellArc = (cx, cy, rx, ry, rotDeg, t0, t1, n = 48) => {
  const a = (rotDeg * Math.PI) / 180, pts = [];
  for (let i = 0; i <= n; i++) {
    const t = ((t0 + ((t1 - t0) * i) / n) * Math.PI) / 180;
    const x = rx * Math.cos(t), y = ry * Math.sin(t);
    pts.push([f3(cx + x * Math.cos(a) - y * Math.sin(a)), f3(cy + x * Math.sin(a) + y * Math.cos(a))]);
  }
  return poly(pts, false);
};
/** Espiral de Arquímedes (ángulos en grados, 0 = arriba, sentido horario). */
const spiral = (cx, cy, r0, r1, a0, a1, n = 60) => {
  const pts = [];
  for (let i = 0; i <= n; i++) { const u = i / n; pts.push(pt(cx, cy, r0 + (r1 - r0) * u, a0 + (a1 - a0) * u)); }
  return poly(pts, false);
};
// nubes (misma forma que las de weather.mjs)
const CLOUD = 'M7 19a5 5 0 0 1-.6-9.96A6.5 6.5 0 0 1 18.5 9.5a4.75 4.75 0 0 1-1 9.5z';
const CLOUD_HI = 'M7 15.5a4.5 4.5 0 0 1-.55-8.97A6 6 0 0 1 17.8 6.8a4.3 4.3 0 0 1-.8 8.7z';
const cloud = (x, bottom, k) => tr(CLOUD, 12, 19, x, bottom, k);
const MOON = 'M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z';
const DROP = 'M12 2.5s6.5 7 6.5 12a6.5 6.5 0 0 1-13 0c0-5 6.5-12 6.5-12z';
const TUBE = 'M15 13.5V5.5a3 3 0 0 0-6 0v8a4.5 4.5 0 1 0 6 0z';
const rotPt = (x, y, deg, cx = 12, cy = 12) => { const a = (deg * Math.PI) / 180, dx = x - cx, dy = y - cy; return [f3(cx + dx * Math.cos(a) - dy * Math.sin(a)), f3(cy + dx * Math.sin(a) + dy * Math.cos(a))]; };
const lerp = (a, b, t) => [f3(a[0] + (b[0] - a[0]) * t), f3(a[1] + (b[1] - a[1]) * t)];

const W = ['weather'];
const AN = ['animals'];
const SC = ['science'];
const SP = ['space'];

export default {
  category: 'nature',
  icons: {
    // ================= CLIMA =================
    'cloud-fog': { categories: W, tags: ['niebla', 'bruma', 'fog'], draw: ({ s }) => {
      s(cloud(12, 14.5, 0.8)); s('M3.5 18.5h13'); s('M19.5 18.5h1'); s('M6.5 21.5h14');
    } },
    'cloud-hail': { categories: W, tags: ['granizo', 'tormenta', 'hail'], draw: ({ s, circle }) => {
      s(CLOUD_HI); circle(7.5, 20, 1.25, 1.5); circle(12, 20.5, 1.25, 1.5); circle(16.5, 20, 1.25, 1.5);
    } },
    'cloud-drizzle': { categories: W, tags: ['llovizna', 'lluvia ligera', 'drizzle'], draw: ({ s }) => {
      s(CLOUD_HI); for (const [x, y] of [[8, 18.5], [12, 18.5], [16, 18.5], [10, 21.5], [14, 21.5]]) s(`M${x} ${y}l-.4 1`);
    } },
    'cloud-moon': { categories: W, tags: ['noche nublada', 'nubes', 'cloudy night'], draw: ({ s, cut, cutS }) => {
      const c = cloud(9.5, 21, 0.72);
      s('M21.5 10.5A6.2 6.2 0 1 1 13 2.8a5 5 0 0 0 8.5 7.7z'); cutS(c, 4); cut(c); s(c);
    } },
    'cloud-sun-rain': { categories: W, tags: ['chubascos', 'sol y lluvia', 'showers'], draw: ({ s, circle, cut, cutS }) => {
      const c = cloud(9.5, 16.5, 0.72);
      circle(16, 7.5, 3.5); for (const d of rays(16, 7.5, 5.5, 6.5, 8)) s(d);
      cutS(c, 4); cut(c); s(c);
      s('M6.5 19.5 5.7 21.5'); s('M10.5 19.5l-.8 2'); s('M14.5 19.5l-.8 2');
    } },
    'cloud-moon-rain': { categories: W, tags: ['lluvia nocturna', 'noche', 'night rain'], draw: ({ s, cut, cutS }) => {
      const c = cloud(9.5, 16.5, 0.72);
      s(mirror(tr(MOON, 12, 12, 16, 8, 0.72), 16)); cutS(c, 4); cut(c); s(c);
      s('M6.5 19.5 5.7 21.5'); s('M10.5 19.5l-.8 2'); s('M14.5 19.5l-.8 2');
    } },
    'cloud-storm': { categories: W, tags: ['tormenta eléctrica', 'rayo y lluvia', 'thunderstorm'], draw: ({ s }) => {
      s(CLOUD_HI); s('M12.5 13 10 17.5h4L11.5 22'); s('M7 18.5 6 21'); s('M18 18.5 17 21');
    } },
    clouds: { categories: W, tags: ['nubes', 'nublado', 'cloudy'], draw: ({ s, cut, cutS }) => {
      const back = cloud(15, 13, 0.6), front = cloud(10.5, 20.5, 0.8);
      s(back); cutS(front, 4); cut(front); s(front);
    } },
    tornado: { categories: W, tags: ['tornado', 'huracán', 'remolino'], draw: ({ s }) => {
      s('M3 4h18'); s('M5 8h14'); s('M8 12h10'); s('M10 16h6'); s('M12 20h2');
    } },
    hurricane: { categories: W, tags: ['huracán', 'ciclón', 'hurricane'], draw: ({ s, circle }) => {
      circle(12, 12, 3); s('M9 12C9 7.5 11.5 3.5 17.5 3'); s('M15 12c0 4.5-2.5 8.5-8.5 9');
    } },
    'thermometer-sun': { categories: W, tags: ['calor', 'temperatura alta', 'hot'], draw: ({ s }) => {
      s('M10.5 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z');
      s('M14.7 7.5a2.8 2.8 0 0 1 5.6 0 2.8 2.8 0 0 1-5.6 0z'); for (const d of rays(17.5, 7.5, 4.5, 5.5, 8)) s(d);
    } },
    'thermometer-snowflake': { categories: W, tags: ['frío', 'helada', 'cold'], draw: ({ s }) => {
      s('M10.5 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z');
      for (const a of [0, 60, 120]) { const [x1, y1] = pt(17.5, 8, 4.5, a), [x2, y2] = pt(17.5, 8, 4.5, a + 180); s(`M${x1} ${y1}L${x2} ${y2}`); }
    } },
    'thermometer-high': { categories: W, tags: ['temperatura alta', 'calor', 'termómetro lleno'], draw: ({ s, dot }) => {
      s(TUBE); s('M12 16.9V6'); dot(12, 16.9, 2);
    } },
    'thermometer-low': { categories: W, tags: ['temperatura baja', 'frío', 'termómetro vacío'], draw: ({ s, dot }) => {
      s(TUBE); s('M12 16.9V13'); dot(12, 16.9, 2);
    } },
    humidity: { categories: W, tags: ['humedad', 'porcentaje', 'humidity'], draw: ({ s, dot }) => {
      s(DROP); s('M14.5 12.5 9.5 18.5'); dot(9.75, 13.25, 1.1); dot(14.25, 17.75, 1.1);
    } },
    droplets: { categories: W, tags: ['gotas', 'agua', 'rocío'], draw: ({ s }) => {
      s('M9 6.5s5.5 5.6 5.5 9.5a5.5 5.5 0 0 1-11 0c0-3.9 5.5-9.5 5.5-9.5z');
      s('M17.5 2.5s3.5 3.6 3.5 6a3.5 3.5 0 0 1-7 0c0-2.4 3.5-6 3.5-6z');
    } },
    windsock: { categories: W, tags: ['manga de viento', 'viento', 'windsock'], draw: ({ s }) => {
      s('M4 21.5V2.5'); s('M4 4.5 20.5 7v5L4 14.5z'); s('M9.5 5.4v8.2'); s('M15 6.2v6.6');
    } },
    sunset: { categories: W, tags: ['atardecer', 'puesta de sol', 'sunset'], draw: ({ s }) => {
      s('M17 18a5 5 0 0 0-10 0'); s('M2 18h20'); s('M12 8V2'); s('M9 5l3 3 3-3'); s('M4.2 10.2l1.4 1.4'); s('M19.8 10.2l-1.4 1.4'); s('M5 22h14');
    } },
    'moon-star': { categories: W, tags: ['noche', 'luna y estrellas', 'night'], draw: ({ s }) => {
      s('M19.5 15.5A8 8 0 1 1 8.5 4.5a6.5 6.5 0 0 0 11 11z');
      s(star(17, 6, 3.5, 1.3, 4));
    } },
    'moon-half': { categories: W, tags: ['media luna', 'cuarto', 'fase lunar'], draw: ({ circle, solid }) => {
      circle(12, 12, 9); solid('M12 3a9 9 0 0 0 0 18z');
    } },
    'moon-full': { categories: W, tags: ['luna llena', 'cráteres', 'full moon'], draw: ({ circle, dot }) => {
      circle(12, 12, 9); dot(9, 9, 1.75); circle(15.5, 14, 1.75, 1.5); dot(9.5, 16, 1);
    } },
    'umbrella-rain': { categories: W, tags: ['paraguas', 'lluvia', 'temporada de lluvias'], draw: ({ s }) => {
      s('M3.5 14a8.5 8.5 0 0 1 17 0z'); s('M12 14v5.5a2 2 0 0 1-4 0'); s('M5 2.5l-.5 1.5'); s('M12 1.5 11.5 3'); s('M19 2.5l-.5 1.5');
    } },
    'sun-dim': { categories: W, tags: ['sol tenue', 'brillo bajo', 'dim'], draw: ({ circle, dot }) => {
      circle(12, 12, 4.5); for (let i = 0; i < 8; i++) { const [x, y] = pt(12, 12, 8.5, i * 45); dot(x, y, 1.25); }
    } },

    // ================= NATURALEZA =================
    'tree-round': { tags: ['árbol', 'parque', 'tree'], draw: ({ s }) => {
      s('M7.5 16.5a4.5 4.5 0 0 1-1.6-8.7A6 6 0 0 1 18.1 7.8a4.5 4.5 0 0 1-1.6 8.7z'); s('M12 21.5V11.5'); s('M12 14.5 9.5 12.5');
    } },
    trees: { tags: ['bosque', 'árboles', 'forest'], draw: ({ s, circle }) => {
      s('M7 3 2.5 10h2.5L2 15h10L9 10h2.5z'); s('M7 15v6.5'); circle(16.5, 9, 4.5); s('M16.5 13.5v8'); s('M2.5 21.5h19');
    } },
    'palm-tree': { tags: ['palmera', 'playa', 'tropical'], draw: ({ s }) => {
      s('M10.5 8.5c1.2 4 1.7 8.5 1.2 13');
      s('M10.5 8.5C9.5 5.5 6 4 2.5 5.5 5 6 7.5 7 10.5 8.5z');
      s('M10.5 8.5c1-3.5 4.5-5.5 8.5-4.5-3 .5-5.5 2-8.5 4.5z');
      s('M10.5 8.5c-3 .5-6 3-6.5 6.5 2-2.5 4-4.5 6.5-6.5z');
      s('M10.5 8.5c3.5-.5 7.5 1.5 9 5-2.5-2-5.5-3.5-9-5z');
      s('M7.5 21.5h9');
    } },
    tulip: { tags: ['tulipán', 'flor', 'primavera'], draw: ({ s }) => {
      s('M12 12.5c-3.3 0-5.5-2.3-5.5-6V3l3 2 2.5-2.5L14.5 5l3-2v3.5c0 3.7-2.2 6-5.5 6z');
      s('M12 12.5v9'); s('M12 19c.8-2.4 3-3.8 6-3.8-.4 2.6-2.6 4.3-6 4.3');
    } },
    blossom: { tags: ['flor de cerezo', 'sakura', 'pétalos'], draw: ({ s, dot }) => {
      const V = [0, 1, 2, 3, 4].map((i) => pt(12, 12.5, 3.2, 36 + i * 72));
      let d = `M${V[0].join(' ')}`;
      for (let i = 0; i < 5; i++) d += `A3.1 3.1 0 1 1 ${V[(i + 1) % 5].join(' ')}`;
      s(d + 'z'); dot(12, 12.5, 1.4);
    } },
    sunflower: { tags: ['girasol', 'flor', 'verano'], draw: ({ s, circle }) => {
      s(star(12, 9, 7, 4.6, 12)); circle(12, 9, 2); s('M12 16.5v5'); s('M12 19.5c-1-1.5-2.5-2-4.5-2 .3 1.8 2 3 4.5 3');
    } },
    lotus: { tags: ['loto', 'flor', 'zen'], draw: ({ s }) => {
      s('M12 4.5c2.3 2 3.5 4.6 3.5 7.5S14.3 17 12 18.5C9.7 17 8.5 15 8.5 12s1.2-5.5 3.5-7.5z');
      s('M8.6 9.3C6.3 8.6 4 8.6 2.5 9.2c0 5.5 4 9.3 9.5 9.3');
      s('M15.4 9.3c2.3-.7 4.6-.7 6.1-.1 0 5.5-4 9.3-9.5 9.3');
    } },
    mushroom: { tags: ['seta', 'hongo', 'champiñón'], draw: ({ s, dot }) => {
      s('M3.5 12.5a8.5 8.5 0 0 1 17 0A1.5 1.5 0 0 1 19 14H5a1.5 1.5 0 0 1-1.5-1.5z');
      s('M9 14v5.5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2V14'); dot(9, 9, 1.4); dot(14.5, 7.5, 1.1); dot(15.5, 11, 0.9);
    } },
    'maple-leaf': { tags: ['hoja de arce', 'otoño', 'canadá'], draw: ({ s }) => {
      const R = [[12, 2], [14, 6.5], [16.5, 5.5], [16, 10], [19.5, 8], [19, 11], [21.5, 12], [17.5, 15], [18, 17], [12.8, 16]];
      const L = R.slice(1).reverse().map(([x, y]) => [24 - x, y]);
      s(poly([...R, [12, 17.2], ...L].filter((p, i, a) => i === 0 || p[0] !== a[i - 1][0] || p[1] !== a[i - 1][1])));
      s('M12 17.2V22');
    } },
    clover: { tags: ['trébol', 'suerte', 'clover'], draw: ({ s }) => {
      const heart = 'M12 11 8.6 7.2A2.3 2.3 0 0 1 12 4.1 2.3 2.3 0 0 1 15.4 7.2z';
      for (const a of [0, 120, 240]) s(rot(heart, a, 12, 11));
      s('M12 11c0 4 1 7.5 3.5 10.5');
    } },
    branch: { tags: ['rama', 'hojas', 'ramita'], draw: ({ s }) => {
      s('M4 20C9 15 14 10 20 4');
      s(ellipse(9, 11.5, 3, 1.6, -100)); s(ellipse(12.5, 18, 3, 1.6, 10));
      s(ellipse(14.5, 6.5, 2.6, 1.4, -100)); s(ellipse(17.5, 11, 2.6, 1.4, 10));
    } },
    grass: { tags: ['hierba', 'césped', 'pasto'], draw: ({ s }) => {
      s('M6 21C6 16 5 12.5 2.5 9.5c4 1.5 6 6 6 11.5');
      s('M10.5 21c0-6 1-10.5 3-14.5 1.5 4 2 9 1 14.5');
      s('M16.5 21c.5-4 2-7.5 5-9.5-1.3 2.8-2.2 6-2.2 9.5');
      s('M2.5 21.5h19');
    } },
    volcano: { tags: ['volcán', 'erupción', 'lava'], draw: ({ s }) => {
      s('M2.5 21.5 8.5 11.5h7l6 10z'); s('M8.5 11.5l2 2.5 1.5-1.5 1.5 1.5 2-2.5');
      s('M12 8.5V5.5'); s('M8.5 8.5 7 6'); s('M15.5 8.5 17 6'); s('M12 2.5v.5');
    } },
    'mountain-snow': { tags: ['montaña nevada', 'cumbre', 'pico'], draw: ({ s }) => {
      s('M2.5 20.5 10 5l4 8 2-3.5 5.5 11z'); s('M6.6 12 8.7 14l1.8-2 2 2 1.2-1.5');
    } },
    wave: { tags: ['ola', 'mar', 'surf'], draw: ({ s }) => {
      s('M2.5 17c2.5 0 4-1.5 5-4 1.5-4 4-7 8-7 3.2 0 5.5 2.2 5.5 4.8 0 1.8-1.3 3.2-3 3.2-1.4 0-2.5-1-2.5-2.3');
      s('M2.5 21c1.6 0 2.4-1 4-1s2.4 1 4 1 2.4-1 4-1 2.4 1 4 1 2.4-1 3-1');
    } },
    flames: { tags: ['fuego', 'llamas', 'incendio'], draw: ({ s, cut, cutS }) => {
      const big = 'M10 21.5a5.5 5.5 0 0 1-5.5-5.5c0-3.5 2.5-5.5 3.3-9.5 1.6 1.2 2.7 3 2.7 5.2.6-.6 1-1.4 1.2-2.4 1.8 1.4 3.8 3.8 3.8 6.7a5.5 5.5 0 0 1-5.5 5.5z';
      s('M16 21.5a4.5 4.5 0 0 0 4.5-4.5c0-3.5-2.2-5.5-3-9-1.2 1-2 2.3-2.4 3.7'); cutS(big, 4); cut(big); s(big);
    } },
    acorn: { tags: ['bellota', 'otoño', 'roble'], draw: ({ s }) => {
      s('M4.5 10.5c0-3.2 3.4-5.5 7.5-5.5s7.5 2.3 7.5 5.5z'); s('M12 5V2.5'); s('M6.5 10.5c0 5.5 2.5 9 5.5 11 3-2 5.5-5.5 5.5-11');
    } },
    seashell: { tags: ['concha', 'playa', 'mar'], draw: ({ s }) => {
      s('M12 20 3.2 9.8C4.7 6 8 3.5 12 3.5s7.3 2.5 8.8 6.3z'); s('M12 20 8 4.4'); s('M12 20V3.5'); s('M12 20l4-15.6'); s('M9.5 21.5h5');
    } },
    bamboo: { tags: ['bambú', 'zen', 'planta'], draw: ({ s }) => {
      s('M9 2.5v19'); s('M7.5 8h3'); s('M7.5 15h3');
      s('M15 6.5v15'); s('M13.5 12h3');
      s('M9 8c2-.2 3.5-1.5 4.5-3.5'); s('M15 12c2.5 0 4.5-1.5 5.5-4');
    } },

    // ================= ANIMALES =================
    cat: { categories: AN, tags: ['gato', 'mascota', 'felino'], draw: ({ s, dot }) => {
      s('M4.5 9.5 4 3.5l4.5 3a9 9 0 0 1 7 0l4.5-3-.5 6a8 8 0 0 1 1 3.5c0 4.5-3.8 8-8.5 8s-8.5-3.5-8.5-8a8 8 0 0 1 1-3.5z');
      dot(9, 13, 1.2); dot(15, 13, 1.2); dot(12, 16.25, 0.9);
    } },
    dog: { categories: AN, tags: ['perro', 'mascota', 'cachorro'], draw: ({ s, solid, dot, cut, cutS }) => {
      const head = 'M6.5 9c0-3 2.5-5 5.5-5s5.5 2 5.5 5v5a5.5 5.5 0 0 1-11 0z';
      s('M8 5.5C5 4.5 2.5 6.5 2.5 10c0 2.6.8 5 2.5 6.5L7 13z'); s('M16 5.5c3-1 5.5 1 5.5 4.5 0 2.6-.8 5-2.5 6.5L17 13z');
      cutS(head, 4); cut(head); s(head);
      dot(10, 11, 1.1); dot(14, 11, 1.1); dot(12, 14.5, 1.5); s('M10.5 17.2c1 .6 2 .6 3 0');
    } },
    rabbit: { categories: AN, tags: ['conejo', 'liebre', 'pascua'], draw: ({ s, circle, dot, cutDisc }) => {
      s(ellipse(9.2, 6.5, 1.8, 4.2, -8)); s(ellipse(14.8, 6.5, 1.8, 4.2, 8)); cutDisc(12, 16, 7.5);
      circle(12, 16, 5.5); dot(10, 15.5, 1); dot(14, 15.5, 1); dot(12, 18, 0.9);
    } },
    pig: { categories: AN, tags: ['cerdo', 'cochinito', 'granja'], draw: ({ s, circle, dot }) => {
      s('M5.5 8.5 4.5 3.5l5 2'); s('M18.5 8.5l1-5-5 2'); circle(12, 13, 8);
      s(ellipse(12, 15.5, 3.5, 2.5)); dot(10.75, 15.5, 0.7); dot(13.25, 15.5, 0.7); dot(8.5, 10.5, 1.1); dot(15.5, 10.5, 1.1);
    } },
    cow: { categories: AN, tags: ['vaca', 'granja', 'leche'], draw: ({ s, dot, cut, cutS }) => {
      const head = 'M8 5h8a1.5 1.5 0 0 1 1.5 1.6L17 13H7l-.5-6.4A1.5 1.5 0 0 1 8 5z';
      s('M8 5C6 5 4.5 4 4.5 2.5'); s('M16 5c2 0 3.5-1 3.5-2.5'); s('M6.8 8.5H3c0 1.6 1.6 2.5 3.8 2.5'); s('M17.2 8.5H21c0 1.6-1.6 2.5-3.8 2.5');
      s(head); const m = ellipse(12, 16.5, 5, 4);
      cutS(m, 2); cut(m); s(m); dot(9.5, 9, 1.1); dot(14.5, 9, 1.1); dot(10, 17, 0.9); dot(14, 17, 0.9);
    } },
    bear: { categories: AN, tags: ['oso', 'peluche', 'salvaje'], draw: ({ s, circle, dot, cutDisc }) => {
      circle(5.8, 6.3, 2.5); circle(18.2, 6.3, 2.5); cutDisc(12, 13, 9.5);
      circle(12, 13, 8); s(ellipse(12, 16, 3.5, 2.8)); dot(12, 15.2, 1.1); dot(8.75, 11, 1.1); dot(15.25, 11, 1.1);
    } },
    fox: { categories: AN, tags: ['zorro', 'salvaje', 'bosque'], draw: ({ s, dot }) => {
      s('M3 3 8 7.5h8L21 3l-.5 8.5L12 21l-8.5-9.5z'); s('M3.6 11.5c3 0 5.5 1.5 6.8 4.5'); s('M20.4 11.5c-3 0-5.5 1.5-6.8 4.5');
      dot(8.5, 11, 1.1); dot(15.5, 11, 1.1); dot(12, 18, 1);
    } },
    owl: { categories: AN, tags: ['búho', 'lechuza', 'sabiduría'], draw: ({ s, circle, dot }) => {
      s('M4 3.5 7.5 6.5h9l3.5-3V14a8 8 0 0 1-16 0z');
      circle(8.75, 11, 2, 1.5); circle(15.25, 11, 2, 1.5); dot(8.75, 11, 0.6); dot(15.25, 11, 0.6); s('M11 14.5l1 1.5 1-1.5');
    } },
    frog: { categories: AN, tags: ['rana', 'sapo', 'charca'], draw: ({ s, circle, dot, cutDisc }) => {
      const head = 'M2.5 14.5c0-3 2.2-5.5 5-6h9c2.8.5 5 3 5 6 0 4-4.2 6.5-9.5 6.5s-9.5-2.5-9.5-6.5z';
      s(head); cutDisc(7.5, 7.5, 4); cutDisc(16.5, 7.5, 4); circle(7.5, 7.5, 2.75); circle(16.5, 7.5, 2.75);
      dot(7.5, 7.5, 1); dot(16.5, 7.5, 1); s('M8 15.5c2.5 1.5 5.5 1.5 8 0');
    } },
    horse: { categories: AN, tags: ['caballo', 'equino', 'granja'], draw: ({ s, dot }) => {
      s('M10.5 21.5c0-2.5.5-4.5 1.5-6.2-2 .4-4.3.3-6.3-.3C4.3 14.5 3.3 13 3.7 11.6L6 6.5l4-4 1.5 2.5c5 .2 8.5 4.5 8.5 10v6.5');
      dot(8.5, 8.5, 1.1); s('M13 5.5c2 1 3 3 3.5 5.5');
    } },
    bird: { categories: AN, tags: ['pájaro', 'ave', 'pajarito'], draw: ({ s, dot }) => {
      s('M18.8 5.8 21.5 8l-2.3 1.2c.4 5.5-3.8 9.8-9.2 9.8H2.5l4.5-4c.8-3.6 3.2-6.4 5.4-8a3.6 3.6 0 0 1 6.4-1.2z');
      dot(16.2, 7.5, 1); s('M8.5 15c2.8 0 5-1.5 6-4.5'); s('M11 19v2.5'); s('M14 18.5v3');
    } },
    duck: { categories: AN, tags: ['pato', 'patito', 'granja'], draw: ({ s, dot }) => {
      s('M7 11.5a4 4 0 1 1 6.5 0c2.3.5 4.7.3 7-1 .8 1.3 1 3 .5 4.8-1 3.5-4.5 5.2-9 5.2-4.2 0-7.5-1.7-7.5-5 0-1.7.9-3.1 2.5-4z');
      s('M5.5 6.8H2.5c.3 1.6 1.5 2.6 3.3 2.7'); dot(9.75, 7.5, 1); s('M9 15.5c2 1.3 4.5 1.3 6.5-.5');
    } },
    penguin: { categories: AN, tags: ['pingüino', 'polar', 'hielo'], draw: ({ s, dot }) => {
      s('M12 2.5c3.3 0 5.5 2.8 5.5 6.5v6c0 3.8-2.4 6-5.5 6s-5.5-2.2-5.5-6V9c0-3.7 2.2-6.5 5.5-6.5z');
      s('M9.5 13c0-2 1.2-3.5 2.5-3.5s2.5 1.5 2.5 3.5v2.5c0 2-1 3.5-2.5 3.5s-2.5-1.5-2.5-3.5z');
      s('M6.5 10.5 3.5 15'); s('M17.5 10.5l3 4.5'); dot(10.25, 6.5, 1); dot(13.75, 6.5, 1);
    } },
    whale: { categories: AN, tags: ['ballena', 'mar', 'océano'], draw: ({ s, dot }) => {
      s('M2.5 12.5h11c2.5 0 4-1 5-3L16.5 7l3 .5 2-2-.5 3.5-1.5 2c-.5 5-4 9-9 9-4.5 0-8-3-8-7.5z');
      dot(7, 15, 1); s('M7.5 9.5v-4'); s('M7.5 6.5C6.8 5 5.5 4.5 4.5 5'); s('M7.5 6.5C8.2 5 9.5 4.5 10.5 5');
    } },

    shark: { categories: AN, tags: ['tiburón', 'mar', 'depredador'], draw: ({ s, dot }) => {
      s('M2.5 13c2-2.3 4.8-3.4 7.8-3.7L13 5l1.3 4.4c2 .3 3.6.9 4.9 1.8L21.5 8l-.6 4.3.6 4.2-2.3-3c-2 1.6-5 2.6-8.2 2.6L9.5 18.5l-.7-2.6C6 15.5 4 14.6 2.5 13z');
      dot(6.2, 12.2, 0.9); s('M10 11.8v2');
    } },
    turtle: { categories: AN, tags: ['tortuga', 'lento', 'reptil'], draw: ({ s, circle, cut, cutS }) => {
      const shell = ellipse(12, 12.75, 5.5, 6.5);
      circle(12, 4, 1.75); s('M8 8.5 5 6'); s('M16 8.5l3-2.5'); s('M8 17l-3 2.5'); s('M16 17l3 2.5'); s('M12 19v2.5');
      cutS(shell, 4); cut(shell); s(shell); s(regular(12, 12.75, 2.6, 6, 30));
    } },
    snail: { categories: AN, tags: ['caracol', 'lento', 'babosa'], draw: ({ s, circle }) => {
      circle(10, 11.5, 6); s(spiral(10, 11.5, 0.6, 3.6, 90, 90 + 540));
      s('M2.5 19.5h15a3.5 3.5 0 0 0 3.5-3.5v-6'); s('M21 10l-1.5-3.5'); s('M21 10l.8-3.5');
    } },
    butterfly: { categories: AN, tags: ['mariposa', 'insecto', 'primavera'], draw: ({ s }) => {
      const w = 'M11 11C9.5 7 6.5 4 4 4.5 2.5 5 2.5 8.5 4 10.5c.8 1 2 1.6 3.5 1.8-1.7.6-3 1.9-3 3.7 0 2 1.7 3.3 3.5 2.8 1.7-.5 2.8-2.6 3-4.8';
      s(w); s(mirror(w)); s('M12 8.5v10.5'); s('M12 8.5 10.5 4'); s('M12 8.5 13.5 4');
    } },
    bee: { categories: AN, tags: ['abeja', 'miel', 'insecto'], draw: ({ s, circle, cut, cutS }) => {
      const body = ellipse(12, 14, 4.25, 6.25), wl = ellipse(6.5, 8.5, 3.4, 2, 35), wr = ellipse(17.5, 8.5, 3.4, 2, -35);
      circle(12, 5, 1.75); s('M11 3.5 9.5 2'); s('M13 3.5 14.5 2'); s(wl); s(wr);
      cutS(body, 4); cut(body); s(body); s('M8 12.5h8'); s('M8 16h8'); s('M12 20.25v1.5');
    } },
    ladybug: { categories: AN, tags: ['mariquita', 'insecto', 'suerte'], draw: ({ s, circle, dot }) => {
      s('M8.6 8.2a3.6 3.6 0 0 1 6.8 0'); s('M9.6 5.5 8 3'); s('M14.4 5.5 16 3');
      circle(12, 14.5, 7); s('M12 8v13'); dot(8.75, 12, 1.2); dot(15.25, 12, 1.2); dot(9, 16.75, 1.2); dot(15, 16.75, 1.2);
    } },

    spider: { categories: AN, tags: ['araña', 'halloween', 'insecto'], draw: ({ s, circle }) => {
      circle(12, 14, 3.25); circle(12, 8.5, 1.75);
      const legs = ['M9.5 12 6.5 8 5 3', 'M9 13.5 4.5 11.5l-2-3', 'M9 15 4.5 16l-2 3', 'M9.8 16.5 7 19.5l-1 2.5'];
      for (const d of legs) { s(d); s(mirror(d)); }
    } },
    'spider-web': { categories: AN, tags: ['telaraña', 'red', 'halloween'], draw: ({ s }) => {
      const N = 6, R = 9.5;
      for (let i = 0; i < N; i++) { const [x, y] = pt(12, 12, R, i * 60); s(`M12 12L${x} ${y}`); }
      for (const r of [4.5, 8.5]) {
        let d = '';
        for (let i = 0; i <= N; i++) {
          const a = i * 60, p1 = pt(12, 12, r, a);
          if (i === 0) d = `M${p1.join(' ')}`;
          else { const c = pt(12, 12, r * 0.8, a - 30); d += `Q${c.join(' ')} ${p1.join(' ')}`; }
        }
        s(d);
      }
    } },
    octopus: { categories: AN, tags: ['pulpo', 'mar', 'tentáculos'], draw: ({ s, dot }) => {
      s('M6 12.5V9a6 6 0 0 1 12 0v3.5z');
      s('M6 12.5c0 3-1.5 5-3.5 5.5'); s('M9.5 12.5v4.5c0 2-1 3.5-2.5 4.5'); s('M14.5 12.5v4.5c0 2 1 3.5 2.5 4.5'); s('M18 12.5c0 3 1.5 5 3.5 5.5');
      dot(9.5, 8.75, 1.1); dot(14.5, 8.75, 1.1);
    } },
    crab: { categories: AN, tags: ['cangrejo', 'mar', 'playa'], draw: ({ s, dot }) => {
      s(ellipse(12, 15, 6, 4));
      const claw = (cx, cy, dir) => { const a0 = dir > 0 ? 70 : -70; const p1 = pt(cx, cy, 2.5, a0 - 15 * dir); const p2 = pt(cx, cy, 2.5, a0 + 300 * dir - 15 * dir);
        return `M${p1.join(' ')}A2.5 2.5 0 1 ${dir > 0 ? 1 : 0} ${p2.join(' ')}`; };
      s('M8.5 11.8 6.5 9'); s('M15.5 11.8l2-2.8'); s(claw(5.5, 6, 1)); s(claw(18.5, 6, -1));
      s('M6.2 14.5H3'); s('M6.6 17 3.5 19'); s('M17.8 14.5H21'); s('M17.4 17l3.1 2');
      dot(10, 14, 1); dot(14, 14, 1);
    } },
    jellyfish: { categories: AN, tags: ['medusa', 'mar', 'océano'], draw: ({ s }) => {
      s('M4.5 11.5a7.5 7.5 0 0 1 15 0z');
      for (const x of [7.5, 12, 16.5]) s(`M${x} 11.5v2.5c0 1.2-1 1.8-1 3s1 1.8 1 3`);
    } },
    bat: { categories: AN, tags: ['murciélago', 'halloween', 'noche'], draw: ({ s }) => {
      s('M12 7.3h1.3l.9-2.1.4 3.1C17 6.7 20 6.5 22 7.7c-1.2 1.5-1.5 3.5-1 6-1.5-1-3.5-1-4.7.5-1.1-1-2.5-.9-3.1.5L12 18.3l-1.2-3.6c-.6-1.4-2-1.5-3.1-.5C6.5 12.7 4.5 12.7 3 13.7c.5-2.5.2-4.5-1-6 2-1.2 5-1 7.4.6l.4-3.1.9 2.1z');
    } },
    'dog-bone': { categories: AN, tags: ['hueso', 'perro', 'mascota'], draw: ({ s }) => {
      s(rot('M7.5 10.2A2.5 2.5 0 1 0 5 12a2.5 2.5 0 1 0 2.5 1.8h9A2.5 2.5 0 1 0 19 12a2.5 2.5 0 1 0-2.5-1.8z', -45));
    } },

    // ================= CIENCIA Y ESPACIO =================
    molecule: { categories: SC, tags: ['molécula', 'química', 'enlace'], draw: ({ s, circle }) => {
      const N = [[6, 6, 2.5], [17.5, 6.5, 2], [12, 14, 3], [5.5, 19, 2], [19, 18.5, 2]];
      for (const [a, b] of [[0, 2], [1, 2], [2, 3], [2, 4]]) {
        const A = N[a], B = N[b], dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy);
        const p = lerp(A, B, (A[2] + 1) / L), q = lerp(A, B, 1 - (B[2] + 1) / L);
        s(`M${p.join(' ')}L${q.join(' ')}`);
      }
      for (const [x, y, r] of N) circle(x, y, r);
    } },
    'test-tube': { categories: SC, tags: ['tubo de ensayo', 'laboratorio', 'química'], draw: ({ s, fill }) => {
      s(rot('M9.5 3.5v14a2.5 2.5 0 0 0 5 0v-14z', 30)); s(rot('M8 3.5h8', 30)); fill(rot('M10 13h4v4.5a2 2 0 0 1-4 0z', 30));
    } },
    'test-tubes': { categories: SC, tags: ['tubos de ensayo', 'laboratorio', 'gradilla'], draw: ({ s, fill }) => {
      s('M5 3v14.5a2.5 2.5 0 0 0 5 0V3'); s('M14 3v14.5a2.5 2.5 0 0 0 5 0V3'); s('M3.5 3h8'); s('M12.5 3h8');
      s('M2.5 8.5h19'); fill('M5.5 13h4v4.5a2 2 0 0 1-4 0z'); fill('M14.5 16h4v1.5a2 2 0 0 1-4 0z');
    } },
    beaker: { categories: SC, tags: ['vaso de precipitados', 'laboratorio', 'medir'], draw: ({ s }) => {
      s('M6 3h12v15.5a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 6 18.5z'); s('M6 3H4'); s('M18 8h-3'); s('M18 12h-2'); s('M18 16h-3');
    } },
    'flask-round': { categories: SC, tags: ['matraz', 'redondo', 'química'], draw: ({ s }) => {
      s('M10 3v5.8a6.5 6.5 0 1 0 4 0V3z'); s('M8.5 3h7'); s('M6.3 15.5h11.4');
    } },
    'petri-dish': { categories: SC, tags: ['placa de petri', 'cultivo', 'bacterias'], draw: ({ s, dot }) => {
      s(ellipse(12, 10.5, 9.5, 4.5)); s('M2.5 10.5v3c0 2.5 4.3 4.5 9.5 4.5s9.5-2 9.5-4.5v-3'); dot(8.5, 10, 1.1); dot(13, 11.5, 1.1); dot(15, 9, 0.9);
    } },
    pipette: { categories: SC, tags: ['pipeta', 'gotero', 'laboratorio'], draw: ({ s }) => {
      s(rot('M10 8V4.5a2 2 0 0 1 4 0V8', 45)); s(rot('M8 8h8', 45)); s(rot('M10.5 8v9l1.5 4.5 1.5-4.5V8', 45));
    } },
    magnet: { categories: SC, tags: ['imán', 'magnetismo', 'atraer'], draw: ({ s }) => {
      s(rot('M5 3h4.5v8a2.5 2.5 0 0 0 5 0V3H19v8a7 7 0 0 1-14 0z', 45, 12, 10.5)); s(rot('M5 7h4.5', 45, 12, 10.5)); s(rot('M14.5 7H19', 45, 12, 10.5));
    } },
    telescope: { categories: ['science', 'space'], tags: ['telescopio', 'astronomía', 'observar'], draw: ({ s }) => {
      s(rot('M6 9.5h10v5H6z', -25, 12, 11)); s(rot('M16 8.5h3.5v7H16z', -25, 12, 11)); s(rot('M3 10.5h3v3H3z', -25, 12, 11));
      s('M11.5 14.5 8 21.5'); s('M12.5 14.5l3.5 7');
    } },
    satellite: { categories: SP, tags: ['satélite', 'órbita', 'espacio'], draw: ({ s }) => {
      for (const d of ['M10 8.5h4v7h-4z', 'M2 9h6v6H2z', 'M16 9h6v6h-6z', 'M8 12h2', 'M14 12h2', 'M5 9v6', 'M19 9v6']) s(rot(d, -45));
      s('M17.5 17.5a5 5 0 0 1-5 5'); s('M15.2 15.2a2.5 2.5 0 0 1-2.5 2.5');
    } },
    planet: { categories: SP, tags: ['planeta', 'saturno', 'anillo'], draw: ({ s, circle, cutS }) => {
      circle(12, 12, 6); const front = ellArc(12, 12, 10.5, 3.2, -25, 10, 170); const back = ellArc(12, 12, 10.5, 3.2, -25, 170, 370);
      cutS(front, 4.5); s(front); s(back);
    } },
    earth: { categories: SP, tags: ['tierra', 'planeta', 'mundo'], draw: ({ s, circle }) => {
      circle(12, 12, 9.5);
      s('M5 6.5c1.5.5 3 0 4 1.5s-1 3 .5 4.5 3 .5 3.5 2.5-1.5 3-1 6.5');
      s('M14.5 3c-.5 1.5.5 3 2 3s2.5 1 2.5 2.5-1 2-2.5 2.5');
      s('M21.3 14c-1.5-.5-3 0-3.5 1.5s-.5 3-1.5 4.5');
    } },
    comet: { categories: SP, tags: ['cometa', 'meteorito', 'espacio'], draw: ({ s, circle }) => {
      circle(16.5, 7.5, 3.5); s('M13.2 9.8 3 20'); s('M13 6 8 11'); s('M18 10.8 13 15.8');
    } },
    galaxy: { categories: SP, tags: ['galaxia', 'espiral', 'universo'], draw: ({ s, dot }) => {
      dot(12, 12, 1.6);
      for (const a of [0, 180]) s(spiral(12, 12, 3, 9.5, a + 20, a + 250));
    } },
    'black-hole': { categories: SP, tags: ['agujero negro', 'vórtice', 'universo'], draw: ({ s, disc }) => {
      disc(12, 12, 3.5); for (const a of [0, 120, 240]) s(spiral(12, 12, 6, 9.5, a, a + 150));
    } },
    ufo: { categories: SP, tags: ['ovni', 'platillo volador', 'extraterrestre'], draw: ({ s, dot }) => {
      s('M7.5 9.4a4.5 4.5 0 0 1 9 0z'); s(ellipse(12, 12.5, 9.5, 3.5)); dot(7, 12.5, 0.9); dot(12, 13.5, 0.9); dot(17, 12.5, 0.9);
      s('M8 18.5 6.5 21.5'); s('M16 18.5l1.5 3'); s('M12 18.5v3');
    } },
    alien: { categories: SP, tags: ['alien', 'extraterrestre', 'marciano'], draw: ({ s, solid }) => {
      s('M12 2.5c4.5 0 8 3 8 7.5 0 5-4.5 11.5-8 11.5S4 15 4 10c0-4.5 3.5-7.5 8-7.5z');
      solid(ellipse(8.75, 11.5, 2.2, 1.1, 30)); solid(ellipse(15.25, 11.5, 2.2, 1.1, -30));
    } },
    astronaut: { categories: SP, tags: ['astronauta', 'casco', 'espacio'], draw: ({ s, circle }) => {
      circle(12, 10.5, 8);
      s('M8.5 7.5h7a2.5 2.5 0 0 1 2.5 2.5c0 2.5-2.7 4-6 4s-6-1.5-6-4a2.5 2.5 0 0 1 2.5-2.5z');
      s('M6.5 16.5v5h11v-5');
    } },
    radioactive: { categories: SC, tags: ['radiactivo', 'nuclear', 'peligro'], draw: ({ s, dot }) => {
      dot(12, 12, 1.6);
      for (const a of [0, 120, 240]) {
        const c = a + 180, r1 = 4, r2 = 9.5;
        const A = pt(12, 12, r1, c - 30), B = pt(12, 12, r2, c - 30), C = pt(12, 12, r2, c + 30), D = pt(12, 12, r1, c + 30);
        s(`M${A.join(' ')}L${B.join(' ')}A${r2} ${r2} 0 0 1 ${C.join(' ')}L${D.join(' ')}A${r1} ${r1} 0 0 0 ${A.join(' ')}z`);
      }
    } },
    biohazard: { categories: SC, tags: ['riesgo biológico', 'peligro', 'biohazard'], draw: ({ circle, cutDisc }) => {
      for (const a of [0, 120, 240]) { const [x, y] = pt(12, 12.5, 4.5, a); circle(x, y, 4.5); }
      for (const a of [0, 120, 240]) { const [x, y] = pt(12, 12.5, 7.5, a); cutDisc(x, y, 2); }
      circle(12, 12.5, 2.5);
    } },
    recycle: { categories: ['nature', 'science'], tags: ['reciclar', 'reciclaje', 'eco'], draw: ({ s }) => {
      const V = [0, 120, 240].map((a) => pt(12, 13, 9, a));
      for (let i = 0; i < 3; i++) {
        const prev = V[(i + 2) % 3], v = V[i], next = V[(i + 1) % 3];
        const a = lerp(v, prev, 0.42), b = lerp(v, next, 0.42), bb = lerp(v, next, 0.42);
        const dir = [next[0] - v[0], next[1] - v[1]], L = Math.hypot(...dir), u = [dir[0] / L, dir[1] / L], n = [-u[1], u[0]];
        const h1 = [f3(bb[0] - u[0] * 2.5 + n[0] * 2.5), f3(bb[1] - u[1] * 2.5 + n[1] * 2.5)];
        const h2 = [f3(bb[0] - u[0] * 2.5 - n[0] * 2.5), f3(bb[1] - u[1] * 2.5 - n[1] * 2.5)];
        s(`M${a.join(' ')}L${v.join(' ')}L${b.join(' ')}`); s(`M${h1.join(' ')}L${b.join(' ')}L${h2.join(' ')}`);
      }
    } },
    'solar-panel': { categories: ['nature', 'science'], tags: ['panel solar', 'energía solar', 'renovable'], draw: ({ s }) => {
      s('M5.5 3h13l2.5 11H3z'); s('M4.3 8.5h15.4'); s('M9.8 3 9 14'); s('M14.2 3l.8 11'); s('M12 14v5'); s('M8 21h8');
    } },
    'wind-turbine': { categories: ['nature', 'science'], tags: ['aerogenerador', 'energía eólica', 'renovable'], draw: ({ s, circle }) => {
      circle(12, 10, 1.5); for (const d of rays(12, 10, 3, 9, 3, 10)) s(d); s('M12 12.5v9'); s('M8 21.5h8');
    } },
    'battery-eco': { categories: ['nature', 'science'], tags: ['batería ecológica', 'energía verde', 'eco'], draw: ({ rect, s }) => {
      rect(2.5, 7, 17, 10, 2); s('M21.5 10.5v3');
      s('M8 14.5c0-2.5 2.2-4.2 6-4.2 0 3-2 4.6-5 4.4'); s('M7.5 15.5c1.5-1.8 3-2.8 4.5-3.2');
    } },
    constellation: { categories: SP, tags: ['constelación', 'estrellas', 'astrología'], draw: ({ s, disc }) => {
      const N = [[4, 18], [8.5, 11.5], [14, 13.5], [17, 5.5], [20.5, 10]];
      for (const [x, y] of N) disc(x, y, 1.75);
      s(poly([...N, N[2]], false));
    } },
    'shooting-star': { categories: SP, tags: ['estrella fugaz', 'deseo', 'meteoro'], draw: ({ s }) => {
      s(star(15.5, 8.5, 6, 2.6)); s('M9.5 14.5 3 21'); s('M12.5 16.5l-3 3'); s('M7 12l-3 3');
    } },
    orbit: { categories: SP, tags: ['órbita', 'planeta', 'trayectoria'], draw: ({ s, circle, disc, cutDisc }) => {
      circle(12, 12, 2.5); s(ellArc(12, 12, 10, 5.5, -30, 0, 180)); s(ellArc(12, 12, 10, 5.5, -30, 180, 360));
      const [px, py] = rotPt(12 + 10 * Math.cos(-2.2), 12 + 5.5 * Math.sin(-2.2), -30);
      cutDisc(px, py, 3.5); disc(px, py, 2);
    } },
    eclipse: { categories: SP, tags: ['eclipse', 'sol', 'luna'], draw: ({ circle, disc }) => {
      circle(12, 12, 8.5); disc(13.5, 10.5, 6);
    } },
    bacteria: { categories: SC, tags: ['bacteria', 'microbio', 'germen'], draw: ({ s, dot }) => {
      s(rot('M8 9h8a3 3 0 0 1 0 6H8a3 3 0 0 1 0-6z', -40)); { const [a, b] = rotPt(10, 12, -40); dot(a, b, 1); const [c, e] = rotPt(14, 12, -40); dot(c, e, 1); }
      s(rot('M19 12c1 0 1.5-1 2.5-1', -40)); s(rot('M5 12c-1 0-1.5 1-2.5 1', -40));
    } },
  },
};

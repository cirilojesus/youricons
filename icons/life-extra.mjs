import { paper, regular, ellipse, pt } from '../scripts/lib/geometry.mjs';

// rota un path (grados, sentido horario) alrededor de (cx, cy)
const R = (d, deg, cx = 12, cy = 12) => {
  const p = new paper.CompoundPath({ pathData: d, insert: false });
  p.rotate(deg, new paper.Point(cx, cy));
  return p.getPathData(null, 3);
};
const T = ['tools'];
const C = ['clothing'];
const H = ['household'];

export default {
  category: 'food',
  icons: {
    // ---------- comida ----------
    burger: { tags: ['hamburguesa', 'comida rápida', 'burger'], draw: ({ s, dot }) => {
      s('M4 10a8 6.5 0 0 1 16 0z'); s('M3 13.5h18'); s('M4 17h16v1.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 18.5z');
      dot(9.5, 7, 1); dot(14.5, 7, 1);
    } },
    fries: { tags: ['patatas fritas', 'comida rápida', 'fries'], draw: ({ s }) => {
      s('M4.5 10h15l-2 11.5h-11z'); s('M7.5 10 6.5 4'); s('M11 10V3'); s('M14.5 10V3.5'); s('M17.5 10l1-5');
    } },
    'hot-dog': { tags: ['perrito caliente', 'salchicha', 'hot dog'], draw: ({ s, rect }) => {
      rect(2.5, 7.5, 19, 5, 2.5); s('M4.5 12.5v1a4 4 0 0 0 4 4h7a4 4 0 0 0 4-4v-1');
    } },
    taco: { tags: ['taco', 'mexicano', 'comida'], draw: ({ s }) => {
      s('M2.5 17.5a9.5 9.5 0 0 1 19 0z');
      let d = 'M6.5 17.5'; const P = (a) => pt(12, 17.5, 5.5, a);
      for (let a = -90; a < 90; a += 30) { const [x, y] = P(a + 30); d += `A1.6 1.6 0 0 1 ${x} ${y}`; }
      s(d);
    } },
    sushi: { tags: ['sushi', 'japonés', 'maki'], draw: ({ s }) => {
      s(ellipse(12, 8.5, 8, 4)); s('M4 8.5v7c0 2.2 3.6 4 8 4s8-1.8 8-4v-7'); s(ellipse(12, 8.5, 3.5, 1.5));
    } },
    ramen: { tags: ['ramen', 'fideos', 'noodles'], draw: ({ s }) => {
      s('M3 12h18a9 9 0 0 1-5.5 8.3V21.5h-7v-1.2A9 9 0 0 1 3 12z'); s('M11 12 15.5 2.5'); s('M15 12l5.5-7.5');
      s('M6.5 12V9.5'); s('M9 12V8');
    } },
    'bread-slice': { tags: ['pan', 'rebanada', 'tostada'], draw: ({ s }) => {
      s('M6 20V12.5a4.5 4.5 0 0 1 2-8.5h8a4.5 4.5 0 0 1 2 8.5V20a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20z');
    } },
    croissant: { tags: ['cruasán', 'bollería', 'desayuno'], draw: ({ s }) => {
      s('M2.5 16.5c0-6 4-11 9.5-11s9.5 5 9.5 11c0 1.5-1.5 2-2.5 1-1.5-1.5-2.8-2.5-4-2.5-1 1-2 1.5-3 1.5s-2-.5-3-1.5c-1.2 0-2.5 1-4 2.5-1 1-2.5.5-2.5-1z');
      s('M8 6.5l1 8'); s('M16 6.5l-1 8');
    } },
    cheese: { tags: ['queso', 'lácteo', 'cheese'], draw: ({ s, circle }) => {
      s('M3 11 15 4.5l6 6.5v8.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z'); s('M3 11h18'); circle(8.5, 15.5, 1.5); circle(15, 16.5, 1.5);
    } },
    'egg-fried': { tags: ['huevo frito', 'desayuno', 'egg'], draw: ({ s, circle }) => {
      s('M12 3c3 0 4 2 6 2.5s3.5 2.5 3.5 5.5-2 4-2.5 6.5S17 21 13.5 21c-2 0-3-1-5.5-1S3 19 3 15.5s1.5-3.5 1.5-6S7 3 12 3z');
      circle(12, 12, 3);
    } },
    drumstick: { tags: ['muslo de pollo', 'carne', 'pollo'], draw: ({ s }) => {
      s('M10.5 13.5c-2-2-2-6 .5-8.5s6.5-2.5 8.5-.5 2 6-.5 8.5-6.5 2.5-8.5.5z'); s('M10.5 13.5 7 17');
      s('M7 17c-1-1-3-.5-3 1 0 .7.4 1.2 1 1.4.2.6.7 1 1.4 1 1.5 0 2-2 .6-3.4z');
    } },
    salad: { tags: ['ensalada', 'sano', 'vegetal'], draw: ({ s }) => {
      s('M3 12h18a9 9 0 0 1-18 0z'); s('M6.5 12a4 4 0 0 1 6-4'); s('M11 12a4.5 4.5 0 0 1 8.5-2'); s('M9.5 8c0-2.5 1.5-4.5 4.5-5');
    } },
    'cake-slice': { tags: ['trozo de tarta', 'pastel', 'postre'], draw: ({ s }) => {
      s('M3 11.5 17 5l4 4v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z'); s('M3 11.5h18'); s('M3 16h18');
    } },
    cupcake: { tags: ['magdalena', 'cupcake', 'postre'], draw: ({ s }) => {
      s('M5 13h14l-2 8.5H7z'); s('M10 13.5l.5 7.5'); s('M14 13.5l-.5 7.5');
      s('M5.5 13a3 3 0 0 1 .7-5.8A7 7 0 0 1 17.8 7.2a3 3 0 0 1 .7 5.8');
    } },
    donut: { tags: ['dónut', 'rosquilla', 'dulce'], draw: ({ circle, s }) => {
      circle(12, 12, 9); circle(12, 12, 3);
      s('M7 9.5l1-1'); s('M11 6.5h1.5'); s('M16 8l1 1'); s('M17 14l-.5 1.5'); s('M12 17.5h-1.5'); s('M7 14.5l.5 1');
    } },
    cookie: { tags: ['galleta', 'cookie', 'dulce'], draw: ({ s, dot }) => {
      s('M21 12a9 9 0 1 1-9-9 3 3 0 0 0 3.5 3.5A3 3 0 0 0 21 12z');
      dot(8, 9); dot(8.5, 15); dot(13, 12.5); dot(15.5, 16.5); dot(12, 7.5, 1);
    } },
    candy: { tags: ['caramelo', 'dulce', 'golosina'], draw: ({ circle, s }) => {
      circle(12, 12, 4); s(R('M8.5 10.3 3 7.5v9l5.5-2.8', -30)); s(R('M15.5 10.3 21 7.5v9l-5.5-2.8', -30));
    } },
    lollipop: { tags: ['piruleta', 'chupachups', 'dulce'], draw: ({ circle, s }) => {
      circle(12, 9, 6.5); s('M12 9a1.75 1.75 0 0 1 3.5 0A3.5 3.5 0 0 1 8.5 9'); s('M12 15.5V22');
    } },
    'chocolate-bar': { tags: ['chocolate', 'tableta', 'dulce'], draw: ({ s }) => {
      s('M6 13V4.5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2V13'); s('M12 2.5V13'); s('M6 8h12');
      s('M4.5 13h15v7a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 20z');
    } },
    popcorn: { tags: ['palomitas', 'cine', 'popcorn'], draw: ({ s }) => {
      s('M5 10l1.5 11.5h11L19 10z'); s('M10 10l.5 11.5'); s('M14 10l-.5 11.5');
      s('M5 10a2.5 2.5 0 0 1 2-4.2 3 3 0 0 1 5-2.3 3 3 0 0 1 5 2.3A2.5 2.5 0 0 1 19 10');
    } },
    onigiri: { tags: ['onigiri', 'arroz', 'japonés'], draw: ({ s }) => {
      s('M12 3c1 0 1.7.6 2.3 1.6l6 10.4c1.2 2.2-.2 4.5-2.6 4.5H6.3c-2.4 0-3.8-2.3-2.6-4.5l6-10.4C10.3 3.6 11 3 12 3z');
      s('M9 19.5V14h6v5.5');
    } },
    popsicle: { tags: ['polo', 'helado', 'verano'], draw: ({ s }) => {
      s('M7 7.5a5 5 0 0 1 10 0v9a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z'); s('M12 17.5v4'); s('M10 7.5v5');
    } },

    // ---------- frutas y verduras ----------
    banana: { tags: ['plátano', 'banana', 'fruta'], draw: ({ s }) => {
      s('M5 5.5c-.5 8 4.5 14 12 14.5 2 .1 3.5-.5 4-1.5C14.5 17 10 11.5 9 5.5z'); s('M5.5 5.5 5 3h3l1 2.5');
    } },
    cherry: { tags: ['cereza', 'fruta', 'cherry'], draw: ({ circle, s }) => {
      circle(7, 17.5, 3.5); circle(17, 16.5, 3.5); s('M7 14c1-4 3-8 7-10.5'); s('M17 13c-.5-4-1.5-6.5-3-9.5');
      s('M14 3.5c1.5-1.2 4.5-1.5 6.5 0-2 1.5-4.5 1.5-6.5 0z');
    } },
    grapes: { tags: ['uvas', 'fruta', 'vino'], draw: ({ circle, cutDisc, s }) => {
      const r = 2.5;
      const pts = [[7, 8.5], [12, 8.5], [17, 8.5], [9.5, 13], [14.5, 13], [12, 17.5]];
      for (const [x, y] of pts) { cutDisc(x, y, r + 1.75); circle(x, y, r); }
      s('M12 5V2.5'); s('M12 3.5c1.2-1 3-1.3 5-1');
    } },
    lemon: { tags: ['limón', 'cítrico', 'fruta'], draw: ({ s }) => {
      s('M4.5 19.5c-1-1-1-2 0-3-1.5-5 .5-9 3-11.5s6.5-4.5 11.5-3c1-1 2-1 3 0s1 2 0 3c1.5 5-.5 9-3 11.5s-6.5 4.5-11.5 3c-1 1-2 1-3 0z');
    } },
    citrus: { tags: ['naranja', 'rodaja', 'cítrico'], draw: ({ circle, s }) => {
      circle(12, 12, 9); circle(12, 12, 5.5); s('M12 6.5v11'); s('M7.2 9.25l9.6 5.5'); s('M7.2 14.75l9.6-5.5');
    } },
    strawberry: { tags: ['fresa', 'fruta', 'strawberry'], draw: ({ s, dot }) => {
      s('M12 21c-4 0-8-5-8-9.5C4 8.5 6 7 8 7c1.5 0 2.5.5 4 .5s2.5-.5 4-.5c2 0 4 1.5 4 4.5 0 4.5-4 9.5-8 9.5z');
      s('M8.5 4.5 12 6.5l3.5-2'); s('M12 6.5V2.5'); dot(9.5, 12, 1); dot(14.5, 12, 1); dot(12, 15.5, 1);
    } },
    watermelon: { tags: ['sandía', 'fruta', 'verano'], draw: ({ s, dot }) => {
      s('M2.5 7.5h19a9.5 9.5 0 0 1-19 0z'); s('M6 8a6 6 0 0 0 12 0'); dot(9.5, 10.5, 1); dot(14.5, 10.5, 1); dot(12, 12, 1);
    } },
    avocado: { tags: ['aguacate', 'fruta', 'avocado'], draw: ({ s, circle }) => {
      s('M12 2.5c3 0 4.5 3 5 6.5.3 2 3 4 3 7.5a8 5 0 0 1-16 0C4 13 6.7 11 7 9c.5-3.5 2-6.5 5-6.5z'); circle(12, 15.5, 2.75);
    } },
    pear: { tags: ['pera', 'fruta', 'pear'], draw: ({ s }) => {
      s('M12 5.5c2 0 3 1.5 3.3 3.5.3 2 4.2 3.5 4.2 7.5 0 3-3 5-7.5 5s-7.5-2-7.5-5c0-4 3.9-5.5 4.2-7.5C9 7 10 5.5 12 5.5z');
      s('M12 5.5c0-1.5.5-2.5 1.5-3'); s('M14.5 4.5c1-1 2.5-1.3 4-.8-.7 1.3-2.5 1.6-4 .8z');
    } },
    'chili-pepper': { tags: ['chile', 'pimiento', 'picante'], draw: ({ s }) => {
      s('M17.5 8c-2-1-4 0-5 2.5C11 14 8 17 3.5 18.5c3 3.5 10 2.5 13.5-1.5 2.5-3 3-7 .5-9z'); s('M17.5 8c0-2 1-3.5 3-4.5');
    } },
    broccoli: { tags: ['brócoli', 'verdura', 'sano'], draw: ({ s }) => {
      s('M7 13a3.5 3.5 0 0 1-1-6.8A4 4 0 0 1 12 3.5a4 4 0 0 1 6 2.7A3.5 3.5 0 0 1 17 13z'); s('M9 13l1 8.5h4l1-8.5'); s('M12 13v3.5');
    } },

    // ---------- bebidas ----------
    cocktail: { tags: ['cóctel', 'martini', 'bebida'], draw: ({ s }) => {
      s('M3.5 4h17L12 13.5z'); s('M12 13.5V21'); s('M8 21h8'); s('M6.5 7.5h11'); s('M14.5 9.5l5-7');
    } },
    'soda-can': { tags: ['lata', 'refresco', 'soda'], draw: ({ s }) => {
      s('M7 6l1-2.5h8L17 6v12.5L16 21H8l-1-2.5z'); s('M7 8.5h10'); s('M7 16h10');
    } },
    'juice-box': { tags: ['zumo', 'brik', 'bebida'], draw: ({ s }) => {
      s('M6 8h12v12.5a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1z'); s('M6 8l2-2.5h8L18 8'); s('M13.5 5.5V2.5h3'); s('M6 12h12');
    } },
    'milk-carton': { tags: ['leche', 'cartón', 'lácteo'], draw: ({ s }) => {
      s('M7 9v11.5a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V9l-2.5-4h-5z'); s('M9.5 5V2.5h5V5'); s('M7 9h10');
    } },
    'tea-cup': { tags: ['té', 'taza', 'infusión'], draw: ({ s, rect }) => {
      s('M4 9h12v4.5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z'); s('M16 10h1a2.5 2.5 0 0 1 0 5h-1.5'); s('M2.5 21.5h17');
      s('M9 9V6.5'); rect(7.5, 2.5, 3, 4, 0.5);
    } },
    teapot: { tags: ['tetera', 'té', 'cocina'], draw: ({ s, dot }) => {
      s('M5.5 10h11c.7 1.2 1 2.5 1 3.5a6.5 6.5 0 0 1-13 0c0-1 .3-2.3 1-3.5z'); s('M8 10a3 3 0 0 1 6 0'); dot(11, 5.5, 1);
      s('M17.3 15 21 10.5'); s('M5 12.5H3.5a1 1 0 0 0-.8 1.6L4.5 16.5');
    } },
    'water-bottle': { tags: ['botella', 'agua', 'bebida'], draw: ({ s }) => {
      s('M10 2.5h4v2.5l1.5 2.5a3 3 0 0 1 .5 1.7V20a1.5 1.5 0 0 1-1.5 1.5h-5A1.5 1.5 0 0 1 8 20V9.2a3 3 0 0 1 .5-1.7L10 5z');
      s('M8 12h8'); s('M8 16.5h8');
    } },
    'wine-bottle': { tags: ['botella de vino', 'vino', 'bebida'], draw: ({ s }) => {
      s('M10.5 2.5h3V7c0 1.5 3 2.5 3 5.5v8a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-8c0-3 3-4 3-5.5z'); s('M7.5 14h9'); s('M7.5 18h9');
    } },
    'glass-water': { tags: ['vaso de agua', 'agua', 'beber'], draw: ({ s }) => {
      s('M5 3h14l-1.6 16.6a2 2 0 0 1-2 1.9H8.6a2 2 0 0 1-2-1.9z'); s('M5.8 10c2-1 4.1-1 6.2 0s4.2 1 6.2 0');
    } },
    whiskey: { tags: ['whisky', 'vaso', 'hielo'], draw: ({ s, rect }) => {
      s('M4 6h16l-1.5 13.5a2 2 0 0 1-2 1.5h-9a2 2 0 0 1-2-1.5z'); s('M5 13h14'); s(R('M8 8.5h4v4H8z', -12, 10, 10.5));
    } },

    // ---------- cocina ----------
    'frying-pan': { tags: ['sartén', 'cocinar', 'cocina'], categories: ['food', 'household'], draw: ({ circle, s }) => {
      circle(9, 14, 6.5); s('M13.6 9.4 20.5 3.5');
    } },
    'cooking-pot': { tags: ['olla', 'cazuela', 'cocinar'], categories: ['food', 'household'], draw: ({ s }) => {
      s('M4 10h16v8a3.5 3.5 0 0 1-3.5 3.5h-9A3.5 3.5 0 0 1 4 18z'); s('M4 12.5H2.5'); s('M20 12.5h1.5'); s('M3 7h18');
      s('M10 7V5.5a2 2 0 0 1 4 0V7');
    } },
    kettle: { tags: ['hervidor', 'tetera eléctrica', 'cocina'], categories: ['food', 'household'], draw: ({ s }) => {
      s('M5.5 19.5 7 9a3 3 0 0 1 3-2.5h3a3 3 0 0 1 3 2.5l1.5 10.5'); s('M4 19.5h15.5v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z');
      s('M16.5 8.5h1.5a2 2 0 0 1 2 2V14a2 2 0 0 1-2 2h-.8'); s('M10 6.5V4h3v2.5'); s('M7 9.5 4.5 7');
    } },
    'kitchen-knife': { tags: ['cuchillo', 'cocina', 'cortar'], categories: ['food', 'household'], draw: ({ s }) => {
      s(R('M9.5 9h12c0 3-2.5 5.5-6.5 5.5H9.5z', -45)); s(R('M9.5 10.5h-5a2 2 0 0 0 0 4h5', -45));
    } },
    whisk: { tags: ['batidor', 'varillas', 'repostería'], categories: ['food', 'household'], draw: ({ s }) => {
      s(R('M12 14c-3 0-4.5-4-4.5-6.5S9.5 2 12 2s4.5 3 4.5 5.5-1.5 6.5-4.5 6.5z', 45)); s(R('M12 2.5V22', 45));
    } },
    'rolling-pin': { tags: ['rodillo', 'repostería', 'cocina'], categories: ['food', 'household'], draw: ({ s }) => {
      s(R('M8.5 9h7a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2z', -45)); s(R('M2 12h4.5', -45)); s(R('M17.5 12H22', -45));
    } },
    oven: { tags: ['horno', 'cocina', 'hornear'], categories: ['food', 'household'], draw: ({ rect, s, dot }) => {
      rect(3, 2.5, 18, 19, 2); s('M3 8h18'); dot(7, 5.25, 1); dot(10.5, 5.25, 1); s('M14.5 5.25h3'); rect(7, 11.5, 10, 6, 1);
    } },
    microwave: { tags: ['microondas', 'cocina', 'calentar'], categories: ['food', 'household'], draw: ({ rect, s, dot }) => {
      rect(2, 4.5, 20, 15, 2); rect(5, 8, 9.5, 8, 1); dot(18, 9, 1); dot(18, 12, 1); s('M17 16h2');
    } },
    blender: { tags: ['batidora', 'licuadora', 'cocina'], categories: ['food', 'household'], draw: ({ s, dot }) => {
      s('M6 2.5h12l-2 11H8z'); s('M6.5 13.5h11l1 5.5a2 2 0 0 1-2 2.5h-9a2 2 0 0 1-2-2.5z'); dot(12, 17.5, 1); s('M9 7h3');
    } },
    toaster: { tags: ['tostadora', 'tostadas', 'desayuno'], categories: ['food', 'household'], draw: ({ rect, s, dot }) => {
      rect(3, 9, 18, 12, 3.5); s('M8 9V4.5A1.5 1.5 0 0 1 9.5 3h5A1.5 1.5 0 0 1 16 4.5V9'); s('M6.5 13h3'); dot(17, 16, 1);
    } },

    // ---------- hogar ----------
    toilet: { tags: ['váter', 'inodoro', 'baño'], categories: H, draw: ({ s }) => {
      s('M5 3h5a1 1 0 0 1 1 1v7H4V4a1 1 0 0 1 1-1z'); s('M4 11h16a1 1 0 0 1 1 1 7 7 0 0 1-5 6.7V21.5H8v-2.8A7 7 0 0 1 3 12a1 1 0 0 1 1-1z');
    } },
    sink: { tags: ['fregadero', 'lavabo', 'grifo'], categories: H, draw: ({ s }) => {
      s('M3 12h18v1a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6z'); s('M10 12V5.5a3 3 0 0 1 6 0V7'); s('M12 19v2.5'); s('M6.5 8.5h1');
    } },
    'desk-lamp': { tags: ['flexo', 'lámpara de escritorio', 'estudio'], categories: H, draw: ({ s }) => {
      s('M5 21.5h9'); s('M9.5 21.5 6.5 14l5.5-5.5'); s('M11 5 14.5 2.5l6 6L18 12z'); s('M15 11.5a2.5 2.5 0 0 0 3.5 3.5');
    } },
    'pendant-lamp': { tags: ['lámpara de techo', 'colgante', 'luz'], categories: H, draw: ({ s }) => {
      s('M12 2v5'); s('M4.5 15a7.5 7.5 0 0 1 15 0z'); s('M9.5 15a2.5 2.5 0 0 0 5 0'); s('M12 20.5V22'); s('M6 19.5 5 20.5'); s('M18 19.5l1 1');
    } },
    fan: { tags: ['ventilador', 'aire', 'verano'], categories: H, draw: ({ circle, s, dot }) => {
      circle(12, 10, 7.5); dot(12, 10, 1);
      for (const a of [0, 120, 240]) s(R('M12 8c0-2 1-3.5 3-3.5 .5 1.5-.5 3-3 3.5z', a, 12, 10));
      s('M12 17.5v3'); s('M8 21.5h8');
    } },
    'air-conditioner': { tags: ['aire acondicionado', 'clima', 'frío'], categories: H, draw: ({ rect, s, dot }) => {
      rect(2, 3.5, 20, 10, 2); s('M5.5 10h13'); dot(17.5, 6.75, 1);
      s('M8 16.5c0 1.5-1 2-1 3.5'); s('M12 16.5c0 1.5-1 2-1 3.5'); s('M16 16.5c0 1.5-1 2-1 3.5');
    } },
    iron: { tags: ['plancha', 'planchar', 'ropa'], categories: H, draw: ({ s }) => {
      s('M2.5 18 5.5 12a3 3 0 0 1 2.7-1.5H19a2 2 0 0 1 2 2V18z'); s('M10 10.5V7.5a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1V10.5'); s('M2.5 21h18.5');
    } },
    vacuum: { tags: ['aspiradora', 'limpieza', 'aspirar'], categories: H, draw: ({ s, dot }) => {
      s('M2.5 21.5h5'); s('M5 21.5 9 5'); s('M9 5c4-2 8.5-1 8.5 6'); s('M12 21.5V15a4 4 0 0 1 4-4h2a3.5 3.5 0 0 1 3.5 3.5v7z'); dot(16.5, 17.5, 1);
    } },
    bucket: { tags: ['cubo', 'balde', 'limpieza'], categories: H, draw: ({ s }) => {
      s('M4.5 9h15l-1.6 11.2a1.5 1.5 0 0 1-1.5 1.3H7.6a1.5 1.5 0 0 1-1.5-1.3z'); s('M3 9h18'); s('M5.5 9c0-4 3-6.5 6.5-6.5s6.5 2.5 6.5 6.5');
    } },
    window: { tags: ['ventana', 'casa', 'cristal'], categories: H, draw: ({ rect, s }) => {
      rect(4, 2.5, 16, 17, 1.5); s('M12 2.5v17'); s('M4 11h16'); s('M2.5 21.5h19');
    } },
    'door-open': { tags: ['puerta abierta', 'entrar', 'salir'], categories: H, draw: ({ s, dot }) => {
      s('M14.5 3H18a1 1 0 0 1 1 1v17.5'); s('M5 21.5V4.2a1 1 0 0 1 1.2-1L13 4.6V20z'); s('M2.5 21.5h19'); dot(10.5, 12.5, 1);
    } },
    'skeleton-key': { tags: ['llave antigua', 'llave', 'abrir'], categories: H, draw: ({ circle, s }) => {
      circle(6, 12, 3.5); s('M9.5 12H21.5'); s('M17 12v3.5'); s('M20.5 12v3');
    } },
    mirror: { tags: ['espejo', 'tocador', 'reflejo'], categories: H, draw: ({ s }) => {
      s(ellipse(12, 9.5, 6, 7.5)); s('M12 17v4.5'); s('M8 21.5h8'); s('M9 8a3 3 0 0 1 2-3');
    } },
    shelf: { tags: ['estantería', 'librería', 'muebles'], categories: H, draw: ({ s }) => {
      s('M4 2.5v19'); s('M20 2.5v19'); s('M4 11h16'); s('M4 19h16'); s('M7.5 11V6'); s('M10.5 11V6'); s('M13 11l1.5-5');
      s('M8 19v-3.5h4.5V19'); s('M16 19v-2');
    } },
    wardrobe: { tags: ['armario', 'ropero', 'muebles'], categories: H, draw: ({ rect, s }) => {
      rect(4, 2.5, 16, 17, 2); s('M12 2.5v17'); s('M10 9.5v2.5'); s('M14 9.5v2.5'); s('M6.5 19.5v2'); s('M17.5 19.5v2');
    } },
    chair: { tags: ['silla', 'asiento', 'muebles'], categories: H, draw: ({ s }) => {
      s('M7 2.5v19'); s('M7 13h9.5a1.5 1.5 0 0 1 1.5 1.5v7'); s('M7 17h11');
    } },
    'dining-table': { tags: ['mesa', 'comedor', 'muebles'], categories: H, draw: ({ s }) => {
      s('M2.5 8.5h19'); s('M5 8.5V20'); s('M19 8.5V20'); s('M5 13h14');
    } },
    'power-outlet': { tags: ['enchufe', 'toma de corriente', 'electricidad'], categories: H, draw: ({ rect, circle, dot }) => {
      rect(3, 3, 18, 18, 4); circle(12, 12, 5.5); dot(10, 12, 1); dot(14, 12, 1);
    } },
    radiator: { tags: ['radiador', 'calefacción', 'calor'], categories: H, draw: ({ rect, s }) => {
      rect(3, 5, 18, 13, 2); s('M7.5 5v13'); s('M12 5v13'); s('M16.5 5v13'); s('M5.5 18v2.5'); s('M18.5 18v2.5');
    } },
    'laundry-basket': { tags: ['cesto de ropa', 'colada', 'lavandería'], categories: H, draw: ({ s }) => {
      s('M3.5 10h17l-2 10.5a1.5 1.5 0 0 1-1.5 1H7a1.5 1.5 0 0 1-1.5-1z'); s('M5 14.5h14'); s('M9 14.5v7'); s('M15 14.5v7');
      s('M7 10c.5-3 3-4.5 5.5-3.5S16 7 17.5 5');
    } },
    vase: { tags: ['jarrón', 'florero', 'decoración'], categories: H, draw: ({ s }) => {
      s('M9 2.5h6'); s('M10 2.5v3C10 7 5.5 9 5.5 14a7.5 7.5 0 0 0 2.5 7.5h8a7.5 7.5 0 0 0 2.5-7.5C18.5 9 14 7 14 5.5v-3');
    } },

    // ---------- herramientas ----------
    screwdriver: { tags: ['destornillador', 'herramienta', 'tornillo'], categories: T, draw: ({ s }) => {
      s(R('M4.5 9.5h5a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-5a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2z', -45)); s(R('M10.5 12h8', -45));
      s(R('M18.5 10.5h1.5l1.5 1.5-1.5 1.5h-1.5z', -45));
    } },
    saw: { tags: ['sierra', 'serrucho', 'cortar'], categories: T, draw: ({ s }) => {
      // dientes en zigzag a lo largo del filo inferior
      const a = [21.5, 10], b = [9, 15.5], n = 5, ux = (b[0] - a[0]) / n, uy = (b[1] - a[1]) / n, L = Math.hypot(ux, uy), nx = -uy / L * 1.6, ny = ux / L * -1.6;
      let d = 'M9 5.5h12.5V' + a[1];
      for (let i = 0; i < n; i++) d += `L${(a[0] + ux * (i + .5) + nx).toFixed(2)} ${(a[1] + uy * (i + .5) + ny).toFixed(2)}L${(a[0] + ux * (i + 1)).toFixed(2)} ${(a[1] + uy * (i + 1)).toFixed(2)}`;
      s(d);
      s('M3 6a2 2 0 0 1 2-2h4v13.5H5a2 2 0 0 1-2-2z'); s('M6 7.5v6');
    } },
    drill: { tags: ['taladro', 'perforar', 'herramienta'], categories: T, draw: ({ s }) => {
      s('M3 5.5a1 1 0 0 1 1-1h11a3 3 0 0 1 3 3v1a3 3 0 0 1-3 3H4a1 1 0 0 1-1-1z'); s('M18 7v2.5'); s('M18 8.25h3.5');
      s('M7 11.5 6 19.5a1.5 1.5 0 0 0 1.5 1.5h2a1.5 1.5 0 0 0 1.5-1.5l.5-8'); s('M11 15h2');
    } },
    pliers: { tags: ['alicates', 'tenazas', 'herramienta'], categories: T, draw: ({ s, circle }) => {
      s('M10 2.5c0 3 .5 5 1 7'); s('M14 2.5c0 3-.5 5-1 7'); circle(12, 11, 1.5);
      s('M11 12.5c-1.5 2-3 4.5-3.5 9'); s('M13 12.5c1.5 2 3 4.5 3.5 9');
    } },
    toolbox: { tags: ['caja de herramientas', 'herramientas', 'bricolaje'], categories: T, draw: ({ s }) => {
      s('M3 10h18v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 19.5z'); s('M4 10l1.5-3.5h13L20 10'); s('M9 6.5v-2h6v2');
      s('M8 13.5v2.5'); s('M16 13.5v2.5');
    } },
    'tape-measure': { tags: ['cinta métrica', 'metro', 'medir'], categories: T, draw: ({ s, circle }) => {
      s('M17 18H6.5A3.5 3.5 0 0 1 3 14.5v-7A3.5 3.5 0 0 1 6.5 4h7A3.5 3.5 0 0 1 17 7.5z'); circle(10, 11, 2.5);
      s('M17 18h4.5v-2.5');
    } },
    'paint-roller': { tags: ['rodillo de pintura', 'pintar', 'brocha'], categories: T, draw: ({ rect, s }) => {
      rect(3, 3, 14, 5, 1.5); s('M17 5.5h2.5a1 1 0 0 1 1 1V10a1 1 0 0 1-1 1H12v3'); rect(10.5, 14, 3, 7.5, 1);
    } },
    'spirit-level': { tags: ['nivel', 'nivel de burbuja', 'medir'], categories: T, draw: ({ rect, s, dot }) => {
      rect(2, 8.5, 20, 7, 2); s('M9.5 8.5v7'); s('M14.5 8.5v7'); dot(12, 12, 1.25);
    } },
    axe: { tags: ['hacha', 'leña', 'cortar'], categories: T, draw: ({ s }) => {
      s(R('M9 2.5v19.5', 30)); s(R('M9 4.5h3.5L18 2c1.3 3 1.3 7 0 10l-5.5-2.5H9z', 30));
    } },
    shovel: { tags: ['pala', 'jardín', 'cavar'], categories: T, draw: ({ s }) => {
      s(R('M10 2.5h4', 45)); s(R('M12 2.5v9', 45)); s(R('M8 11.5h8v4.5a4 4 0 0 1-4 5.5 4 4 0 0 1-4-5.5z', 45));
    } },
    rake: { tags: ['rastrillo', 'jardín', 'hojas'], categories: T, draw: ({ s }) => {
      s('M12 2.5V14'); s('M5 14h14'); s('M5 14v7'); s('M9.7 14v7'); s('M14.3 14v7'); s('M19 14v7');
    } },
    ladder: { tags: ['escalera', 'subir', 'bricolaje'], categories: T, draw: ({ s }) => {
      s('M7 2.5v19'); s('M17 2.5v19'); s('M7 6.5h10'); s('M7 12h10'); s('M7 17.5h10');
    } },
    'hex-nut': { tags: ['tuerca', 'hexagonal', 'ferretería'], categories: T, draw: ({ s, circle }) => {
      s(regular(12, 12, 9.5, 6, 90)); circle(12, 12, 3.5);
    } },
    screw: { tags: ['tornillo', 'ferretería', 'perno'], categories: T, draw: ({ s }) => {
      s('M6.5 3.5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1V6a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1z'); s('M9.5 7v11l2.5 3.5 2.5-3.5V7');
      s('M9.5 11l5-1.5'); s('M9.5 15l5-1.5');
    } },
    'hard-hat': { tags: ['casco de obra', 'construcción', 'seguridad'], categories: ['tools', 'clothing'], draw: ({ s }) => {
      s('M2.5 17.5h19'); s('M4 17.5V15a8 8 0 0 1 16 0v2.5'); s('M10 7.3V12'); s('M14 7.3V12');
    } },
    flashlight: { tags: ['linterna', 'luz', 'alumbrar'], categories: T, draw: ({ s }) => {
      s(R('M3.5 10H12v4H3.5a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1z', -45)); s(R('M12 9.5 14.5 7.5h6a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-6L12 14.5z', -45));
    } },
    pickaxe: { tags: ['pico', 'minería', 'cavar'], categories: T, draw: ({ s }) => {
      s(R('M3.5 8.5c3-4 7-5.5 8.5-5.5s5.5 1.5 8.5 5.5c-3-1.5-5.5-2-8.5-2s-5.5.5-8.5 2z', 45)); s(R('M12 6.5V22', 45));
    } },

    // ---------- ropa ----------
    tshirt: { tags: ['camiseta', 'ropa', 't-shirt'], categories: C, draw: ({ s }) => {
      s('M8.5 3 3 6l1.5 4.5 2.5-1v11a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-11l2.5 1L21 6l-5.5-3a3.5 3.5 0 0 1-7 0z');
    } },
    shirt: { tags: ['camisa', 'ropa', 'formal'], categories: C, draw: ({ s, dot }) => {
      s('M8.5 3 4 5v15.5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V5l-4.5-2'); s('M8.5 3 12 7l3.5-4'); s('M12 7v14.5'); s('M8.5 3 7.5 8 10 6.5'); s('M15.5 3l1 5L14 6.5');
    } },
    jacket: { tags: ['chaqueta', 'abrigo', 'ropa'], categories: C, draw: ({ s }) => {
      s('M9 3H7.5L4 5.5 3 20.5a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1l-1-15L16.5 3H15'); s('M9 3a3 3 0 0 0 6 0'); s('M12 6v15.5');
      s('M7 9.5v12'); s('M17 9.5v12'); s('M8.5 14.5h2'); s('M13.5 14.5h2');
    } },
    dress: { tags: ['vestido', 'ropa', 'moda'], categories: C, draw: ({ s }) => {
      s('M9 2.5V6L7.5 10 4 21.5h16L16.5 10 15 6V2.5'); s('M7.5 10h9'); s('M9 6h6');
    } },
    pants: { tags: ['pantalón', 'vaqueros', 'ropa'], categories: C, draw: ({ s }) => {
      s('M6 2.5h12l1.5 19h-5L12 9l-2.5 12.5h-5z'); s('M6 6h12');
    } },
    shorts: { tags: ['pantalón corto', 'bermudas', 'ropa'], categories: C, draw: ({ s }) => {
      s('M5 4.5h14l1.5 13h-6.5L12 11l-2 6.5H3.5z'); s('M5 7.5h14');
    } },
    skirt: { tags: ['falda', 'ropa', 'moda'], categories: C, draw: ({ s }) => {
      s('M7 4h10l4 15.5H3z'); s('M6.3 7.5h11.4'); s('M10 11l-1.5 8.5'); s('M14 11l1.5 8.5');
    } },
    sneaker: { tags: ['zapatilla', 'deportiva', 'calzado'], categories: C, draw: ({ s }) => {
      s('M3 6.5h4l1.5 3 3-1.5 1.5 2.5 2-1c3 1 5.5 2 6.5 4.5V18H3z'); s('M3 14.5h18'); s('M10 11l1.5-.8'); s('M12.5 13l1.5-.8');
    } },
    boot: { tags: ['bota', 'calzado', 'invierno'], categories: C, draw: ({ s }) => {
      s('M6 2.5h7v9.5l5.5 2a2.5 2.5 0 0 1 1.5 2.3V20a1.5 1.5 0 0 1-1.5 1.5h-12A1.5 1.5 0 0 1 5 20z'); s('M5 17.5h15'); s('M6 6.5h7');
    } },
    'high-heel': { tags: ['tacón', 'zapato', 'moda'], categories: C, draw: ({ s }) => {
      s('M2.5 18.5V17c0-1.5 1-2.5 3-3 3.5-.8 5.5-2.5 7.5-5.5 1.5-2 4.5-2.3 6.5-.5 1.2 1 2 2.5 2 4V14h-2c-2.5 0-5 4.5-8.5 4.5z');
      s('M19.5 14v7.5');
    } },
    hat: { tags: ['sombrero', 'ropa', 'fedora'], categories: C, draw: ({ s }) => {
      s('M2.5 15.5c2 1.5 5 2.5 9.5 2.5s7.5-1 9.5-2.5'); s('M6 16.5 7 8c.2-1.5 1.5-2.5 3-2l2 .5 2-.5c1.5-.5 2.8.5 3 2l1 8.5');
      s('M6.4 13h11.2');
    } },
    'baseball-cap': { tags: ['gorra', 'béisbol', 'ropa'], categories: C, draw: ({ s, dot }) => {
      s('M3 16v-2a7.5 7.5 0 0 1 15 0v2z'); s('M18 16h2a1.5 1.5 0 0 0 1.5-1.5'); s('M10.5 6.5v9.5'); dot(10.5, 5.5, 1);
    } },
    sunglasses: { tags: ['gafas de sol', 'verano', 'moda'], categories: C, draw: ({ s }) => {
      s('M2.5 8.5h19'); s('M3 8.5h7.5v3A3.5 3.5 0 0 1 7 15H6.5A3.5 3.5 0 0 1 3 11.5z'); s('M13.5 8.5H21v3a3.5 3.5 0 0 1-3.5 3.5H17a3.5 3.5 0 0 1-3.5-3.5z');
    } },
    tie: { tags: ['corbata', 'formal', 'traje'], categories: C, draw: ({ s }) => {
      s('M9.5 2.5h5l-1.5 3.5h-2z'); s('M11 6 9 16.5l3 5 3-5-2-10.5');
    } },
    'bow-tie': { tags: ['pajarita', 'formal', 'elegante'], categories: C, draw: ({ s, rect }) => {
      s('M10 10.3 3.5 7v10l6.5-3.3'); s('M14 10.3 20.5 7v10L14 13.7'); rect(10, 10, 4, 4, 1);
    } },
    sock: { tags: ['calcetín', 'ropa', 'calcetines'], categories: C, draw: ({ s }) => {
      s('M8 2.5h8v10l-4.2 7.2a3.6 3.6 0 0 1-6.3-3.5L8 12z'); s('M8 6.5h8');
    } },
    mitten: { tags: ['manopla', 'guante', 'invierno'], categories: C, draw: ({ s }) => {
      s('M8 17.5 5 11.5a2 2 0 0 1 3.5-2l1 1.5V7a4.5 4.5 0 0 1 9 0v10.5z'); s('M7.5 17.5h11.5v4H7.5z');
    } },
    handbag: { tags: ['bolso', 'cartera', 'moda'], categories: C, draw: ({ s, dot }) => {
      s('M5 9h14l2.5 11a1 1 0 0 1-1 1.5h-17a1 1 0 0 1-1-1.5z'); s('M8 9V7a4 4 0 0 1 8 0v2'); dot(12, 13, 1.25);
    } },
    ring: { tags: ['anillo', 'compromiso', 'joya'], categories: C, draw: ({ circle, s }) => {
      circle(12, 15, 6.5); s('M9.5 8.5 7.5 6 9.5 3h5l2 3-2 2.5'); s('M7.5 6h9');
    } },
    necklace: { tags: ['collar', 'colgante', 'joya'], categories: C, draw: ({ s }) => {
      s('M4 2.5c0 7 3.5 11 8 11s8-4 8-11'); s('M12 13.5l-2.5 3.5 2.5 4 2.5-4z');
    } },
    hanger: { tags: ['percha', 'armario', 'ropa'], categories: C, draw: ({ s }) => {
      s('M10 6.5a2 2 0 1 1 2 2V10'); s('M12 10 2.8 16.7a1 1 0 0 0 .6 1.8h17.2a1 1 0 0 0 .6-1.8z');
    } },
    spool: { tags: ['carrete de hilo', 'costura', 'hilo'], categories: C, draw: ({ s }) => {
      s('M5.5 3h13'); s('M5.5 21h13'); s('M7.5 3v18'); s('M16.5 3v18'); s('M7.5 8 16.5 6'); s('M7.5 12.5l9-2'); s('M7.5 17l9-2');
    } },
  },
};

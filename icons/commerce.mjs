const BAG = 'M6 2.5 3.5 6v13.5a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2V6L18 2.5z';
const BOX = 'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z';

export default {
  category: 'commerce',
  icons: {
    'shopping-cart': { tags: ['carrito', 'compra', 'tienda', 'cart'], draw: ({ s, dot }) => {
      s('M2 3h3l2.7 12.4a1.5 1.5 0 0 0 1.5 1.1h9.3a1.5 1.5 0 0 0 1.5-1.1L22 7H6'); dot(9.5, 20.5, 1.5); dot(18, 20.5, 1.5);
    } },
    'shopping-bag': { tags: ['bolsa', 'compra', 'tienda'], draw: ({ s }) => { s(BAG); s('M3.5 6h17'); s('M16 10a4 4 0 0 1-8 0'); } },
    'shopping-bag-fill': { tags: ['bolsa', 'compra'], draw: ({ solid, cutS }) => { solid(BAG); cutS('M2 6.5h20', 1.5); cutS('M16 10a4 4 0 0 1-8 0'); } },
    'credit-card': { tags: ['tarjeta', 'pago', 'card'], draw: ({ rect, s }) => { rect(2, 5, 20, 14, 2); s('M2 10h20'); s('M6 15h3'); } },
    wallet: { tags: ['cartera', 'billetera', 'dinero'], draw: ({ s, dot }) => {
      s('M19 7V5a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v3.5'); s('M3 6v13a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-3.5');
      s('M21 12.5h-3.5a2 2 0 0 0 0 4H21z');
    } },
    'dollar-sign': { tags: ['dólar', 'dinero', 'precio', 'money'], draw: ({ s }) => {
      s('M12 2v20'); s('M17 5.5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6');
    } },
    euro: { tags: ['euro', 'dinero', 'moneda'], draw: ({ s }) => { s('M18 6.5A7 7 0 0 0 7.2 12 7 7 0 0 0 18 17.5'); s('M4 10h10'); s('M4 14h9'); } },
    coins: { tags: ['monedas', 'dinero'], draw: ({ circle, s }) => {
      circle(9, 9, 6.25); s('M18.4 10.4a6.25 6.25 0 1 1-8 8'); s('M9 6.5v5'); s('M16.5 14.5v.01');
    } },
    gift: { tags: ['regalo', 'presente', 'premio'], draw: ({ rect, s }) => {
      rect(3, 8, 18, 4, 1); s('M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8'); s('M12 8v13');
      s('M12 8H7.5a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8z'); s('M12 8h4.5a2.5 2.5 0 0 0 0-5C13 3 12 8 12 8z');
    } },
    percent: { tags: ['porcentaje', 'descuento', 'oferta'], draw: ({ s, circle }) => { s('M19 5 5 19'); circle(6.5, 6.5, 2.5); circle(17.5, 17.5, 2.5); } },
    receipt: { tags: ['recibo', 'factura', 'ticket'], draw: ({ s }) => {
      s('M5 2.5v19l2.33-1.5 2.34 1.5L12 20l2.33 1.5 2.34-1.5L19 21.5v-19l-2.33 1.5-2.34-1.5L12 4 9.67 2.5 7.33 4z');
      s('M9 8.5h6'); s('M9 12h6'); s('M9 15.5h4');
    } },
    store: { tags: ['tienda', 'comercio', 'shop'], draw: ({ s }) => {
      s('M3 9.5 4.5 4h15L21 9.5'); s('M3 9.5a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0'); s('M4.5 12v8.5h15V12'); s('M9.5 20.5v-5h5v5');
    } },
    package: { tags: ['paquete', 'caja', 'envío', 'box'], draw: ({ s }) => { s(BOX); s('M3.3 7 12 12l8.7-5'); s('M12 22V12'); s('M7.5 4.5l9 5.2'); } },
    truck: { tags: ['camión', 'envío', 'delivery'], draw: ({ s, circle }) => {
      s('M2 5a1 1 0 0 1 1-1h11v12H2z'); s('M14 8h4l3.5 4v4H14'); circle(6.5, 18, 2); circle(17.5, 18, 2);
    } },
    barcode: { tags: ['código de barras', 'producto'], draw: ({ s }) => {
      s('M3 5v14'); s('M7 5v14'); s('M10.5 5v14'); s('M14 5v14'); s('M17 5v14'); s('M21 5v14');
    } },
    'qr-code': { tags: ['qr', 'escanear'], draw: ({ rect, box, dot }) => {
      rect(3, 3, 7, 7, 1); rect(14, 3, 7, 7, 1); rect(3, 14, 7, 7, 1); box(14, 14, 3, 3, 0.5); box(18, 18, 3, 3, 0.5); box(18, 13, 3, 2.5, 0.5); box(13, 18.5, 2.5, 2.5, 0.5);
    } },
    'badge-percent': { tags: ['oferta', 'descuento', 'rebaja'], draw: ({ s, dot }) => {
      s('M12 2.5l2.4 1.8 3-.2.9 2.8 2.5 1.7-.9 2.9.9 2.9-2.5 1.7-.9 2.8-3-.2L12 21.5l-2.4-1.8-3 .2-.9-2.8-2.5-1.7.9-2.9-.9-2.9 2.5-1.7.9-2.8 3 .2z');
      s('M15 9l-6 6'); dot(9.25, 9.25); dot(14.75, 14.75);
    } },
    'credit-card-fill': { tags: ['tarjeta', 'pago'], draw: ({ box, cutBox }) => { box(1.5, 4, 21, 16, 3); cutBox(1.5, 8.5, 21, 2.5); cutBox(5, 14.5, 4, 1.8, 0.9); } },
    'gift-fill': { tags: ['regalo', 'presente'], draw: ({ box, s, cutBox }) => {
      box(2, 7, 20, 5, 1.5); box(4, 12.5, 16, 9.5, 1.5); cutBox(11, 7, 2, 15);
      s('M12 7.5H7.5a2.5 2.5 0 0 1 0-5C11 2.5 12 7.5 12 7.5z'); s('M12 7.5h4.5a2.5 2.5 0 0 0 0-5C13 2.5 12 7.5 12 7.5z');
    } },
  },
};

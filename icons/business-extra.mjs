// Comercio, finanzas, negocio y oficina.
import { star } from '../scripts/lib/geometry.mjs';

const CART = 'M2 3h3l2.7 12.4a1.5 1.5 0 0 0 1.5 1.1h9.3a1.5 1.5 0 0 0 1.5-1.1L22 7H6';
const BAG = 'M6 2.5 3.5 6v13.5a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2V6L18 2.5z';
const RECEIPT = 'M5 2.5v19l2.33-1.5 2.34 1.5L12 20l2.33 1.5 2.34-1.5L19 21.5v-19l-2.33 1.5-2.34-1.5L12 4 9.67 2.5 7.33 4z';
const FILE = 'M14 2.5H6a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.5z';
const TAG = 'M2.5 4.5v6.2a2 2 0 0 0 .6 1.4l9.3 9.3a2 2 0 0 0 2.8 0l6.2-6.2a2 2 0 0 0 0-2.8L12.1 3.1a2 2 0 0 0-1.4-.6H4.5a2 2 0 0 0-2 2z';
const BADGE = 'M12 2.5l2.4 1.8 3-.2.9 2.8 2.5 1.7-.9 2.9.9 2.9-2.5 1.7-.9 2.8-3-.2L12 21.5l-2.4-1.8-3 .2-.9-2.8-2.5-1.7.9-2.9-.9-2.9 2.5-1.7.9-2.8 3 .2z';
const SHIELD = 'M12 2.5 4.5 5.5v6c0 4.6 3.2 8.2 7.5 10 4.3-1.8 7.5-5.4 7.5-10v-6z';
const PARCEL = 'M3.5 8.5 5.5 4h13l2 4.5V19a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z';

// dólar: barra vertical + S de dos semicírculos de radio r centrada en (x, y)
const $ = (s, x, y, r = 1.75, w = 2.75) => {
  // S del dólar: dos semicírculos de radio r, de y-2r a y+2r
  s(`M${x} ${y - 2 * r - 1.5}v${4 * r + 3}`);
  s(`M${x + w} ${y - 2 * r}h${-w}a${r} ${r} 0 0 0 0 ${2 * r}h0a${r} ${r} 0 0 1 0 ${2 * r}h${-w}`);
};
// tarjeta con hueco en la esquina inferior derecha para un símbolo centrado en (18.5, 18)
const card = ({ rect, s, cutDisc }) => { rect(2, 4, 20, 13.5, 2); s('M2 9h20'); cutDisc(18.5, 18, 5); };
const brief = ({ rect, s, cutDisc }) => { rect(2.5, 6, 19, 12.5, 2); s('M16 6V4.5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2V6'); s('M2.5 12h19'); cutDisc(18.5, 18, 5); };

export default {
  category: 'commerce',
  icons: {
    // ── carrito y bolsas ──
    'cart-plus': { tags: ['añadir al carrito', 'carrito', 'add to cart'], draw: ({ s, dot }) => { s(CART); dot(9.5, 20.5, 1.5); dot(18, 20.5, 1.5); s('M14 9.5v4.5'); s('M11.75 11.75h4.5'); } },
    'cart-minus': { tags: ['quitar del carrito', 'carrito', 'remove'], draw: ({ s, dot }) => { s(CART); dot(9.5, 20.5, 1.5); dot(18, 20.5, 1.5); s('M11.5 11.75h5'); } },
    'cart-check': { tags: ['compra hecha', 'carrito', 'checkout'], draw: ({ s, dot }) => { s(CART); dot(9.5, 20.5, 1.5); dot(18, 20.5, 1.5); s('M11.25 11.75l1.75 1.75 3.5-3.75'); } },
    'cart-x': { tags: ['vaciar carrito', 'carrito', 'cancelar'], draw: ({ s, dot }) => { s(CART); dot(9.5, 20.5, 1.5); dot(18, 20.5, 1.5); s('M12 9.75l4 4'); s('M16 9.75l-4 4'); } },
    'cart-arrow-down': { tags: ['agregar al carrito', 'carrito', 'download'], draw: ({ s, dot }) => { s(CART); dot(9.5, 20.5, 1.5); dot(18, 20.5, 1.5); s('M14 9v5'); s('M11.75 11.75 14 14l2.25-2.25'); } },
    'shopping-basket': { tags: ['cesta', 'canasta', 'compra', 'basket'], draw: ({ s }) => {
      s('M2.5 9.5h19l-1.6 9.6a2 2 0 0 1-2 1.7H6.1a2 2 0 0 1-2-1.7z'); s('M7 9.5l3.5-6'); s('M17 9.5l-3.5-6');
      s('M8.5 13v4'); s('M12 13v4'); s('M15.5 13v4');
    } },
    'bag-plus': { tags: ['bolsa', 'añadir', 'compra'], draw: ({ s }) => { s(BAG); s('M3.5 6h17'); s('M12 10.5v7'); s('M8.5 14h7'); } },
    'bag-check': { tags: ['bolsa', 'pedido', 'comprado'], draw: ({ s }) => { s(BAG); s('M3.5 6h17'); s('M8.5 14l2.5 2.5 4.5-5'); } },
    'bag-heart': { tags: ['lista de deseos', 'favoritos', 'wishlist'], draw: ({ s }) => { s(BAG); s('M3.5 6h17'); s('M12 18 8.7 14.8a2.1 2.1 0 0 1 3.3-2.6 2.1 2.1 0 0 1 3.3 2.6z'); } },
    'tote-bag': { tags: ['bolsa de tela', 'tote', 'compras'], draw: ({ s }) => {
      s('M4 8.5h16l-1.1 11.6a1.6 1.6 0 0 1-1.6 1.4H6.7a1.6 1.6 0 0 1-1.6-1.4z'); s('M8.5 8.5V7a3.5 3.5 0 0 1 7 0v1.5');
    } },
    'coin-purse': { tags: ['monedero', 'portamonedas', 'purse'], draw: ({ s, dot }) => {
      s('M3.5 11a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2l-1 7.5a3 3 0 0 1-3 2.5h-9a3 3 0 0 1-3-2.5z');
      dot(10.6, 4.5, 1.5); dot(13.4, 4.5, 1.5); s('M10.5 5.5 6.5 9'); s('M13.5 5.5l4 3.5');
    } },
    // ── recibos, cupones y etiquetas ──
    'receipt-percent': { tags: ['recibo', 'descuento', 'ticket'], draw: ({ s, dot }) => { s(RECEIPT); s('M14.5 8.5l-5 7'); dot(9.5, 9.5); dot(14.5, 14.5); } },
    'receipt-dollar': { tags: ['recibo', 'pago', 'factura'], draw: ({ s }) => { s(RECEIPT); $(s, 12, 12, 1.6, 2.75); } },
    'receipt-refund': { tags: ['reembolso', 'devolución', 'refund'], draw: ({ s }) => { s(RECEIPT); s('M9.5 10.5h4a2.5 2.5 0 0 1 0 5H11'); s('M11.5 8.5l-2 2 2 2'); } },
    invoice: { tags: ['factura', 'cobro', 'invoice'], draw: ({ s }) => { s(FILE); s('M14 2.5v6h6'); $(s, 12, 15, 1.4, 2.5); } },
    tax: { tags: ['impuestos', 'iva', 'tax'], draw: ({ s, dot }) => { s(FILE); s('M14 2.5v6h6'); s('M15 11.5l-6 7'); dot(9.25, 12.25); dot(14.75, 17.75); } },
    coupon: { tags: ['cupón', 'vale', 'descuento', 'voucher'], draw: ({ s, dot }) => {
      s('M2.5 7a2 2 0 0 1 2-2H7a2 2 0 0 0 4 0h8.5a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H11a2 2 0 0 0-4 0H4.5a2 2 0 0 1-2-2z');
      dot(9, 10.25, 0.9); dot(9, 13.75, 0.9); s('M18.5 9l-5 6'); dot(13.75, 9.75); dot(18.25, 14.25);
    } },
    'tag-percent': { tags: ['etiqueta', 'descuento', 'oferta'], draw: ({ s, dot }) => { s(TAG); dot(7, 7, 1.5); s('M16 11l-5 5'); dot(11.5, 11.5); dot(15.5, 15.5); } },
    'tag-dollar': { tags: ['etiqueta', 'precio', 'price'], draw: ({ s, dot }) => { s(TAG); dot(7, 7, 1.5); $(s, 13, 13, 1.4, 2.25); } },
    tags: { tags: ['etiquetas', 'precios', 'tags'], draw: ({ s, dot }) => {
      s('M2.5 6.5v5.2a2 2 0 0 0 .6 1.4l7.8 7.8a2 2 0 0 0 2.8 0l4.7-4.7a2 2 0 0 0 0-2.8L10.6 5.1a2 2 0 0 0-1.4-.6H4.5a2 2 0 0 0-2 2z');
      dot(6.5, 8.5, 1.5); s('M13.5 3.5l7 7a2 2 0 0 1 0 2.8L16 17.8');
    } },
    'badge-dollar': { tags: ['oferta', 'precio', 'insignia'], draw: ({ s }) => { s(BADGE); $(s, 12, 12, 1.6, 2.75); } },
    'percent-circle': { tags: ['porcentaje', 'descuento', 'rebaja'], draw: ({ circle, s, dot }) => { circle(12, 12, 9); s('M15.5 8.5l-7 7'); dot(9, 9); dot(15, 15); } },
    'sale-sign': { tags: ['rebajas', 'cartel', 'oferta', 'sale'], draw: ({ s, rect, dot }) => {
      s('M6 9.5 12 3l6 6.5'); rect(3, 9.5, 18, 11.5, 2); s('M15 12.5l-6 6'); dot(9.25, 13); dot(14.75, 18);
    } },
    'gift-card': { tags: ['tarjeta regalo', 'regalo', 'gift card'], draw: ({ rect, s }) => {
      rect(2, 5, 20, 14, 2); s('M8 5v14'); s('M2 12h20');
      s('M8 12c-1.5-3-4-3.2-4-1.6S6.5 12 8 12z'); s('M8 12c1.5-3 4-3.2 4-1.6S9.5 12 8 12z');
    } },
    'loyalty-card': { tags: ['tarjeta de fidelidad', 'puntos', 'recompensa'], draw: ({ rect, s }) => { rect(2, 5, 20, 14, 2); s(star(12, 12.3, 4.6, 2.1)); } },
    advertisement: { tags: ['anuncio', 'publicidad', 'ad'], draw: ({ rect, s }) => {
      rect(2, 5, 20, 14, 2); s('M6 15.5 8.5 8.5l2.5 7'); s('M7 13h3'); s('M14 8.5v7h1.5a3.5 3.5 0 0 0 0-7z');
    } },
    billboard: { tags: ['valla publicitaria', 'cartel', 'marketing'], draw: ({ rect, s }) => {
      rect(2.5, 3, 19, 11.5, 1.5); s('M7 14.5v7'); s('M17 14.5v7'); s('M6.5 7.5h7'); s('M6.5 10.5h4');
    } },
    // ── escaneo, caja y punto de venta ──
    'barcode-scanner': { tags: ['lector de código', 'escáner', 'pistola'], draw: ({ s }) => {
      s('M4.5 4h10a2 2 0 0 1 2 2v2.5a2 2 0 0 1-2 2h-3L10 20.3a1 1 0 0 1-1 .7H7.5a1 1 0 0 1-1-1.2L8 10.5H4.5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z');
      s('M19.5 5l2-1'); s('M19.5 7.25h2'); s('M19.5 9.5l2 1');
    } },
    'cash-register': { tags: ['caja registradora', 'cobrar', 'tienda'], draw: ({ rect, s, dot }) => {
      rect(7.5, 2.5, 9, 4, 1); s('M12 6.5V9'); s('M4.5 15l1-6h13l1 6'); rect(2.5, 15, 19, 6, 1.5); s('M10 18h4');
      dot(9, 12, 1.1); dot(12, 12, 1.1); dot(15, 12, 1.1);
    } },
    'pos-terminal': { tags: ['datáfono', 'terminal de pago', 'tpv', 'pos'], draw: ({ rect, s, dot }) => {
      s('M8 7.5V3h8v4.5'); rect(4.5, 7.5, 15, 14, 2.5); rect(7.5, 10, 9, 3, 1); for (const y of [15.9, 18.6]) for (const x of [8.5, 12, 15.5]) dot(x, y, 1);
    } },
    'mobile-payment': { tags: ['pago móvil', 'nfc', 'contactless'], draw: ({ rect, s }) => {
      rect(3, 3, 10, 18, 2.5); s('M7 17.5h2'); s('M16.5 9a4 4 0 0 1 0 6'); s('M19 6.5a7.5 7.5 0 0 1 0 11');
    } },
    gavel: { tags: ['subasta', 'mazo', 'juez', 'auction'], also: ['business'], draw: ({ s }) => {
      s('M12.2 3.4 18.6 9.8 15.8 12.6 9.4 6.2z'); s('M12.6 9.4 4 18'); s('M13 21h8');
    } },
    'receipt-check': { tags: ['recibo', 'pagado', 'comprobante'], draw: ({ s }) => { s(RECEIPT); s('M9 12l2 2 4-4.5'); } },
    'bag-x': { tags: ['bolsa', 'cancelar pedido', 'quitar'], draw: ({ s }) => { s(BAG); s('M3.5 6h17'); s('M9.5 11.5l5 5'); s('M14.5 11.5l-5 5'); } },
    'vending-machine': { tags: ['máquina expendedora', 'autoservicio', 'vending'], draw: ({ rect, s, dot }) => {
      rect(4, 2.5, 16, 19, 2); s('M15 2.5v19'); s('M7 17.5h5');
      for (const y of [6.5, 10, 13.5]) { dot(7.5, y, 1.1); dot(11.5, y, 1.1); } s('M17.5 6.5v2');
    } },
    'parcel-locker': { tags: ['taquilla de paquetes', 'casillero', 'locker'], draw: ({ rect, s, dot }) => {
      rect(3, 3, 18, 18, 2); s('M12 3v18'); s('M3 9h9'); s('M3 15h9'); s('M12 12h9'); dot(9.5, 6); dot(9.5, 12); dot(9.5, 18); dot(18.5, 7.5); dot(18.5, 16.5);
    } },
    pallet: { tags: ['palé', 'mercancía', 'logística'], draw: ({ rect, s }) => {
      rect(3.5, 8, 8, 6.5, 1); rect(12.5, 4, 8, 10.5, 1); s('M2.5 17.5h19'); s('M2.5 21h19'); s('M4 17.5V21'); s('M12 17.5V21'); s('M20 17.5V21');
    } },
    // ── paquetes y envíos ──
    'package-open': { tags: ['caja abierta', 'paquete', 'unboxing'], draw: ({ s }) => {
      s('M4 10v9.5a1.5 1.5 0 0 0 1.5 1.5h13a1.5 1.5 0 0 0 1.5-1.5V10z'); s('M4 10 2 5.5h7.5L12 10'); s('M20 10l2-4.5h-7.5L12 10');
    } },
    'package-check': { tags: ['paquete entregado', 'pedido', 'entrega'], draw: ({ s }) => { s(PARCEL); s('M3.5 8.5h17'); s('M10.5 4l-.5 4.5'); s('M13.5 4l.5 4.5'); s('M8.5 14.5l2.5 2.5 4.5-4.5'); } },
    'package-return': { tags: ['devolución', 'paquete', 'return'], draw: ({ s }) => { s(PARCEL); s('M3.5 8.5h17'); s('M9.5 12.5h4a2.25 2.25 0 0 1 0 4.5H10'); s('M11.5 10.5l-2 2 2 2'); } },
    'package-clock': { tags: ['envío pendiente', 'entrega', 'tiempo'], draw: ({ s, circle }) => {
      s('M3 8.5 5 4h10.5l2 4.5'); s('M3 8.5V19a2 2 0 0 0 2 2h6'); s('M3 8.5h14.5V10'); s('M10.25 4v4.5'); circle(17, 16.5, 4.5); s('M17 14.5v2l1.5 1');
    } },
    boxes: { tags: ['cajas', 'inventario', 'almacén', 'stock'], draw: ({ rect, s }) => {
      rect(8, 3.5, 8, 7.5, 1); rect(2.5, 13.5, 8, 7.5, 1); rect(13.5, 13.5, 8, 7.5, 1); s('M12 3.5v2.5'); s('M6.5 13.5V16'); s('M17.5 13.5V16');
    } },
    'hand-package': { tags: ['entrega', 'recibir paquete', 'delivery'], draw: ({ s, rect }) => {
      rect(9, 2.5, 9, 8, 1.5); s('M13.5 2.5v3');
      s('M2.5 15.5h3l3.5 2h3.5a1.5 1.5 0 0 0 0-3H10'); s('M12.5 17.5l5-2.5a1.7 1.7 0 0 1 2 2.7l-5 3.8H5.5L2.5 21');
    } },
    'truck-fast': { tags: ['envío rápido', 'entrega exprés', 'delivery'], draw: ({ s, circle }) => {
      s('M8 5.5a1 1 0 0 1 1-1h7.5V16H8z'); s('M16.5 8.5h2.5l2.5 3.5v4h-5'); circle(10.5, 18, 2); circle(18.5, 18, 2);
      s('M2 8.5h3.5'); s('M3 12h2.5'); s('M4 15.5h1.5');
    } },
    // ── pagos y dinero ──
    'credit-card-plus': { tags: ['añadir tarjeta', 'pago', 'card'], categories: ['finance'], draw: (c) => { card(c); c.s('M18.5 15v6'); c.s('M15.5 18h6'); } },
    'credit-card-check': { tags: ['pago aprobado', 'tarjeta', 'payment'], categories: ['finance'], draw: (c) => { card(c); c.s('M15.5 18l2 2 3.5-4'); } },
    'credit-card-x': { tags: ['pago rechazado', 'tarjeta', 'declined'], categories: ['finance'], draw: (c) => { card(c); c.s('M16 15.5l5 5'); c.s('M21 15.5l-5 5'); } },
    cards: { tags: ['tarjetas', 'pago', 'cards'], categories: ['finance'], draw: ({ rect, s }) => {
      s('M6 7.5V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-1'); rect(2, 8, 17, 12, 2); s('M2 12.5h17');
    } },
    contactless: { tags: ['sin contacto', 'nfc', 'pago', 'contactless'], categories: ['finance'], draw: ({ s }) => {
      for (const r of [4, 7.5, 11]) { const k = r * Math.SQRT1_2; s(`M${5.1 + k} ${12 - k}a${r} ${r} 0 0 1 0 ${2 * k}`); }
    } },
    atm: { tags: ['cajero automático', 'retirar efectivo', 'atm'], categories: ['finance'], draw: ({ rect, s, circle }) => {
      rect(2.5, 3, 19, 8, 2); s('M6 7.5h12'); s('M7.5 7.5v12a1.5 1.5 0 0 0 1.5 1.5h6a1.5 1.5 0 0 0 1.5-1.5v-12'); circle(12, 15.5, 1.75);
    } },
    banknotes: { tags: ['billetes', 'efectivo', 'dinero', 'cash'], categories: ['finance'], draw: ({ rect, s, circle }) => {
      s('M2 15.5V7a2 2 0 0 1 2-2h14.5'); rect(5, 8.5, 17, 11.5, 2); circle(13.5, 14.25, 2.5);
    } },
    coin: { tags: ['moneda', 'dinero', 'coin'], categories: ['finance'], draw: ({ s }) => {
      s('M10.5 3a6 9 0 1 0 0 18 6 9 0 1 0 0-18z'); s('M10.5 3h3a6 9 0 0 1 0 18h-3'); s('M10.5 8.5v7');
    } },
    'wallet-cards': { tags: ['cartera', 'tarjetas', 'billetera'], categories: ['finance', 'commerce'], draw: ({ rect, s }) => {
      s('M6 8l9.5-4.5 2.2 4.5'); rect(2.5, 8, 19, 13, 2); s('M21.5 12.5h-4a2 2 0 0 0 0 4h4');
    } },
    'money-send': { tags: ['enviar dinero', 'transferencia', 'pagar'], categories: ['finance'], draw: ({ rect, s, circle }) => {
      rect(2, 11, 20, 10, 2); circle(12, 16, 2); s('M12 8V2.5'); s('M9.5 5 12 2.5 14.5 5');
    } },
    'money-receive': { tags: ['recibir dinero', 'cobro', 'ingreso'], categories: ['finance'], draw: ({ rect, s, circle }) => {
      rect(2, 11, 20, 10, 2); circle(12, 16, 2); s('M12 2.5V8'); s('M9.5 5.5 12 8l2.5-2.5');
    } },
    'money-bag': { tags: ['bolsa de dinero', 'saco', 'riqueza'], categories: ['finance'], draw: ({ s }) => {
      s('M9.5 7.5h5c3.5 2.5 6 5.5 6 8.5a5 5 0 0 1-5 5h-7a5 5 0 0 1-5-5c0-3 2.5-6 6-8.5z'); s('M9.5 7.5 7.5 3h9l-2 4.5'); $(s, 12, 14.5, 1.4, 2.25);
    } },
    'money-growth': { tags: ['inversión', 'crecimiento', 'invest'], categories: ['finance'], draw: ({ s }) => {
      s('M4.5 16.5a7.5 3 0 1 0 15 0 7.5 3 0 1 0-15 0z'); s('M4.5 16.5v2a7.5 3 0 0 0 15 0v-2');
      s('M12 13.5V8'); s('M12 9C12 6 10 4 6.5 4c0 3 2 5 5.5 5z'); s('M12 10.5c0-2.5 2-4.5 5.5-4.5 0 3-2 4.5-5.5 4.5z');
    } },
    cashback: { tags: ['reembolso', 'devolución de dinero', 'cashback'], categories: ['finance'], draw: ({ s }) => {
      s('M20.5 12A8.5 8.5 0 1 1 18 6'); s('M14 6h4V2'); $(s, 12, 12, 1.5, 2.5);
    } },
    'dollar-circle': { tags: ['dólar', 'moneda', 'precio'], categories: ['finance'], draw: ({ circle, s }) => { circle(12, 12, 9); $(s, 12, 12, 1.75, 2.75); } },
    pound: { tags: ['libra', 'esterlina', 'moneda'], categories: ['finance'], draw: ({ s }) => { s('M17 6a4 4 0 0 0-7.5 2v6.5c0 2.5-1 4.5-3 6h11'); s('M6 13h8'); } },
    yen: { tags: ['yen', 'yuan', 'moneda'], categories: ['finance'], draw: ({ s }) => { s('M6 3l6 8 6-8'); s('M12 11v10'); s('M7.5 13h9'); s('M7.5 17h9'); } },
    rupee: { tags: ['rupia', 'india', 'moneda'], categories: ['finance'], draw: ({ s }) => { s('M6 3.5h12'); s('M6 8h12'); s('M6 3.5h3a4.75 4.75 0 0 1 0 9.5H6l8.5 7.5'); } },
    ruble: { tags: ['rublo', 'moneda'], categories: ['finance'], draw: ({ s }) => { s('M8 21V3.5h5.5a4.5 4.5 0 0 1 0 9H5.5'); s('M5.5 16.5h9'); } },
    won: { tags: ['won', 'corea', 'moneda'], categories: ['finance'], draw: ({ s }) => { s('M3.5 4l3.5 16L12 7l5 13 3.5-16'); s('M2.5 10.5h19'); } },
    lira: { tags: ['lira', 'turquía', 'moneda'], categories: ['finance'], draw: ({ s }) => { s('M9.5 3v18a8 8 0 0 0 8-8'); s('M5.5 11.5l9-3.5'); s('M5.5 15.5l9-3.5'); } },
    cent: { tags: ['centavo', 'céntimo', 'moneda'], categories: ['finance'], draw: ({ s }) => { s('M16.5 8.2a6 6 0 1 0 0 7.6'); s('M12 3.5v17'); } },
    franc: { tags: ['franco', 'suiza', 'moneda'], categories: ['finance'], draw: ({ s }) => { s('M8 21V3.5h9'); s('M8 11h7'); s('M5 16.5h7'); } },
    naira: { tags: ['naira', 'nigeria', 'moneda'], categories: ['finance'], draw: ({ s }) => { s('M6.5 20.5v-17l11 17v-17'); s('M3.5 10h17'); s('M3.5 14h17'); } },
    cheque: { tags: ['cheque', 'talonario', 'check'], categories: ['finance'], draw: ({ rect, s }) => {
      rect(2, 5.5, 20, 13, 2); s('M5.5 9.5h6'); s('M15 9.5h3.5'); s('M5.5 15h4'); s('M13 15.5c.8-1.5 1.6-1.6 2-.5s1 1.4 1.8.3 1.2-1 2.2-.3');
    } },
    ledger: { tags: ['libro contable', 'contabilidad', 'ledger'], categories: ['finance'], draw: ({ s }) => {
      s('M20 2.5v19H6.5A2.5 2.5 0 0 1 4 19V5a2.5 2.5 0 0 1 2.5-2.5z'); s('M4 19a2 2 0 0 1 2-2h14'); $(s, 12, 9.75, 1.5, 2.5);
    } },
    insurance: { tags: ['seguro', 'protección', 'insurance'], categories: ['finance'], draw: ({ s }) => { s(SHIELD); $(s, 12, 12, 1.6, 2.75); } },
    'credit-card-lock': { tags: ['pago seguro', 'tarjeta', 'secure payment'], categories: ['finance'], draw: (c) => { card(c); c.rect(15.5, 17.5, 6, 4, 1); c.s('M17 17.5V16a1.5 1.5 0 0 1 3 0v1.5'); } },
    'euro-circle': { tags: ['euro', 'moneda', 'precio'], categories: ['finance'], draw: ({ circle, s }) => { circle(12, 12, 9); s('M15.75 8.25a5 5 0 1 0 0 7.5'); s('M6.5 10.5h6'); s('M6.5 13.5h6'); } },
    'hand-banknote': { tags: ['pagar en efectivo', 'billete', 'mano'], categories: ['finance'], draw: ({ rect, s, circle }) => {
      rect(7, 2.5, 14, 8.5, 1.5); circle(14, 6.75, 1.75);
      s('M2.5 15.5h3l3.5 2h3.5a1.5 1.5 0 0 0 0-3H10'); s('M12.5 17.5l5-2.5a1.7 1.7 0 0 1 2 2.7l-5 3.8H5.5L2.5 21');
    } },
    'calendar-dollar': { tags: ['día de pago', 'vencimiento', 'factura'], categories: ['finance'], draw: ({ rect, s }) => {
      rect(3, 4.5, 18, 17, 2); s('M3 9.5h18'); s('M8 2.5v4'); s('M16 2.5v4'); $(s, 12, 15.5, 1.4, 2.4);
    } },
    // ── negocio y oficina ──
    'briefcase-plus': { tags: ['nuevo empleo', 'maletín', 'trabajo'], categories: ['business'], draw: (c) => { brief(c); c.s('M18.5 15v6'); c.s('M15.5 18h6'); } },
    'briefcase-check': { tags: ['trabajo hecho', 'maletín', 'contratado'], categories: ['business'], draw: (c) => { brief(c); c.s('M15.5 18l2 2 3.5-4'); } },
    'briefcase-search': { tags: ['buscar empleo', 'maletín', 'job search'], categories: ['business'], draw: (c) => { brief(c); c.circle(17.5, 17.5, 2.75); c.s('M19.5 19.5l2 2'); } },
    'briefcase-dollar': { tags: ['salario', 'maletín', 'negocio'], categories: ['business', 'finance'], draw: ({ rect, s }) => {
      rect(2.5, 7, 19, 13.5, 2); s('M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2'); $(s, 12, 13.75, 1.4, 2.4);
    } },
    'org-chart': { tags: ['organigrama', 'jerarquía', 'equipo'], categories: ['business'], draw: ({ circle, s }) => {
      circle(12, 5, 2.5); s('M12 7.5v7'); s('M5 14.5V13a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v1.5'); circle(5, 18.5, 2.5); circle(12, 18.5, 2.5); circle(19, 18.5, 2.5);
    } },
    contract: { tags: ['contrato', 'acuerdo', 'firma'], categories: ['business'], draw: ({ s }) => {
      s(FILE); s('M14 2.5v6h6'); s('M8 9h3'); s('M8 12.5h8'); s('M8 17.5c1-1.5 2-1.6 2.3-.3s1 1.4 2 .2 1.4-1.2 2.2-.4h1.5');
    } },
    signature: { tags: ['firma', 'firmar', 'sign'], categories: ['business'], draw: ({ s }) => {
      s('M3 20.5h18'); s('M3.5 15.5c3-1 4.5-5 4.5-8S6.5 4.5 6 7.5s.5 8 3 8 3-4 4-4-.2 3.5 1 3.5 2-2 3-2 1 2 2 2h1.5');
    } },
    resume: { tags: ['currículum', 'cv', 'candidato'], categories: ['business'], draw: ({ s, circle }) => {
      s(FILE); s('M14 2.5v6h6'); circle(12, 13, 2); s('M8.5 19a3.5 3.5 0 0 1 7 0');
    } },
    'id-badge': { tags: ['credencial', 'gafete', 'identificación'], categories: ['business'], draw: ({ rect, s, circle }) => {
      rect(5, 3.5, 14, 18, 2); s('M10 7h4'); circle(12, 11.5, 2.25); s('M8.5 17.5a3.5 3.5 0 0 1 7 0');
    } },
    meeting: { tags: ['reunión', 'junta', 'equipo', 'meeting'], categories: ['business'], draw: ({ circle, s }) => {
      s('M2.5 15.5h19'); s('M5 15.5v5.5'); s('M19 15.5v5.5');
      circle(5.25, 7.5, 1.9); circle(12, 5.5, 1.9); circle(18.75, 7.5, 1.9);
      s('M2.5 13a2.75 2.75 0 0 1 5.5 0'); s('M9.5 11a2.5 2.5 0 0 1 5 0'); s('M16 13a2.75 2.75 0 0 1 5.5 0');
    } },
    lectern: { tags: ['atril', 'conferencia', 'discurso'], categories: ['business'], draw: ({ s }) => {
      s('M4.5 7.5h15l-2 4h-11z'); s('M9 11.5l1 10'); s('M15 11.5l-1 10'); s('M7 21.5h10');
    } },
    stamp: { tags: ['sello', 'aprobar', 'stamp'], categories: ['business'], draw: ({ circle, s, rect }) => {
      circle(12, 5, 2.5); s('M10.25 7.5 9.5 12h5l-.75-4.5'); rect(4, 12, 16, 5, 1.5); s('M5 21h14');
    } },
    stapler: { tags: ['grapadora', 'oficina', 'stapler'], categories: ['business'], draw: ({ s, rect }) => {
      s('M4 14l13-4.8a2.5 2.5 0 0 1 3.5 2.3V14z'); s('M4 14v3'); rect(2.5, 17, 19, 3.5, 1.75);
    } },
    thumbtack: { tags: ['chincheta', 'chinche', 'pushpin'], categories: ['business'], draw: ({ s }) => {
      s('M8.5 2.5h7L14 4v4.5l3 4.5H7l3-4.5V4z'); s('M12 13v8.5');
    } },
    binder: { tags: ['carpeta de anillas', 'archivador', 'binder'], categories: ['business'], draw: ({ rect, s }) => {
      rect(5, 2.5, 15, 19, 2); s('M9 2.5v19'); s('M3 7h4'); s('M3 12h4'); s('M3 17h4'); rect(12, 6.5, 5, 4, 1);
    } },
    whiteboard: { tags: ['pizarra', 'pizarrón', 'whiteboard'], categories: ['business'], draw: ({ rect, s }) => {
      rect(3, 3, 18, 12, 1.5); s('M7 15l-2 6.5'); s('M17 15l2 6.5'); s('M6.5 10c1.5-2.5 3-3 4-1.5s2.5 1.5 4-1');
    } },
    desk: { tags: ['escritorio', 'mesa de trabajo', 'oficina'], categories: ['business'], draw: ({ rect, s }) => {
      rect(5.5, 2.5, 7.5, 5.5, 1); s('M9.25 8v3'); s('M2 11h20'); s('M4 11v10'); s('M20 11v10'); s('M13.5 11v6h6.5'); s('M15.75 14h2');
    } },
    'office-chair': { tags: ['silla de oficina', 'silla', 'asiento'], categories: ['business'], draw: ({ rect, s }) => {
      rect(7, 2.5, 10, 7.5, 3); s('M12 10v2.5'); rect(5, 12.5, 14, 3, 1.5); s('M12 15.5V19'); s('M7 21.5 12 19l5 2.5');
    } },
    'file-cabinet': { tags: ['archivador', 'cajonera', 'cabinet'], categories: ['business'], draw: ({ rect, s }) => {
      rect(5, 2.5, 14, 19, 2); s('M5 9h14'); s('M5 15h14'); s('M10.5 5.75h3'); s('M10.5 12h3'); s('M10.5 18.25h3');
    } },
    'paper-shredder': { tags: ['trituradora', 'destructora de papel', 'shredder'], categories: ['business'], draw: ({ rect, s }) => {
      s('M7 9V3h10v6'); rect(3, 9, 18, 6, 2); s('M6.5 15v6'); s('M10 15v5'); s('M14 15v6'); s('M17.5 15v5');
    } },
    'fountain-pen': { tags: ['pluma', 'estilográfica', 'firma'], categories: ['business'], draw: ({ s, dot }) => {
      s('M12 21.5 7 12.5l2.5-6.5h5l2.5 6.5z'); s('M9.5 6V2.5h5V6'); dot(12, 13.25); s('M12 15.5v6');
    } },
  },
};

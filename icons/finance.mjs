export default {
  category: 'finance',
  icons: {
    'piggy-bank': { tags: ['hucha', 'ahorro', 'dinero'], draw: ({ s, dot }) => {
      s('M19 9.5c-.9-2.6-3.8-4.5-7.5-4.5C7.4 5 4 7.7 4 11c0 1.9 1 3.5 2.5 4.6V19a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-1.1c.7.1 1.3.1 2 0V19a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2.3c1.2-.8 2-1.8 2.3-2.7H21v-4.5z');
      s('M4 11c-1.5 0-2-1-2-2'); dot(15.5, 9.5, 1.1); s('M9.5 7.5h3.5');
    } },
    banknote: { tags: ['billete', 'dinero', 'efectivo'], draw: ({ rect, circle, dot }) => { rect(2, 6, 20, 12, 2); circle(12, 12, 2.5); dot(6, 12, 1.1); dot(18, 12, 1.1); } },
    bitcoin: { tags: ['bitcoin', 'cripto', 'btc'], draw: ({ s }) => {
      s('M7 5h7a3.5 3.5 0 0 1 0 7H7z'); s('M7 12h8a3.5 3.5 0 0 1 0 7H7z'); s('M7 5v14'); s('M10 2.5V5'); s('M14 2.5V5'); s('M10 19v2.5'); s('M14 19v2.5'); s('M5 5h2'); s('M5 19h2');
    } },
    scale: { tags: ['balanza', 'justicia', 'legal'], draw: ({ s }) => {
      s('M12 3v18'); s('M7 21h10'); s('M4 7h16'); s('M4 7l-2.5 7a3 3 0 0 0 5 0z'); s('M20 7l-2.5 7a3 3 0 0 0 5 0z');
    } },
    'chart-candlestick': { tags: ['velas', 'bolsa', 'trading'], draw: ({ s, rect }) => {
      s('M7 3v3'); rect(5, 6, 4, 9, 1); s('M7 15v5'); s('M17 3v6'); rect(15, 9, 4, 7, 1); s('M17 16v4');
    } },
    'hand-coins': { tags: ['pago', 'donación', 'dinero'], draw: ({ s, circle }) => {
      circle(15.5, 6, 3); circle(9, 9.5, 2.5);
      s('M2.5 15.5h3l3.5 2h3.5a1.5 1.5 0 0 0 0-3H10'); s('M12.5 17.5l5-2.5a1.7 1.7 0 0 1 2 2.7l-5 3.8H5.5L2.5 21');
    } },
  },
};

export default {
  category: 'food',
  icons: {
    utensils: { tags: ['cubiertos', 'restaurante', 'comida'], draw: ({ s }) => {
      s('M4 3v6a3 3 0 0 0 6 0V3'); s('M7 3v18'); s('M17 21V3c-2 0-3.5 2.5-3.5 6v4a1 1 0 0 0 1 1H17');
    } },
    pizza: { tags: ['pizza', 'comida rápida'], draw: ({ s, dot }) => {
      s('M12 21.5 3 6a17 17 0 0 1 18 0z'); s('M4.8 9a13.5 13.5 0 0 1 14.4 0'); dot(10, 11.5); dot(14, 13.5); dot(11.5, 16.5);
    } },
    apple: { tags: ['manzana', 'fruta', 'sano'], draw: ({ s }) => {
      s('M12 7.5c-1.5-1-3-1.5-4.5-1.5C5 6 3.5 8.3 3.5 11.5c0 4.5 3 9.5 6 9.5 1 0 1.5-.5 2.5-.5s1.5.5 2.5.5c3 0 6-5 6-9.5 0-3.2-1.5-5.5-4-5.5-1.5 0-3 .5-4.5 1.5z');
      s('M12 7.5c0-2 1-3.5 3-4.5');
    } },
    cake: { tags: ['tarta', 'pastel', 'cumpleaños'], draw: ({ s, dot }) => {
      s('M4 21v-7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7'); s('M2.5 21h19'); s('M4 16.5c2.7 0 2.7-1.5 5.3-1.5s2.7 1.5 5.4 1.5 2.6-1.5 5.3-1.5');
      s('M8 12V9.5'); s('M12 12V9.5'); s('M16 12V9.5'); dot(8, 6, 1.2); dot(12, 6, 1.2); dot(16, 6, 1.2);
    } },
    wine: { tags: ['vino', 'copa', 'bebida'], draw: ({ s }) => { s('M7.5 2.5h9l.5 5a5 5 0 0 1-10 0z'); s('M12 12.5v8.5'); s('M8.5 21h7'); } },
    beer: { tags: ['cerveza', 'jarra', 'bebida'], draw: ({ s }) => {
      s('M5 7h10v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z'); s('M15 9.5h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-2'); s('M8.5 11v6'); s('M11.5 11v6');
      s('M5 7a2.5 2.5 0 0 1 2.5-3.5c.8-.8 1.8-1 2.5-1s1.7.2 2.5 1A2.5 2.5 0 0 1 15 7');
    } },
    'ice-cream': { tags: ['helado', 'postre', 'verano'], draw: ({ s }) => { s('M7 11 12 21.5 17 11'); s('M7 11a5 5 0 0 1 10 0z'); } },
    egg: { tags: ['huevo', 'desayuno'], draw: ({ s }) => s('M12 21.5a7 7 0 0 1-7-7.5C5 8.5 8 2.5 12 2.5s7 6 7 11.5a7 7 0 0 1-7 7.5z') },
    carrot: { tags: ['zanahoria', 'verdura', 'vegetal'], draw: ({ s }) => {
      s('M2.5 21.5s9-3 12.5-6.5a3.5 3.5 0 0 0-5-5C6.5 13.5 2.5 21.5 2.5 21.5z'); s('M15.5 8.5l5-1.5'); s('M15.5 8.5 17 3.5'); s('M8.5 15l2 2');
    } },
    'chef-hat': { tags: ['chef', 'cocina', 'cocinero'], draw: ({ s }) => {
      s('M6 13.9A4 4 0 0 1 7 6.1a5 5 0 0 1 10 0 4 4 0 0 1 1 7.8V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1z'); s('M6 17h12');
    } },
    soup: { tags: ['sopa', 'tazón', 'caliente'], draw: ({ s }) => {
      s('M3 12h18a9 9 0 0 1-18 0z'); s('M9 3.5c-1 1.5 1 2.5 0 4.5'); s('M14 3.5c-1 1.5 1 2.5 0 4.5');
    } },
  },
};

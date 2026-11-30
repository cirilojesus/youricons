export default {
  category: 'nature',
  icons: {
    leaf: { tags: ['hoja', 'naturaleza', 'eco', 'planta'], draw: ({ s }) => { s('M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z'); s('M2 21c0-3 1.9-5.4 5.1-6 2.4-.5 4.9-2 5.9-4'); } },
    tree: { tags: ['árbol', 'naturaleza', 'bosque'], draw: ({ s }) => { s('M12 2.5 5 12h3.5L4 18h16l-4.5-6H19z'); s('M12 18v3.5'); } },
    paw: { tags: ['mascota', 'perro', 'gato', 'animal'], draw: ({ circle, s }) => {
      circle(5.5, 10.5, 1.75); circle(9.5, 5.5, 1.75); circle(14.5, 5.5, 1.75); circle(18.5, 10.5, 1.75);
      s('M12 11.5c-3 0-6 4.5-6 7a2.5 2.5 0 0 0 3 2.5c1-.2 2-.6 3-.6s2 .4 3 .6a2.5 2.5 0 0 0 3-2.5c0-2.5-3-7-6-7z');
    } },
    sprout: { tags: ['brote', 'planta', 'crecer', 'eco'], draw: ({ s }) => {
      s('M12 21v-8'); s('M12 13C12 8.5 9 6 4 6c0 4.5 3 7 8 7z'); s('M12 10.5c0-3.5 2.5-6 7-6 0 3.5-2.5 6-7 6z');
    } },
    mountain: { tags: ['montaña', 'paisaje', 'senderismo'], draw: ({ s }) => { s('M2.5 20 9 7.5l3.5 6.5 2.5-4 6.5 10z'); } },
    fish: { tags: ['pez', 'pescado', 'mar'], draw: ({ s, dot }) => {
      s('M6.5 12C9 8 12.5 6 15.5 6c3.5 0 5.5 3 6 6-.5 3-2.5 6-6 6-3 0-6.5-2-9-6z'); s('M6.5 12 2.5 8.5v7z'); dot(16.5, 10.5);
    } },
    feather: { tags: ['pluma', 'ligero', 'escribir'], draw: ({ s }) => {
      s('M20.2 3.8a6 6 0 0 0-8.5 0L5 10.5V19h8.5l6.7-6.7a6 6 0 0 0 0-8.5z'); s('M16 8 2.5 21.5'); s('M17.5 15H9');
    } },
    cactus: { tags: ['cactus', 'desierto', 'planta'], draw: ({ s }) => {
      s('M9 21.5V5a3 3 0 0 1 6 0v16.5'); s('M15 13h2a2 2 0 0 0 2-2V8'); s('M9 15H7a2 2 0 0 1-2-2v-3'); s('M5.5 21.5h13');
    } },
    waves: { tags: ['olas', 'agua', 'mar', 'playa'], draw: ({ s }) => {
      for (const y of [7, 12, 17]) s(`M2.5 ${y}c1.6-1.5 3.2-1.5 4.75 0s3.15 1.5 4.75 0 3.15-1.5 4.75 0 3.15 1.5 4.75 0`);
    } },
    flower: { tags: ['flor', 'primavera', 'jardín'], draw: ({ s, dot }) => {
      s('M12 4a3 3 0 1 1 4 4 3 3 0 1 1-4 4 3 3 0 1 1-4-4 3 3 0 1 1 4-4z'); dot(12, 8, 1.25);
      s('M12 12v9.5'); s('M12 18c-1.5-2-3.5-2.5-5.5-2.5 0 2 1.5 4 5.5 4'); s('M12 18c1.5-2 3.5-2.5 5.5-2.5 0 2-1.5 4-5.5 4');
    } },
  },
};

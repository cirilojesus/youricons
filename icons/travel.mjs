export default {
  category: 'travel',
  icons: {
    map: { tags: ['mapa', 'plano', 'ruta'], draw: ({ s }) => { s('M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20z'); s('M9 4v13.5'); s('M15 6.5V20'); } },
    navigation: { tags: ['navegación', 'gps', 'dirección'], draw: ({ s }) => s('M3 11 21 3l-8 18-2-8z') },
    'navigation-fill': { tags: ['navegación', 'gps'], draw: ({ solid }) => solid('M3 11 21 3l-8 18-2-8z') },
    route: { tags: ['ruta', 'camino', 'trayecto'], draw: ({ circle, s }) => {
      circle(6, 19, 2.5); circle(18, 5, 2.5); s('M8.5 19H16.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7h8');
    } },
    bus: { tags: ['autobús', 'transporte', 'bus'], draw: ({ rect, s, dot }) => {
      rect(4, 3, 16, 15, 3); s('M4 11h16'); s('M7.5 18v2.5'); s('M16.5 18v2.5'); dot(8, 14.5); dot(16, 14.5); s('M9.5 6.5h5');
    } },
    train: { tags: ['tren', 'metro', 'transporte'], draw: ({ rect, s, dot }) => {
      rect(5, 2.5, 14, 15, 3); s('M5 10h14'); s('M12 2.5V10'); dot(8.5, 13.75); dot(15.5, 13.75); s('M8 21l1.5-3.5'); s('M16 21l-1.5-3.5');
    } },
    bike: { tags: ['bicicleta', 'ciclismo', 'bici'], draw: ({ circle, s }) => {
      circle(5.5, 16.5, 3.5); circle(18.5, 16.5, 3.5); s('M5.5 16.5 9 9.5h7.5l2 7'); s('M9 9.5l3.5 7 4-7'); s('M7.5 6.5h3'); s('M16.5 9.5 15.5 6H18');
    } },
    ship: { tags: ['barco', 'crucero', 'mar'], draw: ({ s }) => {
      s('M2.5 20.5c1.5 1 3 1 4.75 0s3.25-1 4.75 0 3.25 1 4.75 0 3.25-1 4.75 0'); s('M4.5 17 3 12h18l-1.5 5'); s('M6 12V7.5h12V12'); s('M12 7.5V3.5'); s('M10 3.5h2');
    } },
    luggage: { tags: ['maleta', 'equipaje', 'viaje'], draw: ({ rect, s }) => {
      rect(4, 7, 16, 13, 2); s('M9 7V4.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V7'); s('M8.5 7v13'); s('M15.5 7v13'); s('M7 20v1.5'); s('M17 20v1.5');
    } },
    hotel: { tags: ['hotel', 'cama', 'alojamiento', 'dormir'], draw: ({ s, circle }) => {
      s('M2.5 5v15'); s('M2.5 13h19v7'); s('M2.5 17h19'); circle(7, 9.5, 1.75); s('M11 13V10a1.5 1.5 0 0 1 1.5-1.5H19a2.5 2.5 0 0 1 2.5 2.5V13');
    } },
    tent: { tags: ['tienda de campaña', 'camping', 'acampar'], draw: ({ s }) => {
      s('M2.5 20.5h19'); s('M12 4.5 4 20.5'); s('M12 4.5l8 16'); s('M12 13.5l-3 7'); s('M12 13.5l3 7'); s('M10 2.5l2 2 2-2');
    } },
    passport: { tags: ['pasaporte', 'documento', 'viaje'], draw: ({ rect, circle, s }) => { rect(5, 2.5, 14, 19, 2); circle(12, 10, 3.5); s('M9 17h6'); } },
    fuel: { tags: ['gasolina', 'combustible', 'gasolinera'], draw: ({ s }) => {
      s('M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16'); s('M3 21h12'); s('M4 10h10'); s('M14 13h1.5a1.5 1.5 0 0 1 1.5 1.5v2a1.5 1.5 0 0 0 3 0V8l-3-3');
    } },
    parking: { tags: ['aparcamiento', 'parking', 'estacionar'], draw: ({ rect, s }) => { rect(3, 3, 18, 18, 3); s('M9.5 17V7h3.5a3 3 0 0 1 0 6H9.5'); } },
    landmark: { tags: ['banco', 'museo', 'gobierno', 'monumento'], draw: ({ s }) => {
      s('M3 21h18'); s('M4 10h16'); s('M3.5 7.5 12 3l8.5 4.5z'); s('M6.5 10v8'); s('M10.5 10v8'); s('M13.5 10v8'); s('M17.5 10v8'); s('M4 18h16');
    } },
  },
};

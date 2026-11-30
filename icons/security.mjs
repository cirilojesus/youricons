const SHIELD = 'M12 2.5 4.5 5.5v6c0 4.6 3.2 8.2 7.5 10 4.3-1.8 7.5-5.4 7.5-10v-6z';
const CORNERS = ({ s }) => {
  s('M3 8V5a2 2 0 0 1 2-2h3'); s('M16 3h3a2 2 0 0 1 2 2v3'); s('M21 16v3a2 2 0 0 1-2 2h-3'); s('M8 21H5a2 2 0 0 1-2-2v-3');
};

export default {
  category: 'security',
  icons: {
    fingerprint: { tags: ['huella', 'biometría', 'identidad'], draw: ({ s }) => {
      s('M12 11v3a9 9 0 0 1-1.5 5'); s('M8.5 12a3.5 3.5 0 0 1 7 0v2'); s('M5.5 14a6.5 6.5 0 0 1 11.5-6'); s('M15.5 17.5a14 14 0 0 1-1.2 3.5');
      s('M18.3 10.5a7 7 0 0 1 .2 3'); s('M8.5 15.5a8 8 0 0 1-1.5 4'); s('M3.5 10a9 9 0 0 1 15-5.5');
    } },
    scan: { tags: ['escanear', 'cámara', 'qr'], draw: (c) => { CORNERS(c); c.s('M7 12h10'); } },
    'scan-face': { tags: ['reconocimiento facial', 'face id'], draw: (c) => {
      CORNERS(c); c.dot(9, 9.5); c.dot(15, 9.5); c.s('M9 14.5a4 4 0 0 0 6 0');
    } },
    'shield-alert': { tags: ['escudo', 'alerta', 'riesgo'], draw: ({ s, dot }) => { s(SHIELD); s('M12 8v4'); dot(12, 15.5); } },
    'shield-off': { tags: ['escudo', 'desprotegido'], draw: ({ s, cutS }) => { s(SHIELD); cutS('M3 3l18 18', 5); s('M3 3l18 18'); } },
    password: { tags: ['contraseña', 'pin', 'clave'], draw: ({ rect, s }) => {
      rect(2, 6, 20, 12, 3);
      for (const x of [7, 12, 17]) { s(`M${x} 9.5v5`, 1.6); s(`M${x - 2.2} 10.75l4.4 2.5`, 1.6); s(`M${x - 2.2} 13.25l4.4-2.5`, 1.6); }
    } },
    siren: { tags: ['sirena', 'alarma', 'emergencia'], draw: ({ s }) => {
      s('M6 17v-5a6 6 0 0 1 12 0v5'); s('M4 17h16v4H4z'); s('M12 2v1.5'); s('M3.5 6 4.5 7'); s('M20.5 6l-1 1'); s('M10 11.5a2 2 0 0 1 2-2');
    } },
    vault: { tags: ['caja fuerte', 'bóveda', 'seguro'], draw: ({ rect, circle, s }) => {
      rect(3, 3, 18, 16, 2); circle(12, 11, 3.5); s('M12 7.5v1'); s('M15.5 11h-1'); s('M7 19v2'); s('M17 19v2');
    } },
  },
};

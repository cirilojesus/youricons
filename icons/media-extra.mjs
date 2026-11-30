import { ellipse, pt } from '../scripts/lib/geometry.mjs';

// --- helpers locales -------------------------------------------------------
const f = (n) => +n.toFixed(2);
// rota un punto alrededor de (cx, cy)
const rp = (x, y, deg, cx = 12, cy = 12) => {
  const a = (deg * Math.PI) / 180, dx = x - cx, dy = y - cy;
  return [f(cx + dx * Math.cos(a) - dy * Math.sin(a)), f(cy + dx * Math.sin(a) + dy * Math.cos(a))];
};
// rota un path que solo usa comandos absolutos M, L, A, Z
const rot = (d, deg, cx = 12, cy = 12) => {
  const tk = d.match(/[MLAZ]|-?\d*\.?\d+/g);
  let out = '', i = 0, cmd = '';
  const num = () => +tk[i++];
  while (i < tk.length) {
    if (/[MLAZ]/.test(tk[i])) { cmd = tk[i++]; out += cmd; if (cmd === 'Z') continue; }
    if (cmd === 'M' || cmd === 'L') { const [x, y] = rp(num(), num(), deg, cx, cy); out += `${x} ${y} `; }
    else if (cmd === 'A') { const r1 = num(), r2 = num(), xr = num(), la = num(), sw = num(); const [x, y] = rp(num(), num(), deg, cx, cy); out += `${r1} ${r2} ${xr} ${la} ${sw} ${x} ${y} `; }
  }
  return out.trim();
};
const line = (a, b) => `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`;

const SPEAKER = 'M11 5 6.5 9H3.5a.5.5 0 0 0-.5.5v5a.5.5 0 0 0 .5.5h3l4.5 4z';
const CAMERA = 'M3 8a2 2 0 0 1 2-2h2.5L9 3.5h6L16.5 6H19a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z';
const BT = 'M6.5 7l11 10-5.5 5V2l5.5 5-11 10';
const SLASH = 'M3 3l18 18';
const monitor = ({ rect, s }) => { s('M8 21h8'); s('M12 16.5V21'); rect(2.5, 3.5, 19, 13, 2); };
const battery = ({ rect, s }) => { rect(2, 7, 17, 10, 2); s('M22 11v2'); };
const slash = ({ s, cutS }) => { cutS(SLASH, 5); s(SLASH); };

// guitarra / violín (dibujados en vertical y rotados 45°)
const GUITAR_BODY = rot('M9.08 12.44A5 5 0 1 0 14.92 12.44A3.5 3.5 0 1 0 9.08 12.44Z', 45);

// clapperboard: barra superior inclinada
const CLAP_A = 12;
const clapStick = () => {
  const P = (x, y) => rp(x, y, -CLAP_A, 3, 10.5);
  const pts = [P(3, 10.5), P(21, 10.5), P(21, 7.5), P(3, 7.5)];
  return { d: `M${pts.map((p) => p.join(' ')).join('L')}Z`, stripes: [8, 13.5].map((x) => line(P(x, 10.5), P(x + 2.5, 7.5))) };
};

// aperture: 6 láminas
const apertureLines = () => {
  const out = [];
  const v = (i) => pt(12, 12, 4.2, i * 60 + 30);
  for (let i = 0; i < 6; i++) {
    const a = v(i), b = v(i + 1);
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    // intersección del rayo a + t·u con la circunferencia r=9.5
    const ox = a[0] - 12, oy = a[1] - 12, B = ox * ux + oy * uy, C = ox * ox + oy * oy - 9.5 * 9.5;
    const t = -B + Math.sqrt(B * B - C);
    out.push(line([f(a[0]), f(a[1])], [f(a[0] + ux * t), f(a[1] + uy * t)]));
  }
  return out;
};

export default {
  category: 'media',
  icons: {
    // ---- reproducción ------------------------------------------------------
    'play-pause': { tags: ['reproducir pausa', 'play pause'], draw: ({ s }) => { s('M3 6v12l8-6z'); s('M15 6v12'); s('M20 6v12'); } },
    'pause-circle': { tags: ['pausa', 'pause'], draw: ({ circle, s }) => { circle(12, 12, 9.5); s('M10 9v6'); s('M14 9v6'); } },
    'stop-circle': { tags: ['parar', 'detener', 'stop'], draw: ({ circle, rect }) => { circle(12, 12, 9.5); rect(9, 9, 6, 6, 1); } },
    'skip-forward-circle': { tags: ['siguiente', 'next'], draw: ({ circle, s }) => { circle(12, 12, 9.5); s('M8.5 8.5v7l5-3.5z'); s('M15.5 8.5v7'); } },
    'skip-back-circle': { tags: ['anterior', 'previous'], draw: ({ circle, s }) => { circle(12, 12, 9.5); s('M15.5 8.5v7l-5-3.5z'); s('M8.5 8.5v7'); } },
    record: { tags: ['grabar', 'grabación', 'rec'], draw: ({ circle, disc }) => { disc(12, 12, 4.5); circle(12, 12, 9.5); } },
    eject: { tags: ['expulsar', 'eject'], draw: ({ s }) => { s('M12 4.5 4.5 13.5h15z'); s('M4.5 18.5h15'); } },
    'repeat-once': { tags: ['repetir una vez', 'repeat one'], draw: ({ s }) => {
      s('M17 2.5 20.5 6 17 9.5'); s('M3.5 11.5V10a4 4 0 0 1 4-4h13');
      s('M7 21.5 3.5 18 7 14.5'); s('M20.5 12.5V14a4 4 0 0 1-4 4h-13'); s('M11 10.5l1.5-1v5');
    } },
    replay: { tags: ['volver a reproducir', 'replay'], draw: ({ s }) => {
      s('M3.5 12a8.5 8.5 0 1 0 2.5-6L3.5 8.5'); s('M3.5 3.5v5h5'); s('M10.5 9v6l4.5-3z');
    } },
    playlist: { tags: ['lista de reproducción', 'playlist'], draw: ({ s, circle }) => {
      s('M3 5.5h13'); s('M3 10.5h13'); s('M3 15.5h7'); circle(15.5, 18, 2.5); s('M18 18V9.5l3.5-1.5');
    }, categories: ['music'] },
    'playlist-add': { tags: ['añadir a la lista', 'playlist add'], draw: ({ s }) => {
      s('M3 6h11'); s('M3 11h11'); s('M3 16h7'); s('M17.5 13v7'); s('M14 16.5h7');
    }, categories: ['music'] },
    'playlist-play': { tags: ['reproducir lista', 'playlist play'], draw: ({ s }) => {
      s('M3 6h13'); s('M3 11h13'); s('M3 16h7'); s('M14.5 13.5v7l5.5-3.5z');
    }, categories: ['music'] },
    'volume-plus': { tags: ['subir volumen', 'volume up'], draw: ({ s }) => { s(SPEAKER); s('M18 9v6'); s('M15 12h6'); } },
    'volume-minus': { tags: ['bajar volumen', 'volume down'], draw: ({ s }) => { s(SPEAKER); s('M15 12h6'); } },
    subtitles: { tags: ['subtítulos', 'closed captions', 'cc'], draw: ({ rect, s }) => {
      rect(2.5, 4.5, 19, 15, 2); s('M6.5 12h3.5'); s('M13 12h4.5'); s('M6.5 15.5h6'); s('M15.5 15.5h2');
    } },

    // ---- música ------------------------------------------------------------
    equalizer: { tags: ['ecualizador', 'equalizer', 'niveles'], draw: ({ s }) => {
      s('M4 14v6'); s('M8 8v12'); s('M12 4v16'); s('M16 10v10'); s('M20 13v7');
    }, categories: ['music'] },
    waveform: { tags: ['onda de audio', 'waveform', 'sonido'], draw: ({ s }) => {
      s('M3 10v4'); s('M6.5 7v10'); s('M10 3.5v17'); s('M13.5 8v8'); s('M17 5.5v13'); s('M20.5 10v4');
    }, categories: ['music'] },
    mixer: { tags: ['mezclador', 'mesa de mezclas', 'mixer'], draw: ({ s, circle }) => {
      s('M5 3v9'); circle(5, 14.5, 2.5); s('M5 17v4');
      s('M12 3v2'); circle(12, 7.5, 2.5); s('M12 10v11');
      s('M19 3v7.5'); circle(19, 13, 2.5); s('M19 15.5V21');
    }, categories: ['music'] },
    speaker: { tags: ['altavoz', 'bafle', 'speaker'], draw: ({ rect, circle, dot }) => { rect(5, 2.5, 14, 19, 2.5); circle(12, 14.5, 3.5); dot(12, 7); }, categories: ['music', 'devices'] },
    'smart-speaker': { tags: ['altavoz inteligente', 'asistente', 'smart speaker'], draw: ({ s }) => {
      s(ellipse(12, 5.5, 6, 2.5)); s('M6 5.5v13c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-13'); s('M10 12h4');
    }, categories: ['devices', 'music'] },
    boombox: { tags: ['radiocasete', 'boombox', 'estéreo'], draw: ({ rect, s, circle }) => {
      rect(2, 8, 20, 12, 2); s('M6 8V5.5A1.5 1.5 0 0 1 7.5 4h9A1.5 1.5 0 0 1 18 5.5V8'); circle(7, 14, 2.5); circle(17, 14, 2.5); s('M11 12.5h2'); s('M11 15.5h2');
    }, categories: ['music'] },
    headset: { tags: ['auriculares con micrófono', 'headset', 'soporte'], draw: ({ s, rect }) => {
      s('M4 13v-2a8 8 0 0 1 16 0v2'); rect(3, 12, 4, 6, 1.5); rect(17, 12, 4, 6, 1.5); s('M19 18a3 3 0 0 1-3 3h-3');
    } },
    earbuds: { tags: ['auriculares inalámbricos', 'earbuds', 'cascos'], draw: ({ circle, s }) => {
      s('M9.5 7.5V19a1.25 1.25 0 0 1-2.5 0v-8.15A3.5 3.5 0 1 1 9.5 7.5z'); s('M14.5 7.5V19a1.25 1.25 0 0 0 2.5 0v-8.15A3.5 3.5 0 1 0 14.5 7.5z');
    }, categories: ['music', 'devices'] },
    'mic-handheld': { tags: ['micrófono de mano', 'karaoke', 'cantar'], draw: ({ circle, s }) => {
      circle(15.5, 8.5, 5); s('M12 12 4.5 19.5'); s('M11.8 6.3 17.7 12.2');
    }, categories: ['music'] },
    'mic-studio': { tags: ['micrófono de estudio', 'grabación', 'vintage mic'], draw: ({ rect, s }) => {
      rect(8, 2.5, 8, 12, 4); s('M8 8.5h3'); s('M13 8.5h3'); s('M5 10.5a7 7 0 0 0 14 0'); s('M12 17.5v4'); s('M8.5 21.5h7');
    }, categories: ['music'] },
    'music-note': { tags: ['nota musical', 'corchea', 'music note'], draw: ({ circle, s }) => { circle(9, 17.5, 3.5); s('M12.5 17.5V3.5l6.5 3.5'); }, categories: ['music'] },
    'music-note-off': { tags: ['sin música', 'silenciar', 'music off'], draw: (c) => { c.circle(9, 17.5, 3.5); c.s('M12.5 17.5V3.5l6.5 3.5'); slash(c); }, categories: ['music'] },
    album: { tags: ['álbum', 'disco', 'album'], draw: ({ rect, circle, dot }) => { rect(3, 3, 18, 18, 2); circle(12, 12, 5); dot(12, 12); }, categories: ['music'] },
    disc: { tags: ['cd', 'disco', 'dvd'], draw: ({ circle, s }) => { circle(12, 12, 9.5); circle(12, 12, 2); s('M5.5 12A6.5 6.5 0 0 1 12 5.5'); }, categories: ['music', 'devices'] },
    vinyl: { tags: ['vinilo', 'disco', 'record'], draw: ({ circle, disc, cutDisc, s }) => {
      circle(12, 12, 9.5); disc(12, 12, 3); cutDisc(12, 12, 0.9); s('M5.5 12a6.5 6.5 0 0 1 6.5-6.5'); s('M18.5 12a6.5 6.5 0 0 1-6.5 6.5');
    }, categories: ['music'] },
    turntable: { tags: ['tocadiscos', 'giradiscos', 'turntable'], draw: ({ rect, circle, dot, s }) => {
      rect(2.5, 3.5, 19, 17, 2); circle(10, 12, 4.5); dot(10, 12, 1); s('M18 7v7l-2.5 2.5');
    }, categories: ['music'] },
    cassette: { tags: ['casete', 'cinta', 'cassette'], draw: ({ rect, circle, s }) => {
      rect(2, 4.5, 20, 15, 2); circle(8, 10.5, 2); circle(16, 10.5, 2); s('M8 12.5h8'); s('M6 19.5l1.5-3.5h9l1.5 3.5');
    }, categories: ['music'] },
    podcast: { tags: ['podcast', 'emisión', 'audio'], draw: ({ s, disc }) => {
      s('M5.99 16.51a8.5 8.5 0 1 1 12.02 0'); s('M8.46 14.04a5 5 0 1 1 7.08 0'); disc(12, 10.5, 2); s('M12 15v6');
    }, categories: ['music'] },
    guitar: { tags: ['guitarra', 'instrumento', 'guitar'], draw: ({ s, circle }) => {
      s(GUITAR_BODY); s(rot('M12 7L12 2.5', 45)); s(rot('M10.8 2.5L13.2 2.5', 45));
      const [hx, hy] = rp(12, 15, 45); circle(hx, hy, 1.4);
    }, categories: ['music'] },
    saxophone: { tags: ['saxofón', 'jazz', 'saxophone'], draw: ({ s, dot }) => {
      s('M4.5 3.5h4l1.5 1.5'); s('M10 5v10a4.5 4.5 0 0 0 9 0v-3'); s('M16.5 8.5h5L19 12z'); dot(13, 8, 1); dot(13, 11, 1); dot(13, 14, 1);
    }, categories: ['music'] },
    piano: { tags: ['piano', 'teclado', 'teclas'], draw: ({ rect, s, box }) => {
      rect(3, 4, 18, 16, 2); s('M9 13v7'); s('M15 13v7'); box(7.5, 4, 3, 9, 0.8); box(13.5, 4, 3, 9, 0.8);
    }, categories: ['music'] },
    drum: { tags: ['tambor', 'batería', 'drum'], draw: ({ s }) => {
      s(ellipse(12, 10, 8, 3)); s('M4 10v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7'); s('M8 14v5.5'); s('M16 14v5.5'); s('M4.5 3l4.5 4.5'); s('M19.5 3 15 7.5');
    }, categories: ['music'] },
    trumpet: { tags: ['trompeta', 'instrumento', 'trumpet'], draw: ({ s }) => {
      s('M3 11h11.5'); s('M14.5 9.5 21 5.5v11l-6.5-4z'); s('M6.5 7.5V11'); s('M10.5 7.5V11'); s('M5 11v2.5A2.5 2.5 0 0 0 7.5 16H12a2.5 2.5 0 0 0 2.5-2.5'); s('M3 9.5v3');
    }, categories: ['music'] },
    metronome: { tags: ['metrónomo', 'ritmo', 'tempo'], draw: ({ s }) => { s('M9 3h6l4.5 18h-15z'); s('M5.5 16.5h13'); s('M12 16.5 16.5 7'); }, categories: ['music'] },

    // ---- foto y vídeo --------------------------------------------------------
    'camera-off': { tags: ['cámara desactivada', 'camera off'], draw: (c) => { c.s(CAMERA); c.circle(12, 13, 3.5); slash(c); } },
    aperture: { tags: ['apertura', 'diafragma', 'obturador'], draw: ({ circle, s }) => { circle(12, 12, 9.5); for (const d of apertureLines()) s(d); } },
    'camera-retro': { tags: ['cámara antigua', 'retro', 'analógica'], draw: ({ rect, circle, s, dot }) => {
      rect(2.5, 6.5, 19, 13.5, 2); s('M5.5 6.5V4.5h3.5v2'); circle(12, 13.5, 4); s('M2.5 10.5h5'); s('M16.5 10.5h5'); dot(18, 4.5, 1);
    } },
    'instant-camera': { tags: ['cámara instantánea', 'instantánea', 'instant camera'], draw: ({ rect, circle, s, dot }) => {
      rect(3, 3, 18, 18, 3); circle(12, 10.5, 3.5); s('M7.5 17.5h9'); dot(17, 6.5, 1);
    } },
    'photo-print': { tags: ['foto impresa', 'instantánea', 'polaroid'], draw: ({ rect }) => { rect(4, 2.5, 16, 19, 1.5); rect(7.5, 6, 9, 9, 0.5); } },
    camcorder: { tags: ['videocámara', 'grabar vídeo', 'camcorder'], draw: ({ rect, s, circle }) => {
      rect(2, 8.5, 14, 10, 2); s('M16 11.5l5.5-3v10l-5.5-3'); s('M5 8.5V5.5h5v3'); circle(7, 13.5, 2);
    } },
    'video-off': { tags: ['vídeo desactivado', 'cámara apagada', 'video off'], draw: (c) => { c.rect(2.5, 6, 13, 12, 2); c.s('M15.5 10.5 21.5 7v10l-6-3.5'); slash(c); } },
    webcam: { tags: ['cámara web', 'webcam', 'videollamada'], draw: ({ circle, s }) => { circle(12, 10, 7); circle(12, 10, 2.5); s('M12 17v4.5'); s('M8 21.5h8'); }, categories: ['devices'] },
    cctv: { tags: ['cámara de seguridad', 'vigilancia', 'cctv'], draw: ({ s }) => {
      s('M3 7.5 16.5 4l1.5 5.5L4.5 13z'); s('M18 6l3-.8'); s('M11.3 11.3 12 15.5h7'); s('M21 12.5v6');
    }, categories: ['media', 'devices'] },
    clapperboard: { tags: ['claqueta', 'cine', 'rodaje'], draw: ({ rect, s }) => {
      const st = clapStick(); rect(3, 11, 18, 10, 2); s(st.d); for (const d of st.stripes) s(d);
    } },
    'film-reel': { tags: ['bobina', 'carrete de película', 'cine'], draw: ({ circle, s, dot }) => {
      circle(11, 11, 8.5); for (const [x, y] of [[11, 6.8], [15.2, 11], [11, 15.2], [6.8, 11]]) circle(x, y, 1.5); dot(11, 11, 0.9); s('M11 19.5h10');
    } },
    'cine-camera': { tags: ['cámara de cine', 'filmar', 'movie camera'], draw: ({ circle, rect, s }) => {
      circle(6.5, 6.5, 3); circle(13.5, 6, 3.5); rect(2.5, 11, 13, 9, 2); s('M15.5 13.5l6-2.5v9l-6-2.5');
    } },
    projector: { tags: ['proyector', 'presentación', 'projector'], draw: ({ rect, circle, s }) => {
      rect(2, 7, 20, 10, 2.5); circle(15.5, 12, 2.8); s('M5.5 10.5h4'); s('M5.5 13.5h2'); s('M5 17v2.5'); s('M19 17v2.5');
    }, categories: ['media', 'devices'] },
    'camera-focus': { tags: ['enfocar', 'enfoque', 'focus'], draw: ({ s, circle }) => {
      s('M3 8V5a2 2 0 0 1 2-2h3'); s('M16 3h3a2 2 0 0 1 2 2v3'); s('M21 16v3a2 2 0 0 1-2 2h-3'); s('M8 21H5a2 2 0 0 1-2-2v-3'); circle(12, 12, 3.5);
    } },
    exposure: { tags: ['exposición', 'brillo', 'exposure'], draw: ({ rect, s }) => {
      rect(3, 3, 18, 18, 2); s('M4.5 19.5 19.5 4.5'); s('M8 6v4'); s('M6 8h4'); s('M14 16h4');
    } },
    tripod: { tags: ['trípode', 'fotografía', 'tripod'], draw: ({ rect, s }) => {
      rect(7.5, 2.5, 9, 5, 1.5); s('M12 7.5v4'); s('M12 11.5 5.5 21.5'); s('M12 11.5l6.5 10'); s('M12 11.5v10');
    } },
    'photo-filters': { tags: ['filtros', 'efectos de foto', 'filters'], draw: ({ circle }) => { circle(12, 8.5, 5); circle(8.5, 14.5, 5); circle(15.5, 14.5, 5); } },
    'tv-retro': { tags: ['televisión antigua', 'tele', 'retro tv'], draw: ({ rect, s, dot }) => {
      rect(2.5, 6.5, 19, 14, 2.5); rect(5.5, 9.5, 9, 8, 1.5); dot(18.5, 11); dot(18.5, 15); s('M9 2.5l3 4 4.5-4');
    }, categories: ['media', 'devices'] },
    remote: { tags: ['mando a distancia', 'control remoto', 'remote'], draw: ({ rect, circle, dot }) => {
      rect(7, 2, 10, 20, 3); circle(12, 7, 2); for (const [x, y] of [[10, 12], [14, 12], [10, 15.5], [14, 15.5]]) dot(x, y, 1);
    }, categories: ['devices', 'media'] },

    // ---- dispositivos --------------------------------------------------------
    'monitor-play': { tags: ['ver vídeo', 'pantalla', 'streaming'], draw: (c) => { monitor(c); c.s('M10.5 7.5v5l4-2.5z'); }, categories: ['devices', 'media'] },
    'monitor-off': { tags: ['pantalla apagada', 'monitor off'], draw: (c) => { monitor(c); slash(c); }, categories: ['devices'] },
    'monitor-smartphone': { tags: ['dispositivos', 'responsive', 'multiplataforma'], draw: ({ rect, s, cutBox }) => {
      s('M6 19h5'); s('M8.5 15v4'); rect(2, 4, 15, 11, 2); cutBox(12.5, 7.5, 11, 15, 2); rect(14, 9, 7, 12, 1.5);
    }, categories: ['devices'] },
    'computer-tower': { tags: ['torre', 'ordenador', 'pc'], draw: ({ rect, s, dot }) => { rect(6, 2, 12, 20, 2); s('M9.5 6h5'); s('M9.5 9.5h5'); dot(12, 17); }, categories: ['devices'] },
    smartwatch: { tags: ['reloj inteligente', 'smartwatch', 'wearable'], draw: ({ rect, s }) => {
      rect(6, 6, 12, 12, 3); s('M8.5 6 9 2.5h6l.5 3.5'); s('M8.5 18l.5 3.5h6l.5-3.5'); s('M12 9.5V12h2');
    }, categories: ['devices'] },
    scanner: { tags: ['escáner', 'escanear', 'scanner'], draw: ({ rect, s, dot }) => { rect(2.5, 12, 19, 8, 2); s('M6 16h8'); dot(17.5, 16); s('M4 8.5 19.5 3.5'); }, categories: ['devices'] },
    router: { tags: ['router', 'módem', 'wifi'], draw: ({ rect, s, dot }) => {
      rect(2.5, 13, 19, 7, 2); dot(6.5, 16.5); dot(10, 16.5); s('M14 16.5h3.5'); s('M6 13 4.5 6'); s('M18 13l1.5-7');
    }, categories: ['devices', 'connectivity'] },
    'server-rack': { tags: ['rack', 'centro de datos', 'servidores'], draw: ({ rect, s, dot }) => {
      rect(4, 2.5, 16, 19, 2); s('M4 8.8h16'); s('M4 15.2h16');
      for (const y of [5.7, 12, 18.3]) { dot(7.5, y, 1); s(`M11.5 ${y}h5`); }
    }, categories: ['devices'] },
    'memory-stick': { tags: ['memoria ram', 'ram', 'memoria'], draw: ({ rect, s }) => {
      rect(2, 5.5, 20, 10, 1.5); for (const x of [6.5, 10.5, 14.5]) s(`M${x} 9v3`); s('M17.5 9v3');
      for (const x of [5, 8, 11, 16, 19]) s(`M${x} 15.5v3`);
    }, categories: ['devices'] },
    'sd-card': { tags: ['tarjeta sd', 'memoria', 'sd card'], draw: ({ s }) => {
      s('M9.5 2.5H17a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7z'); s('M10 6v3'); s('M13 6v3'); s('M16 6v3');
    }, categories: ['devices'] },
    usb: { tags: ['usb', 'conexión', 'puerto'], draw: ({ s, solid, disc, box }) => {
      s('M12 5v13'); solid('M12 2l2 3h-4z'); s('M12 14 7.5 11.5V9.5'); disc(7.5, 8.2, 1.6); s('M12 16.5l4.5-2.5v-2.5'); box(15, 9, 3, 3, 0.5); disc(12, 19.5, 2.2);
    }, categories: ['devices', 'connectivity'] },
    'usb-drive': { tags: ['pendrive', 'memoria usb', 'usb stick'], draw: ({ rect, s }) => { rect(8.5, 2.5, 7, 6.5, 0.5); s('M10.8 5.5h.4'); s('M12.8 5.5h.4'); rect(6.5, 9, 11, 12.5, 2); }, categories: ['devices'] },
    cable: { tags: ['cable', 'conector', 'cargador'], draw: ({ rect, s }) => {
      rect(9.5, 2.5, 5, 4.5, 0.5); rect(7.5, 7, 9, 7.5, 2); s('M12 14.5V18a3 3 0 0 1-3 3H4.5');
    }, categories: ['devices', 'connectivity'] },
    outlet: { tags: ['enchufe de pared', 'toma de corriente', 'outlet'], draw: ({ rect, s, dot }) => { rect(3, 3, 18, 18, 4); s('M9 8.5v3.5'); s('M15 8.5v3.5'); dot(12, 16); }, categories: ['devices'] },
    ethernet: { tags: ['ethernet', 'red cableada', 'lan'], draw: ({ s }) => {
      s('M4 4h16v11.5h-3.5V19h-9v-3.5H4z'); s('M9 7.5v3'); s('M12 7.5v3'); s('M15 7.5v3');
    }, categories: ['devices', 'connectivity'] },
    'battery-low': { tags: ['batería baja', 'low battery'], draw: (c) => { battery(c); c.box(4.5, 9.5, 3, 5, 0.5); }, categories: ['devices'] },
    'battery-alert': { tags: ['batería crítica', 'aviso de batería', 'battery warning'], draw: (c) => { battery(c); c.s('M10.5 9.5v2.2'); c.dot(10.5, 14.5, 1); }, categories: ['devices'] },
    'power-bank': { tags: ['batería externa', 'cargador portátil', 'power bank'], draw: ({ rect, s }) => { rect(6, 2.5, 12, 19, 2.5); s('M12.8 7.5 10 12.5h4l-2.8 5'); }, categories: ['devices'] },
    joystick: { tags: ['joystick', 'palanca', 'arcade'], draw: ({ rect, s, circle, dot }) => { rect(3.5, 15, 17, 6, 2); s('M12 15V9.5'); circle(12, 6, 3.5); dot(17, 18, 1); }, categories: ['devices'] },
    'vr-headset': { tags: ['gafas de realidad virtual', 'vr', 'metaverso'], draw: ({ s }) => {
      s('M3 8.5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-3.5l-2-2.5h-3l-2 2.5H5a2 2 0 0 1-2-2z');
    }, categories: ['devices'] },
    drone: { tags: ['dron', 'cuadricóptero', 'drone'], draw: ({ rect, s, circle }) => {
      rect(9, 9, 6, 6, 1.5); s('M9 9 7 7'); s('M15 9l2-2'); s('M9 15l-2 2'); s('M15 15l2 2');
      for (const [x, y] of [[5.5, 5.5], [18.5, 5.5], [5.5, 18.5], [18.5, 18.5]]) circle(x, y, 2.5);
    }, categories: ['devices'] },
    'headphones-off': { tags: ['auriculares desactivados', 'sin audio', 'headphones off'], draw: (c) => {
      c.s('M3 18v-6a9 9 0 0 1 18 0v6');
      c.s('M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z');
      c.s('M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z'); slash(c);
    }, categories: ['music', 'media'] },
    vibrate: { tags: ['vibrar', 'vibración', 'vibrate'], draw: ({ rect, s }) => { rect(7.5, 4, 9, 16, 2); s('M3.5 9v6'); s('M20.5 9v6'); s('M11 16.5h2'); }, categories: ['devices'] },
    'walkie-talkie': { tags: ['walkie talkie', 'radio portátil', 'transmisor'], draw: ({ rect, s }) => {
      rect(7, 7, 10, 14.5, 2.5); s('M9.5 7V2.5'); s('M10 11h4'); s('M10 14h4'); s('M10 17h4');
    }, categories: ['devices', 'connectivity'] },

    // ---- conectividad ----------------------------------------------------------
    broadcast: { tags: ['emisión', 'en directo', 'live'], draw: ({ s, disc }) => {
      disc(12, 12, 2); s('M8.5 8.5a5 5 0 0 0 0 7'); s('M15.5 8.5a5 5 0 0 1 0 7'); s('M5.5 5.5a9.2 9.2 0 0 0 0 13'); s('M18.5 5.5a9.2 9.2 0 0 1 0 13');
    }, categories: ['connectivity'] },
    'cell-tower': { tags: ['antena de telefonía', 'torre', 'cobertura'], draw: ({ s, disc }) => {
      s('M9.6 17h4.8'); disc(12, 7.5, 1.8); s('M8.2 3.5a5.5 5.5 0 0 0 0 8'); s('M15.8 3.5a5.5 5.5 0 0 1 0 8'); s('M12 10.5 8 21.5'); s('M12 10.5l4 11');
    }, categories: ['connectivity'] },
    nfc: { tags: ['nfc', 'sin contacto', 'contactless'], draw: ({ s }) => {
      s('M5 10a3 3 0 0 1 0 4'); s('M9 7.5a7 7 0 0 1 0 9'); s('M13 5a11 11 0 0 1 0 14'); s('M17 2.5a15 15 0 0 1 0 19');
    }, categories: ['connectivity'] },
    'bluetooth-off': { tags: ['bluetooth desactivado', 'bluetooth off'], draw: (c) => { c.s(BT); slash(c); }, categories: ['connectivity'] },
    'bluetooth-connected': { tags: ['bluetooth conectado', 'emparejado'], draw: ({ s, dot }) => { s(BT); dot(3, 12); dot(21, 12); }, categories: ['connectivity'] },
    'bluetooth-searching': { tags: ['buscando bluetooth', 'emparejar'], draw: ({ s }) => {
      s('M4.5 7l11 10-5.5 5V2l5.5 5-11 10'); s('M18 9.5a3.5 3.5 0 0 1 0 5'); s('M20.5 7a7 7 0 0 1 0 10');
    }, categories: ['connectivity'] },
    'signal-low': { tags: ['señal débil', 'poca cobertura'], draw: ({ s, dot }) => { s('M4 20v-2'); s('M9 20v-6'); dot(14, 20, 1); dot(19, 20, 1); }, categories: ['connectivity'] },
    'signal-off': { tags: ['sin señal', 'sin cobertura', 'no signal'], draw: (c) => { c.s('M4 20v-2'); c.s('M9 20v-6'); c.s('M14 20V9'); c.s('M19 20V4'); slash(c); }, categories: ['connectivity'] },
    'wifi-low': { tags: ['wifi débil', 'señal baja'], draw: ({ s, dot }) => { s('M8.5 16a5 5 0 0 1 7 0'); dot(12, 19.5); }, categories: ['connectivity'] },
    'wifi-medium': { tags: ['wifi medio', 'señal media'], draw: ({ s, dot }) => { s('M5 12.5a10 10 0 0 1 14 0'); s('M8.5 16a5 5 0 0 1 7 0'); dot(12, 19.5); }, categories: ['connectivity'] },
    'satellite-dish': { tags: ['antena parabólica', 'parabólica', 'satélite'], draw: ({ s, disc }) => {
      s('M4.5 8.5 15.5 19.5A7.8 7.8 0 0 1 4.5 8.5z'); s('M10 14l4-4'); disc(14.8, 9.2, 1.5); s('M15.5 4a4.5 4.5 0 0 1 4.5 4.5');
    }, categories: ['connectivity'] },
    hotspot: { tags: ['punto de acceso', 'compartir conexión', 'hotspot'], draw: ({ rect, s }) => {
      rect(8, 10, 8, 12, 2); s('M9 6.5a4.5 4.5 0 0 1 6 0'); s('M6.5 3.5a8 8 0 0 1 11 0');
    }, categories: ['connectivity'] },
    'screen-share': { tags: ['compartir pantalla', 'screen share'], draw: (c) => { monitor(c); c.s('M12 13V7.5'); c.s('M9.5 10 12 7.5l2.5 2.5'); }, categories: ['connectivity', 'devices'] },
    'screen-mirror': { tags: ['duplicar pantalla', 'transmitir', 'mirroring'], draw: ({ s, solid }) => {
      s('M7 17H4.5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h15a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H17'); solid('M12 15l4.5 6h-9z');
    }, categories: ['connectivity'] },
    'sim-card': { tags: ['tarjeta sim', 'sim', 'operadora'], draw: ({ s, rect }) => {
      s('M7 2.5h7.5l4 4v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2z'); rect(8.5, 11, 7, 7, 1); s('M8.5 14.5h7');
    }, categories: ['connectivity', 'devices'] },
  },
};

const PLAY = 'M7 4.7v14.6a1 1 0 0 0 1.5.86l12.2-7.3a1 1 0 0 0 0-1.72L8.5 3.84A1 1 0 0 0 7 4.7z';
const SPEAKER = 'M11 5 6.5 9H3.5a.5.5 0 0 0-.5.5v5a.5.5 0 0 0 .5.5h3l4.5 4z';
const CAMERA = 'M3 8a2 2 0 0 1 2-2h2.5L9 3.5h6L16.5 6H19a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z';
const MIC = 'M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0z';

export default {
  category: 'media',
  icons: {
    play: { tags: ['reproducir', 'iniciar', 'video'], draw: ({ s }) => s(PLAY) },
    'play-fill': { tags: ['reproducir'], draw: ({ solid }) => solid(PLAY) },
    'play-circle': { tags: ['reproducir', 'video'], draw: ({ circle, s }) => { circle(12, 12, 9); s('M10 8.5v7l5.5-3.5z'); } },
    pause: { tags: ['pausa', 'detener'], draw: ({ rect }) => { rect(6, 4, 4, 16, 1); rect(14, 4, 4, 16, 1); } },
    'pause-fill': { tags: ['pausa'], draw: ({ box }) => { box(5, 3, 6, 18, 1.5); box(13, 3, 6, 18, 1.5); } },
    stop: { tags: ['parar', 'detener'], draw: ({ rect }) => rect(5, 5, 14, 14, 2) },
    'stop-fill': { tags: ['parar'], draw: ({ box }) => box(4, 4, 16, 16, 2.5) },
    'skip-forward': { tags: ['siguiente', 'saltar', 'next'], draw: ({ s }) => { s('M5 5v14l10-7z'); s('M19 5v14'); } },
    'skip-back': { tags: ['anterior', 'previous'], draw: ({ s }) => { s('M19 5v14L9 12z'); s('M5 5v14'); } },
    'fast-forward': { tags: ['adelantar', 'avanzar'], draw: ({ s }) => { s('M2.5 6v12l8-6z'); s('M12.5 6v12l8-6z'); } },
    rewind: { tags: ['retroceder'], draw: ({ s }) => { s('M21.5 6v12l-8-6z'); s('M11.5 6v12l-8-6z'); } },
    volume: { tags: ['sonido', 'audio', 'altavoz'], draw: ({ s }) => s(SPEAKER) },
    'volume-1': { tags: ['sonido', 'bajo'], draw: ({ s }) => { s(SPEAKER); s('M15 9a4 4 0 0 1 0 6'); } },
    'volume-2': { tags: ['sonido', 'alto'], draw: ({ s }) => { s(SPEAKER); s('M15 9a4 4 0 0 1 0 6'); s('M18 6a8 8 0 0 1 0 12'); } },
    'volume-x': { tags: ['silencio', 'mute'], draw: ({ s }) => { s(SPEAKER); s('M16 9.5l5 5'); s('M21 9.5l-5 5'); } },
    mic: { tags: ['micrófono', 'grabar', 'voz'], draw: ({ s }) => { s(MIC); s('M5.5 11a6.5 6.5 0 0 0 13 0'); s('M12 17.5V21'); } },
    'mic-off': { tags: ['silenciar micrófono', 'mute'], draw: ({ s, cutS }) => {
      s(MIC); s('M5.5 11a6.5 6.5 0 0 0 13 0'); s('M12 17.5V21'); cutS('M3 3l18 18', 5); s('M3 3l18 18');
    } },
    camera: { tags: ['cámara', 'foto', 'photo'], draw: ({ s, circle }) => { s(CAMERA); circle(12, 13, 3.5); } },
    'camera-fill': { tags: ['cámara', 'foto'], draw: ({ solid, cutRing }) => { solid(CAMERA); cutRing(12, 13, 3.5); } },
    video: { tags: ['vídeo', 'grabar', 'película'], draw: ({ rect, s }) => { rect(2.5, 6, 13, 12, 2); s('M15.5 10.5 21.5 7v10l-6-3.5'); } },
    image: { tags: ['imagen', 'foto', 'picture'], draw: ({ rect, s, circle }) => { rect(3, 3, 18, 18, 2); circle(8.5, 8.5, 1.5); s('M21 15.5l-5-5L5 21'); } },
    images: { tags: ['galería', 'fotos'], draw: ({ rect, s, circle }) => {
      rect(7, 3, 14, 14, 2); circle(11.5, 7.5, 1); s('M21 13l-4-4-8.5 8'); s('M3 7v11a3 3 0 0 0 3 3h11');
    } },
    music: { tags: ['música', 'nota', 'canción'], draw: ({ s, circle }) => { circle(6, 18, 3); circle(18, 16, 3); s('M9 18V5l12-2v13'); s('M9 9l12-2'); } },
    headphones: { tags: ['auriculares', 'audio'], draw: ({ s }) => {
      s('M3 18v-6a9 9 0 0 1 18 0v6');
      s('M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z');
      s('M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z');
    } },
    film: { tags: ['película', 'cine', 'movie'], draw: ({ rect, s }) => {
      rect(3, 3, 18, 18, 2); s('M7.5 3v18'); s('M16.5 3v18'); s('M3 12h18'); s('M3 7.5h4.5'); s('M3 16.5h4.5'); s('M16.5 7.5H21'); s('M16.5 16.5H21');
    } },
    radio: { tags: ['radio', 'emisora'], draw: ({ rect, s, circle }) => { rect(3, 8, 18, 13, 2); s('M7 8 17 3'); circle(15.5, 14.5, 2.5); s('M6.5 12.5h3'); s('M6.5 16.5h3'); } },
    cast: { tags: ['transmitir', 'chromecast', 'pantalla'], draw: ({ s, dot }) => {
      s('M3 7V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6');
      s('M3 11.5a8.5 8.5 0 0 1 8.5 8.5'); s('M3 15.5a4.5 4.5 0 0 1 4.5 4.5'); dot(3.5, 20, 1.25);
    } },
    'image-fill': { tags: ['imagen', 'foto'], draw: ({ box, cutDisc, cut }) => { box(2, 2, 20, 20, 3.5); cutDisc(8.5, 8.5, 2); cut('M22 16l-6-6L4 22h18z'); } },
    'video-fill': { tags: ['vídeo', 'grabar'], draw: ({ box, solid }) => { box(1.5, 5, 15, 14, 3); solid('M16.5 10 22 6.5v11L16.5 14z'); } },
    'mic-fill': { tags: ['micrófono', 'grabar'], draw: ({ box, s }) => { box(8, 2, 8, 13, 4); s('M5.5 11a6.5 6.5 0 0 0 13 0'); s('M12 17.5V21'); } },
  },
};

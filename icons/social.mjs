// Redes sociales y plataformas (versiones monocromas simplificadas, estilo "brands").
export default {
  category: 'social',
  categories: ['logos'],
  fixedWeight: true,
  icons: {
    facebook: { tags: ['facebook', 'meta', 'red social'], draw: ({ disc, cut }) => {
      disc(12, 12, 10);
      cut('M13.4 22.5V14h2.7l.4-3.1h-3.1V8.9c0-.9.3-1.5 1.6-1.5h1.6V4.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.3H7.6V14h2.6v8.5z');
    } },
    instagram: { tags: ['instagram', 'fotos', 'red social'], draw: ({ rect, circle, dot }) => { rect(3, 3, 18, 18, 5); circle(12, 12, 4); dot(17.25, 6.75, 1.25); } },
    'x-twitter': { tags: ['x', 'twitter', 'red social'], draw: ({ s }) => {
      s('M4 3.5h4.5L20 20.5h-4.5z', 1.6); s('M20 3.5l-6.6 7.3', 1.8); s('M4 20.5l6.6-7.3', 1.8);
    } },
    youtube: { tags: ['youtube', 'vídeo', 'red social'], draw: ({ box, cut }) => { box(1.5, 4.5, 21, 15, 4.5); cut('M10 8.8v6.4l5.6-3.2z'); } },
    whatsapp: { tags: ['whatsapp', 'chat', 'mensajería'], draw: ({ s, fill }) => {
      s('M12 21.5a9.5 9.5 0 1 0-8.1-4.6L2.5 21.5l4.7-1.3a9.5 9.5 0 0 0 4.8 1.3z');
      fill('M9 7.2c.3-.3.8-.3 1 0l1 2.2c.1.3 0 .6-.2.9l-.6.7a7.3 7.3 0 0 0 3.8 3.8l.7-.6c.3-.2.6-.3.9-.2l2.2 1c.3.2.3.7 0 1-.7.8-1.7 1.3-2.8 1-3.3-.9-5.8-3.4-6.7-6.7-.3-1.1.2-2.1 1-2.8z');
    } },
    telegram: { tags: ['telegram', 'mensajería', 'chat'], draw: ({ disc, cut }) => {
      disc(12, 12, 10);
      cut('M5.4 11.7 16.9 7.2c.6-.2 1.1.2.9.9l-2 9.3c-.1.6-.8.9-1.3.5l-3-2.3-1.5 1.5c-.2.2-.6.1-.6-.2l.2-2.6 5-4.5-6.3 3.9-2.8-.9c-.6-.2-.6-.8.1-1.1z');
    } },
    linkedin: { tags: ['linkedin', 'trabajo', 'red social'], draw: ({ box, cutBox, cutDisc, cut }) => {
      box(2, 2, 20, 20, 3.5); cutBox(5.5, 9.5, 3, 9); cutDisc(7, 6.4, 1.75);
      cut('M10.8 9.5h2.9v1.3c.5-.9 1.6-1.6 3-1.6 2.4 0 3.3 1.5 3.3 3.9v5.4h-3v-4.8c0-1.1-.3-1.9-1.4-1.9s-1.8.8-1.8 1.9v4.8h-3z');
    } },
    tiktok: { tags: ['tiktok', 'vídeo', 'red social'], draw: ({ fill }) => {
      fill('M16.6 2.5c.4 2.6 2 4.2 4.4 4.5v3.3c-1.6 0-3.1-.5-4.4-1.4v6.6a6.1 6.1 0 1 1-6.1-6.1h.5v3.4a2.8 2.8 0 1 0 2.3 2.7V2.5z');
    } },
    github: { tags: ['github', 'git', 'código'], draw: ({ disc, cut }) => {
      disc(12, 12, 10);
      cut('M9.2 21.5v-3.2c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v3.4z');
    } },
    discord: { tags: ['discord', 'chat', 'juegos'], draw: ({ fill, cutDisc }) => {
      fill('M19.3 5.3A16.5 16.5 0 0 0 15 4l-.6 1.1a15.3 15.3 0 0 0-4.8 0L9 4a16.5 16.5 0 0 0-4.3 1.3C2 9.4 1.3 13.4 1.6 17.3A16.7 16.7 0 0 0 6.8 20l1.1-1.8c-.6-.2-1.2-.5-1.7-.8l.4-.3a12 12 0 0 0 10.8 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.8a16.7 16.7 0 0 0 5.2-2.7c.4-4.5-.7-8.5-3.1-12z');
      cutDisc(8.6, 12.8, 1.8); cutDisc(15.4, 12.8, 1.8);
    } },
    twitch: { tags: ['twitch', 'streaming', 'directo'], draw: ({ s }) => { s('M4 3h16v11l-4.5 4.5H12l-3 3v-3H4z'); s('M11 7.5v4'); s('M15.5 7.5v4'); } },
    spotify: { tags: ['spotify', 'música', 'streaming'], draw: ({ disc, cutS }) => {
      disc(12, 12, 10); cutS('M6.8 9.3c3.7-1.1 7.8-.8 11 1.1', 1.9); cutS('M7.4 12.8c3-.8 6.2-.5 8.8 1', 1.6); cutS('M8 16c2.4-.6 4.7-.4 6.8.8', 1.3);
    } },
    reddit: { tags: ['reddit', 'foro', 'comunidad'], draw: ({ disc, cutDisc, cutS, s, dot }) => {
      disc(12, 14, 7.5); disc(4.8, 11.2, 2); disc(19.2, 11.2, 2);
      cutDisc(9.2, 13.5, 1.3); cutDisc(14.8, 13.5, 1.3); cutS('M9.2 17a4.5 4.5 0 0 0 5.6 0', 1.3);
      s('M12 6.5l1.2-4 4.3 1', 1.5); dot(18.5, 3.8, 1.6);
    } },
    pinterest: { tags: ['pinterest', 'ideas', 'red social'], draw: ({ disc, cut }) => {
      disc(12, 12, 10);
      cut('M10.5 21.5l1.5-6.2c.5.9 1.6 1.4 2.7 1.4 3.4 0 5.4-3 5.4-6.6C20.1 7 17.2 4.5 13.3 4.5 8.6 4.5 6 7.8 6 11c0 1.4.6 3.2 1.8 3.7.2.1.3 0 .4-.2l.3-1.3c0-.2 0-.3-.1-.4-.4-.5-.7-1.3-.7-2.1 0-2.6 2-5.2 5.4-5.2 2.9 0 5 2 5 4.8 0 3.2-1.6 5.4-3.7 5.4-1.2 0-2-1-1.8-2.2.3-1.4 1-2.9 1-4 0-.9-.5-1.7-1.6-1.7-1.2 0-2.2 1.3-2.2 3 0 1.1.4 1.8.4 1.8L8.8 20.5c-.1.4-.1.8-.1 1.2z');
    } },
    google: { tags: ['google', 'buscador'], draw: ({ s }) => { s('M20.2 10.3A8.5 8.5 0 1 1 17.8 6', 3); s('M12.5 11.5H20.5', 3); } },
    'apple-logo': { tags: ['apple', 'ios', 'mac'], draw: ({ fill }) => {
      fill('M16.4 12.7c0-2.5 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.5-1-2.5-3.9z');
      fill('M14.1 5.5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4z');
    } },
    android: { tags: ['android', 'google', 'robot'], draw: ({ fill, s, cutDisc }) => {
      fill('M3 18a9 9 0 0 1 18 0z'); s('M7 10.5 5 7', 1.5); s('M17 10.5 19 7', 1.5); cutDisc(8.5, 14.5, 1.2); cutDisc(15.5, 14.5, 1.2);
    } },
    windows: { tags: ['windows', 'microsoft', 'pc'], draw: ({ box }) => { box(3, 3, 8.5, 8.5, 0.5); box(12.5, 3, 8.5, 8.5, 0.5); box(3, 12.5, 8.5, 8.5, 0.5); box(12.5, 12.5, 8.5, 8.5, 0.5); } },
    chrome: { tags: ['chrome', 'navegador', 'google'], draw: ({ circle, s }) => { circle(12, 12, 9.5); circle(12, 12, 3.5); s('M12 8.5h9'); s('M9 13.7 4.6 6'); s('M15 13.7l-4.4 7.7'); } },
    figma: { tags: ['figma', 'diseño'], draw: ({ s, circle }) => {
      s('M8.5 2.5H12v7H8.5a3.5 3.5 0 0 1 0-7z'); s('M12 2.5h3.5a3.5 3.5 0 0 1 0 7H12z'); s('M8.5 9.5H12v7H8.5a3.5 3.5 0 0 1 0-7z');
      circle(15.5, 13, 3.5); s('M8.5 16.5H12V20a3.5 3.5 0 1 1-3.5-3.5z');
    } },
    dribbble: { tags: ['dribbble', 'diseño', 'portafolio'], draw: ({ circle, s }) => {
      circle(12, 12, 9.5); s('M7.5 3.7c3.5 4.2 6 9.5 7.2 16.9'); s('M2.6 10.4c5.2.4 10.2-.6 14.7-4.4'); s('M21.3 13.3c-4.3-1.2-9-.4-13.5 4.4');
    } },
    git: { tags: ['git', 'control de versiones'], draw: ({ solid, cutS, cutDisc }) => {
      solid('M12 2.5 21.5 12 12 21.5 2.5 12z', 3); cutS('M8.5 6l3.5 3.5v6', 1.5); cutS('M12 9.5l3.5 3.5', 1.5); cutDisc(12, 15.7, 1.6); cutDisc(15.6, 13.1, 1.6); cutDisc(12, 9.5, 1.6);
    } },
    'badge-check': { categories: ['social'], fixed: false, tags: ['verificado', 'cuenta oficial'], draw: ({ s }) => {
      s('M12 2.5l2.4 1.8 3-.2.9 2.8 2.5 1.7-.9 2.9.9 2.9-2.5 1.7-.9 2.8-3-.2L12 21.5l-2.4-1.8-3 .2-.9-2.8-2.5-1.7.9-2.9-.9-2.9 2.5-1.7.9-2.8 3 .2z');
      s('M8.5 12l2.5 2.5 4.5-5');
    } },
    repost: { categories: ['social'], fixed: false, tags: ['compartir', 'retweet', 'repost'], draw: ({ s }) => {
      s('M7 3.5 4 6.5l3 3'); s('M4 6.5h11a3 3 0 0 1 3 3V12'); s('M17 20.5l3-3-3-3'); s('M20 17.5H9a3 3 0 0 1-3-3V12');
    } },
  },
};

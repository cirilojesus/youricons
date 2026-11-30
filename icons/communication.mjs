const BUBBLE = 'M21 11.5a8.5 8.5 0 0 1-12.6 7.45L3 20.5l1.6-5A8.5 8.5 0 1 1 21 11.5z';
const SQUARE_BUBBLE = 'M21 15a2 2 0 0 1-2 2H7.5L3 21V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z';
const PHONE = 'M21 16.4v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.6 5.2 2 2 0 0 1 4.6 3h3a2 2 0 0 1 2 1.7c.13 1 .37 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.6 10.8a16 16 0 0 0 4.6 4.6l1.2-1.2a2 2 0 0 1 2.1-.45c.9.33 1.8.57 2.8.7a2 2 0 0 1 1.7 2z';

export default {
  category: 'communication',
  icons: {
    mail: { tags: ['correo', 'email', 'sobre'], draw: ({ rect, s }) => { rect(2.5, 5, 19, 14, 2); s('M3 7l9 6 9-6'); } },
    'mail-fill': { tags: ['correo', 'email'], draw: ({ box, cutS }) => { box(1.5, 4, 21, 16, 3); cutS('M4.5 8l7.5 5 7.5-5', 1.75); } },
    'mail-open': { tags: ['correo leído'], draw: ({ s }) => { s('M3 9.5 12 3.5l9 6V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'); s('M3 9.5l9 6 9-6'); } },
    inbox: { tags: ['bandeja', 'entrada'], draw: ({ s }) => { s('M21.5 12.5H16l-2 3h-4l-2-3H2.5'); s('M5.4 5.1 2.5 12.5V18a2 2 0 0 0 2 2h15a2 2 0 0 0 2-2v-5.5l-2.9-7.4A2 2 0 0 0 16.7 4H7.3a2 2 0 0 0-1.9 1.1z'); } },
    send: { tags: ['enviar', 'avión de papel'], draw: ({ s }) => { s('M21.5 2.5 14.5 21.5l-4-8.5-8-4z'); s('M21.5 2.5l-11 10.5'); } },
    message: { tags: ['mensaje', 'chat', 'comentario'], draw: ({ s }) => s(BUBBLE) },
    'message-fill': { tags: ['mensaje', 'chat'], draw: ({ solid }) => solid(BUBBLE) },
    'message-square': { tags: ['mensaje', 'chat', 'comentario'], draw: ({ s }) => s(SQUARE_BUBBLE) },
    'message-dots': { tags: ['escribiendo', 'chat', 'typing'], draw: ({ s, dot }) => { s(SQUARE_BUBBLE); dot(8, 10); dot(12, 10); dot(16, 10); } },
    messages: { tags: ['conversación', 'chats'], draw: ({ s }) => {
      s('M14 9.5a1.5 1.5 0 0 1-1.5 1.5H6l-3.5 3V4a1.5 1.5 0 0 1 1.5-1.5h8.5A1.5 1.5 0 0 1 14 4z');
      s('M17.5 8h2a1.5 1.5 0 0 1 1.5 1.5v11l-3.5-3H11a1.5 1.5 0 0 1-1.5-1.5v-1.5');
    } },
    phone: { tags: ['teléfono', 'llamar', 'call'], draw: ({ s }) => s(PHONE) },
    'phone-fill': { tags: ['teléfono', 'llamar'], draw: ({ solid }) => solid(PHONE) },
    'phone-off': { tags: ['colgar', 'hang up'], draw: ({ s, cutS }) => { s(PHONE); cutS('M3 3l18 18', 5); s('M3 3l18 18'); } },
    'at-sign': { tags: ['arroba', 'mención', 'email'], draw: ({ circle, s }) => { circle(12, 12, 4); s('M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.9 7.9'); } },
    rss: { tags: ['feed', 'suscribir', 'blog'], draw: ({ s, dot }) => { s('M4 11a9 9 0 0 1 9 9'); s('M4 4a16 16 0 0 1 16 16'); dot(5, 19, 1.5); } },
    hash: { tags: ['hashtag', 'almohadilla', 'canal'], draw: ({ s }) => { s('M4 9h16'); s('M4 15h16'); s('M10 3 8 21'); s('M16 3l-2 18'); } },
    voicemail: { tags: ['buzón de voz'], draw: ({ circle, s }) => { circle(6, 12, 3.5); circle(18, 12, 3.5); s('M6 15.5h12'); } },
    megaphone: { tags: ['anuncio', 'altavoz', 'marketing'], draw: ({ s }) => {
      s('M3 10a1 1 0 0 1 1-1h3l11-5v16L7 15H4a1 1 0 0 1-1-1z'); s('M7 15l1.5 5.5'); s('M21 10v4');
    } },
    contact: { tags: ['contacto', 'tarjeta', 'agenda'], draw: ({ rect, circle, s }) => { rect(3, 4, 18, 16, 2); circle(9, 10.5, 2.25); s('M5.5 17a3.5 3.5 0 0 1 7 0'); s('M15 9.5h3'); s('M15 13.5h3'); } },
    'message-square-fill': { tags: ['mensaje', 'chat'], draw: ({ solid }) => solid('M21 15a2 2 0 0 1-2 2H7.5L3 21V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z') },
  },
};

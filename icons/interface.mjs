import { star, gear, poly } from '../scripts/lib/geometry.mjs';

const HOUSE = 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z';
const HEART = 'M12 20C7 17 3.5 13.5 3.5 9.2A4.5 4.5 0 0 1 12 6.5a4.5 4.5 0 0 1 8.5 2.7C20.5 13.5 17 17 12 20z';
const BELL = 'M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z';
const BOOKMARK = 'M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z';
const STAR = star(12, 12.6, 9.5, 4.2);
const SHIELD = 'M12 2.5 4.5 5.5v6c0 4.6 3.2 8.2 7.5 10 4.3-1.8 7.5-5.4 7.5-10v-6z';
const PIN = 'M12 21.5s-7-6-7-11.5a7 7 0 0 1 14 0c0 5.5-7 11.5-7 11.5z';
const TRIANGLE = 'M10.3 3.9 2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z';
const TAG = 'M3 4a1 1 0 0 1 1-1h7l10 10-8 8L3 11z';
const FLAG = 'M5 4h13l-3 4.5 3 4.5H5z';
const BOLT = 'M13 2 4 14h7l-1 8 9-12h-7z';

export default {
  category: 'interface',
  icons: {
    home: { tags: ['casa', 'inicio', 'house'], draw: ({ s }) => { s(HOUSE); s('M9.5 21v-6h5v6'); } },
    'home-fill': { tags: ['casa', 'inicio'], draw: ({ solid, cutBox }) => { solid(HOUSE); cutBox(10, 15, 4, 7, 0.5); } },
    search: { tags: ['buscar', 'lupa', 'find'], draw: ({ circle, s }) => { circle(10.5, 10.5, 6.5); s('M15.5 15.5 21 21'); } },
    'zoom-in': { tags: ['ampliar', 'lupa'], draw: ({ circle, s }) => { circle(10.5, 10.5, 6.5); s('M15.5 15.5 21 21'); s('M10.5 8v5'); s('M8 10.5h5'); } },
    'zoom-out': { tags: ['reducir', 'lupa'], draw: ({ circle, s }) => { circle(10.5, 10.5, 6.5); s('M15.5 15.5 21 21'); s('M8 10.5h5'); } },
    menu: { tags: ['hamburguesa', 'hamburger'], draw: ({ s }) => { s('M4 6h16'); s('M4 12h16'); s('M4 18h16'); } },
    x: { tags: ['cerrar', 'close', 'cancel'], draw: ({ s }) => { s('M6 6l12 12'); s('M18 6 6 18'); } },
    plus: { tags: ['añadir', 'add', 'new'], draw: ({ s }) => { s('M12 5v14'); s('M5 12h14'); } },
    minus: { tags: ['restar', 'remove'], draw: ({ s }) => s('M5 12h14') },
    check: { tags: ['ok', 'listo', 'done'], draw: ({ s }) => s('M5 12.5l4.5 4.5L19 7.5') },
    'check-double': { tags: ['leído', 'read'], draw: ({ s }) => { s('M2 12.5l4.5 4.5L16 7.5'); s('M12 15.5l1.5 1.5L22 8.5'); } },
    settings: { tags: ['ajustes', 'engranaje', 'gear', 'config'], draw: ({ s, circle }) => { s(gear(12, 12, 9.5, 7, 8, 0.42)); circle(12, 12, 3); } },
    'settings-fill': { tags: ['ajustes', 'engranaje'], draw: ({ solid, cutDisc }) => { solid(gear(12, 12, 9.5, 7, 8, 0.42)); cutDisc(12, 12, 3); } },
    sliders: { tags: ['filtros', 'ajustes', 'controls'], draw: ({ s, circle }) => {
      s('M3 6h9'); s('M18 6h3'); circle(15, 6, 2.5);
      s('M3 12h3'); s('M12 12h9'); circle(9, 12, 2.5);
      s('M3 18h11'); s('M20 18h1'); circle(17, 18, 2.5);
    } },
    user: { tags: ['usuario', 'persona', 'perfil', 'account'], draw: ({ circle, s }) => { circle(12, 8, 4); s('M4 21a8 8 0 0 1 16 0'); } },
    'user-fill': { tags: ['usuario', 'persona'], draw: ({ disc, solid }) => { disc(12, 7.5, 5); solid('M3.5 21a8.5 8.5 0 0 1 17 0z', 1); } },
    'user-plus': { tags: ['añadir usuario'], draw: ({ circle, s }) => { circle(10, 8, 4); s('M2 21a8 8 0 0 1 16 0'); s('M19 8v6'); s('M16 11h6'); } },
    users: { tags: ['grupo', 'equipo', 'team'], draw: ({ circle, s }) => {
      circle(9, 8, 3.5); s('M2.5 20a6.5 6.5 0 0 1 13 0');
      s('M15.5 4.7a3.5 3.5 0 0 1 0 6.6'); s('M18 13.8a6.5 6.5 0 0 1 3.5 6.2');
    } },
    heart: { tags: ['corazón', 'favorito', 'like', 'love'], draw: ({ s }) => s(HEART) },
    'heart-fill': { tags: ['corazón', 'favorito', 'like'], draw: ({ solid }) => solid(HEART) },
    star: { tags: ['estrella', 'favorito', 'rating'], draw: ({ s }) => s(STAR) },
    'star-fill': { tags: ['estrella', 'favorito'], draw: ({ solid }) => solid(STAR) },
    bell: { tags: ['campana', 'notificación', 'alert'], draw: ({ s }) => { s(BELL); s('M10 21h4'); } },
    'bell-fill': { tags: ['campana', 'notificación'], draw: ({ solid, s }) => { solid(BELL); s('M10 21h4'); } },
    'bell-off': { tags: ['silencio', 'mute'], draw: ({ s, cutS }) => { s(BELL); s('M10 21h4'); cutS('M3 3l18 18', 5); s('M3 3l18 18'); } },
    bookmark: { tags: ['marcador', 'guardar', 'save'], draw: ({ s }) => s(BOOKMARK) },
    'bookmark-fill': { tags: ['marcador', 'guardar'], draw: ({ solid }) => solid(BOOKMARK) },
    filter: { tags: ['filtro', 'embudo', 'funnel'], draw: ({ s }) => s('M3.5 4h17l-6.5 8v6.5l-4 2V12z') },
    grid: { tags: ['cuadrícula', 'apps', 'layout'], draw: ({ rect }) => { rect(4, 4, 6, 6, 1); rect(14, 4, 6, 6, 1); rect(4, 14, 6, 6, 1); rect(14, 14, 6, 6, 1); } },
    list: { tags: ['lista', 'items'], draw: ({ s, dot }) => { s('M9 6h11'); s('M9 12h11'); s('M9 18h11'); dot(4.5, 6); dot(4.5, 12); dot(4.5, 18); } },
    'more-horizontal': { tags: ['más', 'opciones', 'dots'], draw: ({ dot }) => { dot(5, 12, 1.75); dot(12, 12, 1.75); dot(19, 12, 1.75); } },
    'more-vertical': { tags: ['más', 'opciones', 'dots'], draw: ({ dot }) => { dot(12, 5, 1.75); dot(12, 12, 1.75); dot(12, 19, 1.75); } },
    eye: { tags: ['ver', 'visible', 'show'], draw: ({ s, circle }) => { s('M2 12C4.5 7.3 8 5 12 5s7.5 2.3 10 7c-2.5 4.7-6 7-10 7S4.5 16.7 2 12z'); circle(12, 12, 3); } },
    'eye-off': { tags: ['ocultar', 'hide', 'invisible'], draw: ({ s, circle, cutS }) => {
      s('M2 12C4.5 7.3 8 5 12 5s7.5 2.3 10 7c-2.5 4.7-6 7-10 7S4.5 16.7 2 12z'); circle(12, 12, 3);
      cutS('M3 3l18 18', 5); s('M3 3l18 18');
    } },
    lock: { tags: ['candado', 'seguro', 'privado'], draw: ({ rect, s }) => { rect(4.5, 11, 15, 10, 2); s('M8 11V7a4 4 0 0 1 8 0v4'); } },
    'lock-fill': { tags: ['candado', 'seguro'], draw: ({ box, s, cutS }) => { box(3.5, 10, 17, 12, 3); s('M8 10.5V7a4 4 0 0 1 8 0v3.5'); cutS('M12 14.5v3'); } },
    unlock: { tags: ['abierto', 'desbloquear'], draw: ({ rect, s }) => { rect(4.5, 11, 15, 10, 2); s('M8 11V7a4 4 0 0 1 7.8-1.3'); } },
    key: { tags: ['llave', 'contraseña', 'password'], draw: ({ circle, s }) => { circle(7.5, 16.5, 4.5); s('M10.7 13.3 20 4'); s('M16.5 7.5l3 3'); s('M14 10l2 2'); } },
    trash: { tags: ['papelera', 'borrar', 'delete'], draw: ({ s }) => {
      s('M4 6h16'); s('M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2');
      s('M6 6l1 14a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-14'); s('M10 11v5.5'); s('M14 11v5.5');
    } },
    edit: { tags: ['lápiz', 'editar', 'pencil', 'write'], draw: ({ s }) => { s('M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4z'); s('M14.5 5.5l3 3'); } },
    copy: { tags: ['copiar', 'duplicar'], draw: ({ rect, s }) => { rect(9, 9, 12, 12, 2); s('M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1'); } },
    link: { tags: ['enlace', 'url', 'chain'], draw: ({ s }) => {
      s('M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7');
      s('M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7');
    } },
    'external-link': { tags: ['abrir', 'nueva ventana'], draw: ({ s }) => { s('M18 13.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5.5'); s('M15 3h6v6'); s('M10 14 21 3'); } },
    share: { tags: ['compartir', 'social'], draw: ({ circle, s }) => {
      circle(18, 5, 2.75); circle(6, 12, 2.75); circle(18, 19, 2.75);
      s('M8.5 10.6l7-4.1'); s('M8.5 13.4l7 4.1');
    } },
    download: { tags: ['descargar', 'bajar'], draw: ({ s }) => { s('M12 3v12'); s('M7 10l5 5 5-5'); s('M4 16v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4'); } },
    upload: { tags: ['subir', 'cargar'], draw: ({ s }) => { s('M12 15V3'); s('M7 8l5-5 5 5'); s('M4 16v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4'); } },
    'log-out': { tags: ['salir', 'cerrar sesión', 'logout'], draw: ({ s }) => { s('M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4'); s('M16 17l5-5-5-5'); s('M21 12H9'); } },
    'log-in': { tags: ['entrar', 'iniciar sesión', 'login'], draw: ({ s }) => { s('M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4'); s('M10 17l5-5-5-5'); s('M15 12H3'); } },
    info: { tags: ['información', 'ayuda'], draw: ({ circle, s, dot }) => { circle(12, 12, 9); s('M12 11v5.5'); dot(12, 7.75); } },
    'info-fill': { tags: ['información'], draw: ({ disc, cutS, cutDisc }) => { disc(12, 12, 10); cutS('M12 11v5.5'); cutDisc(12, 7.75, 1.25); } },
    'alert-circle': { tags: ['alerta', 'error', 'warning'], draw: ({ circle, s, dot }) => { circle(12, 12, 9); s('M12 7.5v5'); dot(12, 16.25); } },
    'alert-circle-fill': { tags: ['alerta', 'error'], draw: ({ disc, cutS, cutDisc }) => { disc(12, 12, 10); cutS('M12 7.5v5'); cutDisc(12, 16.25, 1.25); } },
    'alert-triangle': { tags: ['peligro', 'advertencia', 'warning'], draw: ({ s, dot }) => { s(TRIANGLE); s('M12 9v4'); dot(12, 16.75); } },
    'alert-triangle-fill': { tags: ['peligro', 'advertencia'], draw: ({ solid, cutS, cutDisc }) => { solid(TRIANGLE); cutS('M12 9v4'); cutDisc(12, 16.75, 1.25); } },
    'help-circle': { tags: ['ayuda', 'pregunta', 'question'], draw: ({ circle, s, dot }) => { circle(12, 12, 9); s('M9.2 9.3a3 3 0 0 1 5.8 1c0 2-3 2.4-3 4'); dot(12, 17.25); } },
    'check-circle': { tags: ['éxito', 'ok', 'success'], draw: ({ circle, s }) => { circle(12, 12, 9); s('M8 12.2l2.8 2.8L16 9.5'); } },
    'check-circle-fill': { tags: ['éxito', 'ok'], draw: ({ disc, cutS }) => { disc(12, 12, 10); cutS('M7.8 12.2l3 3L16.2 9.5'); } },
    'x-circle': { tags: ['error', 'cerrar', 'cancel'], draw: ({ circle, s }) => { circle(12, 12, 9); s('M9 9l6 6'); s('M15 9l-6 6'); } },
    'x-circle-fill': { tags: ['error', 'cerrar'], draw: ({ disc, cutS }) => { disc(12, 12, 10); cutS('M9 9l6 6'); cutS('M15 9l-6 6'); } },
    'plus-circle': { tags: ['añadir', 'add'], draw: ({ circle, s }) => { circle(12, 12, 9); s('M12 8v8'); s('M8 12h8'); } },
    'plus-circle-fill': { tags: ['añadir', 'add'], draw: ({ disc, cutS }) => { disc(12, 12, 10); cutS('M12 7.5v9'); cutS('M7.5 12h9'); } },
    'minus-circle': { tags: ['quitar', 'remove'], draw: ({ circle, s }) => { circle(12, 12, 9); s('M8 12h8'); } },
    'toggle-off': { tags: ['interruptor', 'switch', 'apagado'], draw: ({ rect, circle }) => { rect(2, 6, 20, 12, 6); circle(8, 12, 2.5); } },
    'toggle-on': { tags: ['interruptor', 'switch', 'encendido'], draw: ({ rect, disc }) => { rect(2, 6, 20, 12, 6); disc(16, 12, 3.5); } },
    calendar: { tags: ['fecha', 'agenda', 'date'], draw: ({ rect, s }) => { rect(3, 5, 18, 16, 2); s('M3 10h18'); s('M8 3v4'); s('M16 3v4'); } },
    clock: { tags: ['reloj', 'hora', 'time'], draw: ({ circle, s }) => { circle(12, 12, 9); s('M12 7v5l3 2'); } },
    'map-pin': { tags: ['ubicación', 'mapa', 'location'], draw: ({ s, circle }) => { s(PIN); circle(12, 10, 2.5); } },
    'map-pin-fill': { tags: ['ubicación', 'mapa'], draw: ({ solid, cutDisc }) => { solid(PIN); cutDisc(12, 10, 3); } },
    globe: { tags: ['mundo', 'web', 'internet', 'idioma'], draw: ({ circle, s }) => { circle(12, 12, 9); s('M3 12h18'); s('M12 3a13 13 0 0 1 0 18'); s('M12 3a13 13 0 0 0 0 18'); } },
    flag: { tags: ['bandera', 'reportar'], draw: ({ s }) => { s('M5 21V4'); s(FLAG); } },
    'flag-fill': { tags: ['bandera'], draw: ({ s, solid }) => { s('M5 21V4'); solid(FLAG); } },
    tag: { tags: ['etiqueta', 'precio', 'label'], draw: ({ s, dot }) => { s(TAG); dot(7.5, 7.5, 1.5); } },
    'tag-fill': { tags: ['etiqueta', 'precio'], draw: ({ solid, cutDisc }) => { solid(TAG); cutDisc(7.5, 7.5, 1.75); } },
    zap: { tags: ['rayo', 'energía', 'flash', 'bolt'], draw: ({ s }) => s(BOLT) },
    'zap-fill': { tags: ['rayo', 'energía'], draw: ({ solid }) => solid(BOLT) },
    shield: { tags: ['escudo', 'seguridad', 'security'], draw: ({ s }) => s(SHIELD) },
    'shield-check': { tags: ['escudo', 'verificado', 'secure'], draw: ({ s }) => { s(SHIELD); s('M8.5 12l2.5 2.5 4.5-5'); } },
    'shield-fill': { tags: ['escudo', 'seguridad'], draw: ({ solid }) => solid(SHIELD) },
    'thumbs-up': { tags: ['me gusta', 'like', 'pulgar'], draw: ({ s }) => {
      s('M7 10v11'); s('M7 10l4-7.5a2 2 0 0 1 3 2V9h5a2 2 0 0 1 2 2.3l-1.4 8A2 2 0 0 1 17.6 21H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1z');
    } },
    'thumbs-down': { tags: ['no me gusta', 'dislike', 'pulgar'], draw: ({ s }) => {
      s('M17 14V3'); s('M17 14l-4 7.5a2 2 0 0 1-3-2V15H5a2 2 0 0 1-2-2.3l1.4-8A2 2 0 0 1 6.4 3H20a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1z');
    } },
    smile: { tags: ['sonrisa', 'feliz', 'emoji'], draw: ({ circle, s, dot }) => { circle(12, 12, 9); s('M8.5 14.5a4.5 4.5 0 0 0 7 0'); dot(9, 9.5); dot(15, 9.5); } },
    frown: { tags: ['triste', 'emoji'], draw: ({ circle, s, dot }) => { circle(12, 12, 9); s('M8.5 16.5a4.5 4.5 0 0 1 7 0'); dot(9, 9.5); dot(15, 9.5); } },
    circle: { tags: ['círculo', 'forma'], draw: ({ circle }) => circle(12, 12, 9) },
    'circle-fill': { tags: ['círculo', 'forma'], draw: ({ disc }) => disc(12, 12, 10) },
    square: { tags: ['cuadrado', 'forma'], draw: ({ rect }) => rect(3, 3, 18, 18, 2) },
    'square-fill': { tags: ['cuadrado', 'forma'], draw: ({ box }) => box(2, 2, 20, 20, 3) },
    'square-check': { tags: ['checkbox', 'marcado'], draw: ({ rect, s }) => { rect(3, 3, 18, 18, 2); s('M7.5 12l3 3 6-6'); } },
    triangle: { tags: ['triángulo', 'forma'], draw: ({ s }) => s(poly([[12, 3.5], [21, 19.5], [3, 19.5]])) },
    loader: { tags: ['cargando', 'spinner', 'loading'], draw: ({ s }) => {
      s('M12 2.5v4'); s('M12 17.5v4'); s('M2.5 12h4'); s('M17.5 12h4');
      s('M5.3 5.3l2.8 2.8'); s('M15.9 15.9l2.8 2.8'); s('M5.3 18.7l2.8-2.8'); s('M15.9 8.1l2.8-2.8');
    } },
    'eye-fill': { tags: ['ver', 'visible'], draw: ({ fill, s, cutDisc, disc }) => {
      fill('M1.5 12C4.2 6.8 7.9 4 12 4s7.8 2.8 10.5 8c-2.7 5.2-6.4 8-10.5 8S4.2 17.2 1.5 12z'); cutDisc(12, 12, 4.5); disc(12, 12, 2.5);
    } },
    'trash-fill': { tags: ['papelera', 'borrar'], draw: ({ s, solid, cutS }) => {
      s('M4 6h16'); s('M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2'); solid('M6 6l1 14a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-14z'); cutS('M10 10.5v6', 1.6); cutS('M14 10.5v6', 1.6);
    } },
    'calendar-fill': { tags: ['fecha', 'agenda'], draw: ({ box, s, cutBox }) => { box(2, 4, 20, 18, 3); s('M8 2.5v4'); s('M16 2.5v4'); cutBox(2, 9, 20, 1.6); } },
    'unlock-fill': { tags: ['abierto', 'desbloquear'], draw: ({ box, s, cutS }) => { box(3.5, 10, 17, 12, 3); s('M8 10.5V7a4 4 0 0 1 7.8-1.3'); cutS('M12 14.5v3'); } },
    'square-check-fill': { tags: ['checkbox', 'marcado'], draw: ({ box, cutS }) => { box(2, 2, 20, 20, 4); cutS('M7.5 12l3 3 6-6'); } },
    'star-half': { tags: ['media estrella', 'valoración'], draw: ({ s, fill }) => {
      s('M12 3.1l2.5 5.5 6 .7-4.5 4.1 1.3 5.9L12 16.3l-5.3 3 1.3-5.9L3.5 9.3l6-.7z'); fill('M12 3.1v13.2l-5.3 3 1.3-5.9L3.5 9.3l6-.7z');
    } },
  },
};

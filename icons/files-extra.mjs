import { star, poly, regular, gear, pt } from '../scripts/lib/geometry.mjs';

// ---------- formas base ----------
const FILE = 'M14 2.5H6a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.5z';
const FOLD = 'M14 2.5v6h6';
const FOLDER = 'M3 6a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z';
const CLIP = 'M16 4.5h2a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2h2';
const DB_TOP = 'M4 5.5C4 3.6 7.6 2.5 12 2.5s8 1.1 8 3-3.6 3-8 3-8-1.1-8-3z';
const DB_BODY = 'M4 5.5v13c0 1.9 3.6 3 8 3s8-1.1 8-3v-13';
const DB_MID = 'M4 12c0 1.9 3.6 3 8 3s8-1.1 8-3';
const CLOUD = 'M7 19a5 5 0 0 1-.6-9.96A6.5 6.5 0 0 1 18.5 9.5a4.75 4.75 0 0 1-1 9.5z';
const AXES = 'M3 3v16a2 2 0 0 0 2 2h16';
const SPARK = (cx, cy, r) => star(cx, cy, r, r * 0.32, 4);

const file = (c) => { c.s(FILE); c.s(FOLD); };
const folder = (c) => c.s(FOLDER);
const clipboard = (c) => { c.s(CLIP); c.rect(8, 2.5, 8, 4, 1); };
const database = (c) => { c.s(DB_TOP); c.s(DB_BODY); c.s(DB_MID); };

// ---------- insignias (esquina inferior derecha, con hueco recortado) ----------
const BADGE = {
  lock: (c) => {
    c.cutBox(12, 14.5, 12, 9.5); c.cutS('M15.75 16.5V15a2 2 0 0 1 4 0v1.5', 5);
    c.rect(14, 16.5, 7.5, 5, 1); c.s('M15.75 16.5V15a2 2 0 0 1 4 0v1.5');
  },
  search: (c) => {
    c.cutDisc(16, 16, 5.5); c.cutS('M18.3 18.3l3 3', 5);
    c.circle(16, 16, 3); c.s('M18.3 18.3l3 3');
  },
  clock: (c) => {
    c.cutDisc(17, 17, 7); c.circle(17, 17, 4.5); c.s('M17 14.75V17l1.5 1.25');
  },
  cog: (c) => {
    c.cutDisc(17, 17, 7); c.s(gear(17, 17, 5, 3.6, 6, 0.42)); c.dot(17, 17, 1.1);
  },
  pen: (c) => {
    const P = 'M19 12.5a1.77 1.77 0 0 1 2.5 2.5L15 21.5l-3 .5.5-3z';
    c.cut(P); c.cutS(P, 5); c.s(P);
  },
  check: (c) => { const P = 'M13.5 18l2.5 2.5 5-5'; c.cutS(P, 6); c.s(P); },
  plus: (c) => { const P = 'M17.5 14v7M14 17.5h7'; c.cutS(P, 6); c.s(P); },
  x: (c) => { const P = 'M14.5 14.5l6 6M20.5 14.5l-6 6'; c.cutS(P, 6); c.s(P); },
  slash: (c) => { c.cutS('M3 3l18 18', 5.5); c.s('M3 3l18 18'); },
};

const T = (...t) => t;

export default {
  category: 'files',
  icons: {
    // ===================== archivos =====================
    'file-image': { tags: T('archivo de imagen', 'foto', 'image file'), draw: (c) => { file(c); c.dot(9.5, 12.5, 1.5); c.s('M7.5 18.5l2.5-2.5 2 2 2.5-2.5 2 2'); } },
    'file-video': { tags: T('archivo de video', 'película', 'video file'), draw: (c) => { file(c); c.s('M10 12v6.5l5-3.25z'); } },
    'file-audio': { tags: T('archivo de audio', 'música', 'audio file'), draw: (c) => { file(c); c.circle(10, 17.5, 1.75); c.s('M11.75 17.5V12l3.25 1'); } },
    'file-spreadsheet': { tags: T('hoja de cálculo', 'tabla', 'spreadsheet'), draw: (c) => {
      file(c); c.rect(7, 11, 10, 8.5, 1); c.s('M7 15.25h10'); c.s('M11 11v8.5');
    } },
    'file-presentation': { tags: T('presentación', 'diapositivas', 'slides'), draw: (c) => {
      file(c); c.rect(7, 11, 10, 6, 1); c.s('M12 17v2.5');
    } },
    'file-chart': { tags: T('informe', 'reporte', 'report'), draw: (c) => { file(c); c.s('M8.5 18v-2.5'); c.s('M12 18v-6'); c.s('M15.5 18v-4'); } },
    'file-pie-chart': { tags: T('informe', 'estadísticas', 'report'), draw: (c) => {
      file(c); c.s('M15.5 15.5a3.5 3.5 0 1 1-3.5-3.5v3.5z');
    } },
    'file-check': { tags: T('archivo aprobado', 'verificado', 'done'), draw: (c) => { file(c); c.s('M8.5 15.5l2.5 2.5 4.5-5'); } },
    'file-x': { tags: T('archivo eliminado', 'error', 'remove file'), draw: (c) => { file(c); c.s('M9.5 12.5l5 5'); c.s('M14.5 12.5l-5 5'); } },
    'file-minus': { tags: T('quitar archivo', 'restar', 'remove'), draw: (c) => { file(c); c.s('M9 15h6'); } },
    'file-json': { tags: T('json', 'datos', 'data file'), categories: ['files', 'development'], draw: (c) => {
      file(c);
      c.s('M10 11.5h-.5a1 1 0 0 0-1 1V14a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1.5a1 1 0 0 0 1 1h.5');
      c.s('M14 11.5h.5a1 1 0 0 1 1 1V14a1 1 0 0 0 1 1 1 1 0 0 0-1 1v1.5a1 1 0 0 1-1 1H14');
    } },
    'file-terminal': { tags: T('script', 'consola', 'shell'), categories: ['files', 'development'], draw: (c) => {
      file(c); c.s('M8 12.5l2.5 2.5L8 17.5'); c.s('M12.5 17.5H16');
    } },
    'file-question': { tags: T('archivo desconocido', 'ayuda', 'unknown'), draw: (c) => {
      file(c); c.s('M10 13a2 2 0 1 1 2.6 1.9c-.4.15-.6.5-.6.9v.2'); c.dot(12, 18.5, 1.1);
    } },
    'file-warning': { tags: T('archivo con error', 'aviso', 'warning'), draw: (c) => { file(c); c.s('M12 11.5V15'); c.dot(12, 18.25, 1.1); } },
    'file-diff': { tags: T('diferencias', 'comparar', 'diff'), categories: ['files', 'development'], draw: (c) => {
      file(c); c.s('M12 10.5v4.5'); c.s('M9.75 12.75h4.5'); c.s('M9.75 18h4.5');
    } },
    'file-type': { tags: T('fuente', 'tipografía', 'font file'), draw: (c) => { file(c); c.s('M8.5 12.5h7'); c.s('M12 12.5v6'); } },
    'file-signature': { tags: T('firma', 'contrato', 'sign'), draw: (c) => {
      file(c); c.s('M7.5 17.5c1.2-2.5 2.2-4.5 3-4.5 1.2 0-.4 4.5 1 4.5.9 0 1.4-1.5 2.3-1.5.8 0 .9 1.2 2.2 1.2');
    } },
    'file-sparkle': { tags: T('documento ia', 'generado', 'ai'), also: ['development'], draw: (c) => { file(c); c.s(SPARK(12, 15, 4.25)); } },
    'file-upload': { tags: T('subir archivo', 'upload'), draw: (c) => { file(c); c.s('M12 18.5v-6.5'); c.s('M9.5 14.5 12 12l2.5 2.5'); } },
    'file-download': { tags: T('descargar archivo', 'download'), draw: (c) => { file(c); c.s('M12 11.5V18'); c.s('M9.5 15.5 12 18l2.5-2.5'); } },
    'file-import': { tags: T('importar', 'import'), draw: (c) => {
      file(c); c.cutS('M1 15h11', 5.5); c.s('M2.5 15H11'); c.s('M8 12l3 3-3 3');
    } },
    'file-export': { tags: T('exportar', 'export'), draw: (c) => {
      file(c); c.cutS('M14 15h9', 5.5); c.cutS('M19 12l3 3-3 3', 5); c.s('M10.5 15H22'); c.s('M19 12l3 3-3 3');
    } },
    'file-lock': { tags: T('archivo protegido', 'privado', 'locked'), draw: (c) => { file(c); BADGE.lock(c); } },
    'file-search': { tags: T('buscar archivo', 'find'), draw: (c) => { file(c); BADGE.search(c); } },
    'file-clock': { tags: T('archivo reciente', 'historial', 'recent'), draw: (c) => { file(c); BADGE.clock(c); } },
    'file-cog': { tags: T('configuración', 'ajustes', 'config file'), also: ['development'], draw: (c) => { file(c); BADGE.cog(c); } },
    'file-pen': { tags: T('editar archivo', 'escribir', 'edit'), draw: (c) => { file(c); BADGE.pen(c); } },

    // ===================== carpetas =====================
    'folder-minus': { tags: T('quitar carpeta', 'remove folder'), draw: (c) => { folder(c); c.s('M9 13.5h6'); } },
    'folder-x': { tags: T('eliminar carpeta', 'delete folder'), draw: (c) => { folder(c); c.s('M9.75 11.25l4.5 4.5'); c.s('M14.25 11.25l-4.5 4.5'); } },
    'folder-check': { tags: T('carpeta lista', 'sincronizada', 'done'), draw: (c) => { folder(c); c.s('M9 13.5l2 2 4-4'); } },
    'folder-upload': { tags: T('subir carpeta', 'upload'), draw: (c) => { folder(c); c.s('M12 17v-6'); c.s('M9.5 13.5 12 11l2.5 2.5'); } },
    'folder-download': { tags: T('descargas', 'downloads'), draw: (c) => { folder(c); c.s('M12 10.5v6'); c.s('M9.5 14 12 16.5l2.5-2.5'); } },
    'folder-lock': { tags: T('carpeta privada', 'protegida', 'locked'), draw: (c) => { folder(c); BADGE.lock(c); } },
    'folder-search': { tags: T('buscar en carpeta', 'find'), draw: (c) => { folder(c); BADGE.search(c); } },
    'folder-cog': { tags: T('carpeta del sistema', 'ajustes', 'settings'), draw: (c) => { folder(c); BADGE.cog(c); } },
    'folder-clock': { tags: T('carpeta reciente', 'historial', 'recent'), draw: (c) => { folder(c); BADGE.clock(c); } },
    'folder-shared': { tags: T('carpeta compartida', 'shared'), draw: (c) => {
      folder(c); c.circle(12, 11.5, 2); c.s('M8.5 17.5a3.5 3.5 0 0 1 7 0');
    } },
    'folder-code': { tags: T('proyecto', 'repositorio', 'código'), also: ['development'], draw: (c) => {
      folder(c); c.s('M10 11l-2.5 2.5L10 16'); c.s('M14 11l2.5 2.5L14 16');
    } },
    'folder-star': { tags: T('favoritos', 'destacado', 'favorite'), draw: (c) => { folder(c); c.s(star(12, 13.5, 4, 1.9, 5)); } },
    folders: { tags: T('carpetas', 'directorios', 'folders'), draw: (c) => {
      c.s('M7 6a2 2 0 0 1 2-2h3l1.5 2H19a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z'); c.s('M3 8.5V18a2 2 0 0 0 2 2h11');
    } },
    'folder-tree': { tags: T('árbol de carpetas', 'directorios', 'tree'), draw: (c) => {
      const mini = (y) => `M13 ${y + 1}a1 1 0 0 1 1-1h2.2l1 1.3H20.5a1 1 0 0 1 1 1V${y + 6}a1 1 0 0 1-1 1H14a1 1 0 0 1-1-1z`;
      c.s(mini(3)); c.s(mini(13.5)); c.s('M4 2.5V16a2 2 0 0 0 2 2h7'); c.s('M4 7.5h9');
    } },

    // ===================== notas y portapapeles =====================
    'sticky-note': { tags: T('nota adhesiva', 'post-it', 'note'), draw: (c) => {
      c.s('M5 3h14a2 2 0 0 1 2 2v9l-7 7H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z'); c.s('M21 14h-5a2 2 0 0 0-2 2v5'); c.s('M7.5 8h9'); c.s('M7.5 12h5');
    } },
    notepad: { tags: T('bloc de notas', 'apuntes', 'notes'), draw: (c) => {
      c.rect(4.5, 4, 15, 17.5, 2); c.s('M8.5 2.5v3'); c.s('M12 2.5v3'); c.s('M15.5 2.5v3'); c.s('M8.5 10.5h7'); c.s('M8.5 14h7'); c.s('M8.5 17.5h4');
    } },
    'clipboard-list': { tags: T('lista', 'tareas', 'checklist'), draw: (c) => {
      clipboard(c); for (const y of [10.5, 14, 17.5]) { c.dot(8.5, y, 1.1); c.s(`M11.5 ${y}H16`); }
    } },
    'clipboard-x': { tags: T('tarea fallida', 'cancelar', 'clipboard'), draw: (c) => { clipboard(c); c.s('M9.5 11.5l5 5'); c.s('M14.5 11.5l-5 5'); } },
    'clipboard-plus': { tags: T('añadir tarea', 'nuevo', 'clipboard'), draw: (c) => { clipboard(c); c.s('M12 11v6'); c.s('M9 14h6'); } },
    'clipboard-paste': { tags: T('pegar', 'paste'), draw: (c) => {
      c.s('M16 4.5h2a2 2 0 0 1 2 2v3'); c.s('M10 21.5H6a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2h2'); c.rect(8, 2.5, 8, 4, 1);
      c.rect(13, 12.5, 8.5, 9.5, 1.5); c.s('M15.5 16h3.5'); c.s('M15.5 19h2');
    } },
    'archive-restore': { tags: T('desarchivar', 'restaurar', 'restore'), draw: (c) => {
      c.rect(2.5, 3.5, 19, 4.5, 1); c.s('M4 8v11a2 2 0 0 0 2 2h3'); c.s('M20 8v11a2 2 0 0 1-2 2h-3'); c.s('M12 21v-9'); c.s('M9 14.5l3-3 3 3');
    } },

    // ===================== bases de datos =====================
    'database-plus': { tags: T('nueva base de datos', 'db', 'add'), categories: ['development'], draw: (c) => { database(c); BADGE.plus(c); } },
    'database-search': { tags: T('consulta', 'query', 'sql'), categories: ['development'], draw: (c) => { database(c); BADGE.search(c); } },
    'database-lock': { tags: T('base de datos segura', 'cifrado', 'db'), categories: ['development'], draw: (c) => { database(c); BADGE.lock(c); } },
    'database-check': { tags: T('base de datos ok', 'verificada', 'db'), categories: ['development'], draw: (c) => { database(c); BADGE.check(c); } },
    'database-x': { tags: T('error de base de datos', 'eliminar', 'db'), categories: ['development'], draw: (c) => { database(c); BADGE.x(c); } },
    'database-backup': { tags: T('copia de seguridad', 'backup', 'db'), categories: ['development'], draw: (c) => {
      database(c); c.cutDisc(17, 17, 7); c.s('M13 17a4 4 0 1 0 1.2-2.85L13 15.3'); c.s('M13 13v2.5h2.5'); c.s('M17 15.5V17l1 .75');
    } },

    // ===================== desarrollo =====================
    brackets: { tags: T('corchetes', 'array', 'lista'), categories: ['development'], draw: (c) => { c.s('M8 3H5v18h3'); c.s('M16 3h3v18h-3'); } },
    regex: { tags: T('expresión regular', 'patrón', 'regex'), categories: ['development'], draw: (c) => {
      c.disc(6.5, 17.5, 2.25); c.s('M16 3v12'); c.s('M10.8 6l10.4 6'); c.s('M10.8 12l10.4-6');
    } },
    'terminal-window': { tags: T('consola', 'línea de comandos', 'shell'), categories: ['development'], draw: (c) => {
      c.rect(2.5, 3.5, 19, 17, 2); c.s('M2.5 8h19'); c.s('M6.5 11.5l3 2.5-3 2.5'); c.s('M12 16.5h5');
    } },
    'git-fork': { tags: T('git', 'bifurcar', 'fork'), categories: ['development'], draw: (c) => {
      c.circle(6, 5, 2.5); c.circle(18, 5, 2.5); c.circle(12, 19, 2.5);
      c.s('M6 7.5v1a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-1'); c.s('M12 11.5v5');
    } },
    'git-compare': { tags: T('git', 'comparar', 'compare'), categories: ['development'], draw: (c) => {
      c.circle(6, 6, 2.5); c.circle(18, 18, 2.5);
      c.s('M6 8.5V15a3 3 0 0 0 3 3h3'); c.s('M9.5 15.5 12 18l-2.5 2.5');
      c.s('M18 15.5V9a3 3 0 0 0-3-3h-3'); c.s('M14.5 3.5 12 6l2.5 2.5');
    } },
    'git-pull-request-closed': { tags: T('git', 'pr cerrado', 'closed'), categories: ['development'], draw: (c) => {
      c.circle(6, 6, 2.5); c.circle(18, 18, 2.5); c.s('M6 8.5V21'); c.s('M18 15.5V12'); c.s('M15.5 3.5l5 5'); c.s('M20.5 3.5l-5 5');
    } },
    'git-pull-request-draft': { tags: T('git', 'borrador', 'draft'), categories: ['development'], draw: (c) => {
      c.circle(6, 6, 2.5); c.circle(18, 18, 2.5); c.s('M6 8.5V21'); c.dot(18, 11.5, 1.25); c.dot(18, 5.5, 1.25);
    } },
    'git-branch-plus': { tags: T('git', 'nueva rama', 'new branch'), categories: ['development'], draw: (c) => {
      c.circle(6, 18.5, 2.5); c.circle(6, 5.5, 2.5); c.s('M6 8v8'); c.s('M18 10.5a8.5 8.5 0 0 1-9 7.5'); c.s('M18 2.5v6'); c.s('M15 5.5h6');
    } },
    'git-graph': { tags: T('git', 'historial', 'commits'), categories: ['development'], draw: (c) => {
      c.circle(6, 5.5, 2.5); c.circle(6, 18.5, 2.5); c.circle(18, 12, 2.5); c.s('M6 8v8'); c.s('M15.5 12H12a6 6 0 0 1-6-4');
    } },
    webhook: { tags: T('webhook', 'evento', 'integración'), categories: ['development'], draw: (c) => {
      c.circle(12, 5.5, 2.5); c.circle(5, 17.5, 2.5); c.circle(19, 17.5, 2.5);
      c.s('M9.8 6.6A7 7 0 0 0 5.6 15'); c.s('M14.2 6.6A7 7 0 0 1 18.4 15'); c.s('M7.5 18.5a7 7 0 0 0 9 0');
    } },
    container: { tags: T('contenedor', 'docker', 'despliegue'), categories: ['development'], draw: (c) => {
      c.rect(2.5, 6, 19, 12, 1.5); for (const x of [7, 10.33, 13.67, 17]) c.s(`M${x} 9.5v5`);
    } },
    'server-cog': { tags: T('configuración del servidor', 'servidor', 'settings'), categories: ['development'], draw: (c) => {
      c.rect(3, 3, 18, 7.5, 2); c.rect(3, 13.5, 18, 7.5, 2); c.dot(7, 6.75); c.dot(7, 17.25); BADGE.cog(c);
    } },
    'server-lock': { tags: T('servidor seguro', 'protegido', 'secure server'), categories: ['development'], draw: (c) => {
      c.rect(3, 3, 18, 7.5, 2); c.rect(3, 13.5, 18, 7.5, 2); c.dot(7, 6.75); c.dot(7, 17.25); BADGE.lock(c);
    } },
    workflow: { tags: T('flujo de trabajo', 'proceso', 'automatización'), categories: ['development'], draw: (c) => {
      c.rect(3, 3, 7.5, 7.5, 1.5); c.rect(13.5, 13.5, 7.5, 7.5, 1.5); c.s('M6.75 10.5v3.75a3 3 0 0 0 3 3h3.75');
    } },
    component: { tags: T('componente', 'módulo', 'diseño'), categories: ['development'], draw: (c) => {
      for (const [x, y] of [[12, 5.5], [5.5, 12], [18.5, 12], [12, 18.5]]) c.s(regular(x, y, 3.6, 4));
    } },
    'cloud-sync': { tags: T('sincronizar nube', 'sync'), draw: (c) => {
      c.s(CLOUD); c.s('M9 14.5a3 3 0 0 1 5.2-2'); c.s('M14.5 11v1.75h-1.75'); c.s('M15 14.5a3 3 0 0 1-5.2 2'); c.s('M9.5 18v-1.75h1.75');
    } },
    'cloud-off': { tags: T('sin conexión', 'offline'), draw: (c) => { c.s(CLOUD); BADGE.slash(c); } },
    'cloud-check': { tags: T('guardado en la nube', 'sincronizado', 'saved'), draw: (c) => { c.s(CLOUD); c.s('M9 14.25l2 2 4-4'); } },
    'cloud-x': { tags: T('error de nube', 'fallo', 'failed'), draw: (c) => { c.s(CLOUD); c.s('M10 12l4 4'); c.s('M14 12l-4 4'); } },
    'cloud-lock': { tags: T('nube segura', 'privada', 'secure cloud'), draw: (c) => { c.s(CLOUD); BADGE.lock(c); } },
    'cloud-cog': { tags: T('configuración de nube', 'ajustes', 'cloud settings'), draw: (c) => { c.s(CLOUD); BADGE.cog(c); } },
    'cloud-code': { tags: T('código en la nube', 'serverless', 'deploy'), also: ['development'], draw: (c) => {
      c.s(CLOUD); c.s('M10 12l-2 2 2 2'); c.s('M14 12l2 2-2 2');
    } },

    // ===================== IA =====================
    robot: { tags: T('robot', 'bot', 'ia'), categories: ['development'], draw: (c) => {
      c.rect(4, 8, 16, 12.5, 3); c.s('M12 8V5'); c.dot(12, 3.75, 1.5); c.dot(9, 13.25, 1.5); c.dot(15, 13.25, 1.5); c.s('M10 17h4'); c.s('M2 12.5v3'); c.s('M22 12.5v3');
    } },
    'brain-circuit': { tags: T('cerebro', 'inteligencia', 'ia'), categories: ['development'], draw: (c) => {
      c.s('M12 5.5a3 3 0 0 0-5.6-1.2A3 3 0 0 0 4 8a3.5 3.5 0 0 0-.4 5.8A3.3 3.3 0 0 0 6.5 19 3 3 0 0 0 12 19.5z');
      c.s('M12 5.5a3 3 0 0 1 5.6-1.2A3 3 0 0 1 20 8a3.5 3.5 0 0 1 .4 5.8 3.3 3.3 0 0 1-2.9 5.2 3 3 0 0 1-5.5.5z');
      c.s('M12 5.5v14'); c.s('M7 10.5a2.5 2.5 0 0 0 2.5-2'); c.s('M17 10.5a2.5 2.5 0 0 1-2.5-2'); c.s('M8 15.5h1.5'); c.s('M16 15.5h-1.5');
    } },
    'ai-chip': { tags: T('chip ia', 'procesador', 'ai'), categories: ['development'], draw: (c) => {
      c.rect(5, 5, 14, 14, 2);
      for (const v of [9.5, 14.5]) { c.s(`M${v} 2v3`); c.s(`M${v} 19v3`); c.s(`M2 ${v}h3`); c.s(`M19 ${v}h3`); }
      c.s(SPARK(12, 12, 4));
    } },
    'neural-network': { tags: T('red neuronal', 'aprendizaje automático', 'ml'), categories: ['development'], draw: (c) => {
      const L = [[4.5, 4.5], [4.5, 12], [4.5, 19.5]], M = [[12, 8], [12, 16]], R = [[19.5, 12]];
      const r = 1.9;
      const link = (a, b) => {
        const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy), k = (r + 0.9) / d;
        c.s(`M${a[0] + dx * k} ${a[1] + dy * k}L${b[0] - dx * k} ${b[1] - dy * k}`, 1.5);
      };
      for (const a of L) for (const b of M) link(a, b);
      for (const a of M) for (const b of R) link(a, b);
      for (const [x, y] of [...L, ...M, ...R]) c.circle(x, y, r);
    } },
    prompt: { tags: T('prompt', 'preguntar a la ia', 'ai input'), categories: ['development'], draw: (c) => {
      c.rect(2.5, 6.5, 19, 11, 3); c.s(SPARK(8, 12, 3)); c.s('M13 12h4.5');
    } },

    // ===================== códigos =====================
    'qr-code-scan': { tags: T('escanear qr', 'qr', 'scan'), categories: ['development'], draw: (c) => {
      c.s('M3 8V5a2 2 0 0 1 2-2h3'); c.s('M16 3h3a2 2 0 0 1 2 2v3'); c.s('M21 16v3a2 2 0 0 1-2 2h-3'); c.s('M8 21H5a2 2 0 0 1-2-2v-3');
      c.box(7, 7, 4, 4, 0.75); c.box(13, 7, 4, 4, 0.75); c.box(7, 13, 4, 4, 0.75); c.box(13, 13, 2, 2, 0.4); c.box(15, 15, 2, 2, 0.4);
    } },
    'barcode-scan': { tags: T('escanear código', 'código de barras', 'scan'), categories: ['development'], draw: (c) => {
      c.s('M3 8V5a2 2 0 0 1 2-2h3'); c.s('M16 3h3a2 2 0 0 1 2 2v3'); c.s('M21 16v3a2 2 0 0 1-2 2h-3'); c.s('M8 21H5a2 2 0 0 1-2-2v-3');
      for (const x of [7.5, 10.5, 13.5, 16.5]) c.s(`M${x} 8v8`);
    } },

    // ===================== gráficos =====================
    'radar-chart': { tags: T('gráfico de radar', 'araña', 'radar'), categories: ['charts'], draw: (c) => {
      c.s(regular(12, 12.5, 9.5, 6)); c.s(poly([pt(12, 12.5, 6.5, 0), pt(12, 12.5, 4, 60), pt(12, 12.5, 6, 120), pt(12, 12.5, 3, 180), pt(12, 12.5, 5, 240), pt(12, 12.5, 3.5, 300)]));
    } },
    'funnel-chart': { tags: T('embudo', 'conversión', 'funnel'), categories: ['charts'], draw: (c) => {
      c.rect(2.5, 3, 19, 4.5, 1.5); c.rect(5.5, 9.75, 13, 4.5, 1.5); c.rect(8.5, 16.5, 7, 4.5, 1.5);
    } },
    'bubble-chart': { tags: T('burbujas', 'gráfico', 'bubble'), categories: ['charts'], draw: (c) => {
      c.circle(8, 15, 5); c.circle(17, 7.5, 3.5); c.circle(18, 18, 2);
    } },
    'bar-chart-simple': { tags: T('estadísticas', 'barras', 'stats'), categories: ['charts'], draw: (c) => { c.s('M6 20v-6'); c.s('M12 20V4'); c.s('M18 20V10'); } },
    'chart-arrow-up': { tags: T('crecimiento', 'progreso', 'growth'), categories: ['charts'], draw: (c) => {
      c.s('M5 21v-3'); c.s('M10 21v-5'); c.s('M15 21v-7'); c.s('M20 21v-9'); c.s('M3.5 12l6-6 3 3 7-6.5'); c.s('M15.5 2.5h4v4');
    } },
    'waterfall-chart': { tags: T('cascada', 'gráfico', 'waterfall'), categories: ['charts'], draw: (c) => {
      c.s(AXES); c.s('M7.5 17v-5'); c.s('M11 12V7'); c.s('M14.5 7v3.5'); c.s('M18 10.5V17');
    } },
    'gantt-chart': { tags: T('diagrama de gantt', 'planificación', 'timeline'), categories: ['charts'], draw: (c) => {
      c.s(AXES); c.s('M7 6.5h5'); c.s('M10 11h6'); c.s('M14 15.5h5');
    } },
    treemap: { tags: T('mapa de árbol', 'proporción', 'treemap'), categories: ['charts'], draw: (c) => {
      c.rect(3, 3, 18, 18, 2); c.s('M12 3v18'); c.s('M12 11h9'); c.s('M16.5 11v10'); c.s('M3 14h9');
    } },
    heatmap: { tags: T('mapa de calor', 'densidad', 'heatmap'), categories: ['charts'], draw: (c) => {
      c.rect(3, 3, 18, 18, 2); c.s('M9 3v18'); c.s('M15 3v18'); c.s('M3 9h18'); c.s('M3 15h18');
      c.box(9, 3, 6, 6); c.box(3, 9, 6, 6); c.box(15, 15, 6, 6);
    } },
    'line-chart-multi': { tags: T('varias series', 'comparar', 'gráfico de líneas'), categories: ['charts'], draw: (c) => {
      c.s(AXES); c.s('M7 11l3.5-4 3.5 3 5-5'); c.s('M7 17l3.5-3 3.5 2 5-4.5');
    } },
    'line-chart-dots': { tags: T('gráfico de líneas', 'puntos', 'datos'), categories: ['charts'], draw: (c) => {
      c.s(AXES); const P = [[7.5, 15.5], [11.5, 9.5], [15.5, 13], [19.5, 6.5]];
      P.forEach(([x, y], i) => { c.circle(x, y, 1.6); const n = P[i + 1]; if (!n) return; const dx = n[0] - x, dy = n[1] - y, d = Math.hypot(dx, dy), k = 3 / d; c.s(`M${x + dx * k} ${y + dy * k}L${n[0] - dx * k} ${n[1] - dy * k}`); });
    } },
    'spline-chart': { tags: T('curva', 'gráfico suave', 'spline'), categories: ['charts'], draw: (c) => {
      c.s(AXES); c.s('M7 16.5c2.5-9 4.5-9 6-4.5s3.5 4 6-6');
    } },
    poll: { tags: T('encuesta', 'votación', 'resultados'), categories: ['charts'], draw: (c) => {
      c.rect(3, 3, 18, 18, 2); c.s('M7.5 8h5'); c.s('M7.5 12h9'); c.s('M7.5 16h3');
    } },
    'bar-chart-square': { tags: T('gráfico', 'informe', 'estadísticas'), categories: ['charts'], draw: (c) => {
      c.rect(3, 3, 18, 18, 2); c.s('M8 16.5V13'); c.s('M12 16.5v-9'); c.s('M16 16.5v-5');
    } },
    analytics: { tags: T('analítica', 'métricas', 'análisis'), categories: ['charts'], draw: (c) => {
      c.circle(10.5, 10.5, 7.5); c.s('M16 16l5 5'); c.s('M6.5 12.5l2.5-2.5 2 2 3-3.5');
    } },
    histogram: { tags: T('histograma', 'distribución', 'frecuencia'), categories: ['charts'], draw: (c) => {
      c.s(AXES); c.s('M7 17v-5h3V8h3V5h3v7h3v5');
    } },
  },
};

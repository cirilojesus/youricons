// Comunidad: subida de iconos, mensajes (sugerencias) y revisión (admin).
// Firebase se carga solo cuando hace falta, desde el CDN oficial. La configuración la escribe
// scripts/site.mjs en assets/firebase-config.js a partir de site/firebase.config.json.
//
// Antispam (ver firebase/firestore.rules):
//  - cada visitante entra con una sesión anónima (sin pedirle nada); Firebase limita las cuentas nuevas por IP
//  - cada envío actualiza limits/{uid} en el mismo lote: las reglas exigen una pausa entre envíos y un máximo al día
//  - App Check con reCAPTCHA v3 (invisible) si hay `appCheckSiteKey` en la configuración
//  - en la página: campo trampa (honeypot) y tiempo mínimo para rellenar el formulario
import CONFIG from './firebase-config.js';

const SDK = 'https://www.gstatic.com/firebasejs/13.2.0/';
export const enabled = !!(CONFIG && CONFIG.projectId && CONFIG.apiKey);

// límites (deben coincidir con las reglas)
export const LIMITS = { icon: { gap: 30, day: 20 }, msg: { gap: 30, day: 10 } };

let fb = null;
async function load() {
  if (fb) return fb;
  if (!enabled) throw new Error('Esta función todavía no está activa.');
  const [app, auth, store, check] = await Promise.all([
    import(SDK + 'firebase-app.js'), import(SDK + 'firebase-auth.js'), import(SDK + 'firebase-firestore.js'),
    CONFIG.appCheckSiteKey ? import(SDK + 'firebase-app-check.js') : null,
  ]);
  const { adminUid, appCheckSiteKey, ...cfg } = CONFIG;
  const a = app.initializeApp(cfg);
  if (check) check.initializeAppCheck(a, { provider: new check.ReCaptchaV3Provider(appCheckSiteKey), isTokenAutoRefreshEnabled: true });
  fb = { auth, store, A: auth.getAuth(a), db: store.getFirestore(a) };
  return fb;
}

// ---------------------------------------------------------------- sesión
export async function onUser(cb) {
  const { auth, A } = await load();
  return auth.onAuthStateChanged(A, cb);
}
/** Solo el admin entra con correo y contraseña. */
export async function signIn(email, password) {
  const { auth, A } = await load();
  return (await auth.signInWithEmailAndPassword(A, email, password)).user;
}
export async function signOut() {
  const { auth, A } = await load();
  await auth.signOut(A);
}
export const isAdmin = (user) => !!user && !user.isAnonymous && !!CONFIG.adminUid && user.uid === CONFIG.adminUid;

/** Sesión anónima del visitante (se crea la primera vez que envía algo y se recuerda en el navegador). */
async function visitor() {
  const { auth, A } = await load();
  await A.authStateReady();
  if (A.currentUser) return A.currentUser;
  try { return (await auth.signInAnonymously(A)).user; }
  catch (e) { throw new Error(e.code === 'auth/too-many-requests' ? 'Demasiados intentos desde tu conexión. Prueba más tarde.' : 'No se pudo preparar el envío. Recarga la página.'); }
}

/** Escribe `data` en `coll` junto con el contador de limits/{uid} (las reglas exigen los dos a la vez). */
async function limitedWrite(kind, coll, data) {
  const { store, db } = await load();
  const u = await visitor();
  const lim = store.doc(db, 'limits', u.uid);
  const old = await store.getDoc(lim).then((s) => (s.exists() ? s.data() : {})).catch(() => ({}));
  const last = old[kind + 'At']?.toDate?.();
  const { gap, day } = LIMITS[kind];
  if (last && Date.now() - last.getTime() < gap * 1000) {
    throw new Error(`Espera ${Math.ceil(gap - (Date.now() - last.getTime()) / 1000)} s antes de enviar otro.`);
  }
  const today = (d) => d.toISOString().slice(0, 10);
  const n = last && today(last) === today(new Date()) ? (old[kind + 'N'] || 0) + 1 : 1;
  if (n > day) throw new Error('Has llegado al máximo de envíos por hoy. ¡Gracias! Vuelve mañana.');
  const ref = store.doc(store.collection(db, coll));
  const batch = store.writeBatch(db);
  batch.set(lim, { [kind + 'At']: store.serverTimestamp(), [kind + 'N']: n }, { merge: true });
  batch.set(ref, { ...data, uid: u.uid, createdAt: store.serverTimestamp() });
  try { await batch.commit(); } catch (e) {
    if (e.code === 'permission-denied') throw new Error('No se pudo enviar. Revisa los datos o espera un poco y vuelve a intentarlo.');
    throw e;
  }
  return ref.id;
}

// ---------------------------------------------------------------- datos
const PATH_RE = /^[MmLlHhVvCcSsQqTtAaZz0-9eE.,\s+-]*$/;
/** Solo deja pasar datos de path SVG y anchos numéricos: nada de etiquetas ni atributos. */
export function clean(icon) {
  const fills = (icon.fills || []).filter((d) => typeof d === 'string' && d.length < 20000 && PATH_RE.test(d));
  const strokes = (icon.strokes || [])
    .filter((s) => s && typeof s.d === 'string' && s.d.length < 20000 && PATH_RE.test(s.d))
    .map((s) => ({ d: s.d, w: Math.min(6, Math.max(0.25, +s.w || 2)) }));
  return { fills, strokes };
}

/** SVG (texto) sencillo de un icono de la comunidad (solo su dibujo, sin estilos). */
export function iconSvg(icon, size = 24, color = 'currentColor') {
  const { fills, strokes } = clean(icon);
  const c = /^(currentColor|#[0-9a-fA-F]{3,8}|var\(--[a-z-]+\))$/.test(color) ? color : 'currentColor';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${+size}" height="${+size}" aria-hidden="true">` +
    fills.map((d) => `<path fill="${c}" d="${d}"/>`).join('') +
    strokes.map((s) => `<path fill="none" stroke="${c}" stroke-width="${s.w}" stroke-linecap="round" stroke-linejoin="round" d="${s.d}"/>`).join('') +
    '</svg>';
}

// envíos hechos desde este navegador (para "Tus envíos")
const SENT = 'yi-sent';
const sentIds = () => { try { return JSON.parse(localStorage.getItem(SENT) || '[]').filter((x) => typeof x === 'string'); } catch { return []; } };
const remember = (id) => { try { localStorage.setItem(SENT, JSON.stringify([id, ...sentIds()].slice(0, 50))); } catch {} };

export async function submit({ name, tags, category, author, icon }) {
  const { fills, strokes } = clean(icon);
  const id = await limitedWrite('icon', 'submissions', {
    name, tags, category, fills, strokes,
    author: String(author || '').trim().slice(0, 60) || 'Anónimo',
    status: 'pending',
  });
  remember(id);
  return id;
}

/** Mensaje libre (sugerencia, mejora, error...) para el admin. */
export async function sendMessage({ type, text, contact }) {
  return limitedWrite('msg', 'messages', {
    type, text: String(text).trim().slice(0, 2000), contact: String(contact || '').trim().slice(0, 120),
    page: location.pathname.slice(0, 100), status: 'new',
  });
}

const rows = (snap) => snap.docs.map((d) => ({ id: d.id, ...d.data() }));
export async function listApproved() {
  if (!enabled) return [];
  const { store, db } = await load();
  const q = store.query(store.collection(db, 'submissions'), store.where('status', '==', 'approved'), store.orderBy('createdAt', 'desc'), store.limit(500));
  return rows(await store.getDocs(q));
}
export async function listMine() {
  const ids = sentIds();
  if (!ids.length) return [];
  const { store, db } = await load();
  const docs = await Promise.all(ids.map((id) => store.getDoc(store.doc(db, 'submissions', id)).catch(() => null)));
  return docs.filter((d) => d && d.exists()).map((d) => ({ id: d.id, ...d.data() }));
}
export async function listByStatus(status, coll = 'submissions') {
  const { store, db } = await load();
  const q = store.query(store.collection(db, coll), store.where('status', '==', status), store.orderBy('createdAt', 'desc'), store.limit(200));
  return rows(await store.getDocs(q));
}
export async function review(id, changes) {
  const { store, db, A } = await load();
  await store.updateDoc(store.doc(db, 'submissions', id), {
    ...changes, reviewedAt: store.serverTimestamp(), reviewer: A.currentUser?.email || A.currentUser?.uid || '',
  });
}
export async function remove(id, coll = 'submissions') {
  const { store, db } = await load();
  await store.deleteDoc(store.doc(db, coll, id));
}
export async function setMessageStatus(id, status) {
  const { store, db } = await load();
  await store.updateDoc(store.doc(db, 'messages', id), { status });
}

// ---------------------------------------------------------------- motor de geometría (paper.js + lib de youricons)
let libReady = null;
/** Carga paper.js y la misma librería de geometría que usa el build (assets/lib). */
export function loadLib() {
  if (libReady) return libReady;
  libReady = new Promise((res, rej) => {
    if (window.paper) return res();
    const s = document.createElement('script');
    s.src = new URL('./paper-core.min.js', import.meta.url).href;
    s.onload = res;
    s.onerror = () => rej(new Error('No se pudo cargar el lector de SVG'));
    document.head.appendChild(s);
  }).then(async () => {
    const [geo, derive] = await Promise.all([import('./lib/geometry.mjs'), import('./lib/derive.mjs')]);
    return { paper: window.paper, geo, derive };
  });
  return libReady;
}

/** Datos del renderer (todos los estilos) de un icono de la comunidad. Iguales a los del paquete. */
// Siempre como icono normal (también los logos): un dibujo subido tiene trazos y debe responder al grosor y a las esquinas.
export async function styles(name, icon) {
  const { derive } = await loadLib();
  return derive.communityData(name, clean(icon), false);
}
// ---------------------------------------------------------------- fuentes de los iconos de la comunidad
// Se generan en el navegador con el mismo renderer y svg2ttf que el build. Usan los MISMOS nombres de familia
// que la librería ('YourIcons', 'YourIcons Solid'...) pero solo para sus códigos (U+F000-F8FF, unicode-range):
// así `<i class="yi yi-<nombre> yi-bubble yi-bold">` funciona igual que con cualquier icono de la librería.
export const CP_START = 0xf000;
export const CP_END = 0xf8ff;
const RANGE = 'U+F000-F8FF';
export const validCp = (cp) => Number.isInteger(cp) && cp >= CP_START && cp <= CP_END;
/** Siguiente código libre para un icono nuevo (el admin lo asigna al aprobar). */
export const nextCp = (used) => { let c = CP_START; while (used.includes(c)) c++; return c; };
const FAMILY = 'YourIcons';
const FONT_WEIGHTS = { thin: 100, light: 300, regular: 400, bold: 600, heavy: 800 };
const EMPTY = 'M0 0h0.01v0.01h-0.01z';
const cap = (v) => v[0].toUpperCase() + v.slice(1);
// todas las fuentes, igual que el paquete: outline y solid, pixel/sketch/ink/bubble por grosor, y las capas duotone y brillo
const FONT_DEFS = [
  ...['outline', 'solid', 'pixel', 'sketch', 'ink', 'bubble'].flatMap((v) => Object.entries(FONT_WEIGHTS).map(([w, css]) =>
    ({ key: v + '-' + w, family: v === 'outline' ? FAMILY : FAMILY + ' ' + cap(v), css, variant: v, weight: w }))),
  { key: 'duotone', family: FAMILY + ' Duotone', css: 400, variant: 'duotone', weight: 'regular' },
  { key: 'shine', family: FAMILY + ' Shine', css: 400, variant: 'shine', weight: 'regular' },
];
/** Fuentes que necesita un estilo (como el CSS de la librería: duotone, sombra y neón usan outline; degradado, solid; 3D, bubble). */
export function fontsFor(variant, weight) {
  const base = { duotone: 'outline', shadow: 'outline', neon: 'outline', gradient: 'solid', '3d': 'bubble' }[variant] || variant;
  const out = [FONT_DEFS.find((f) => f.key === base + '-' + weight)];
  if (variant === 'duotone') out.push(FONT_DEFS[FONT_DEFS.length - 2]);
  if (variant === 'bubble' || variant === '3d') out.push(FONT_DEFS[FONT_DEFS.length - 1]);
  return out;
}
let fontLib = null;
const loadFontLib = () => (fontLib ||= loadLib().then(async () => {
  const [nodes, svgfont, render, svg2ttf] = await Promise.all([import('./lib/nodes.mjs'), import('./lib/svgfont.mjs'), import('./render.mjs'), import('./lib/svg2ttf.mjs')]);
  return { nodesToD: nodes.nodesToD, buildSvgFont: svgfont.buildSvgFont, renderIcon: render.renderIcon, svg2ttf: svg2ttf.default };
}));
const glyphs = new Map();
async function glyph(icon, def) {
  const k = icon.name + '|' + icon.cp + '|' + def.key + '|' + (icon.data.o.length);
  if (glyphs.has(k)) return glyphs.get(k);
  const L = await loadFontLib();
  const d = icon.data;
  const g = def.variant === 'duotone' ? d.t || EMPTY
    : def.variant === 'shine' ? (typeof d.h === 'string' ? d.h : d.h?.[0]) || EMPTY
    : L.nodesToD(L.renderIcon(d, { variant: def.variant, weight: def.weight }));
  glyphs.set(k, g);
  return g;
}
/** TTF de una fuente (def) con estos iconos: [{ name, data, cp }]. */
async function ttf(icons, def) {
  const L = await loadFontLib();
  const list = [];
  for (const ic of icons) list.push({ name: ic.name, cp: ic.cp, d: await glyph(ic, def) });
  const svg = L.buildSvgFont(list, { family: def.family.replace(/ /g, '-') + '-Community' });
  return new Uint8Array(L.svg2ttf(svg, { copyright: 'youricons - MIT License', description: 'youricons community icons' }).buffer);
}
const registered = new Map(); // def.key -> { sig, face }
/** Carga en la página las fuentes de este estilo y grosor para estos iconos (modo fuente de la galería). */
export async function useFonts(icons, variant, weight) {
  if (!icons.length || typeof FontFace === 'undefined') return;
  const sig = icons.map((i) => i.name + i.cp).join();
  for (const def of fontsFor(variant, weight)) {
    const r = registered.get(def.key);
    if (r && r.sig === sig) { await r.ready; continue; }
    const entry = { sig };
    entry.ready = (async () => {
      const face = new FontFace(def.family, await ttf(icons, def), { weight: String(def.css), unicodeRange: RANGE, display: 'block' });
      await face.load();
      if (r?.face) document.fonts.delete(r.face);
      document.fonts.add(face);
      entry.face = face;
    })();
    registered.set(def.key, entry);
    await entry.ready;
  }
}
/** Reglas CSS que asignan a cada clase yi-<nombre> su carácter. */
export const fontRules = (icons) => icons.map(({ name, cp }) => {
  const c = `'\\${cp.toString(16)}'`;
  return `.yi-${name}::before, .yi-duotone.yi-${name}::after, .yi-bubble.yi-${name}::after, .yi-3d.yi-${name}::after { content: ${c}; }`;
}).join('\n');
function b64(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(s);
}
/**
 * CSS listo para usar en la web, con todas las fuentes dentro (todos los estilos y grosores).
 * Se enlaza DESPUÉS de youricons.css y los iconos funcionan con las mismas clases: <i class="yi yi-<nombre>">.
 * onProgress(hechas, total) opcional.
 */
export async function fontKit(icons, onProgress) {
  const faces = [];
  let i = 0;
  for (const def of FONT_DEFS) {
    const bytes = await ttf(icons, def);
    faces.push(`@font-face { font-family: '${def.family}'; font-style: normal; font-weight: ${def.css}; font-display: block; unicode-range: ${RANGE}; src: url(data:font/ttf;base64,${b64(bytes)}) format('truetype'); }`);
    onProgress?.(++i, FONT_DEFS.length);
    await new Promise((r) => setTimeout(r)); // deja respirar a la página
  }
  return `/* youricons: iconos de la comunidad (${icons.map((x) => x.name).join(', ')}). Enlázalo después de youricons.css. */\n${faces.join('\n')}\n${fontRules(icons)}\n`;
}
/** Un TTF suelto (un estilo y grosor) para apps: Flutter, Android, iOS, React Native. */
export const fontFile = (icons, variant = 'outline', weight = 'regular') => ttf(icons, fontsFor(variant, weight)[0]);

/** Datos guardados por el admin al aprobar (texto JSON) -> objeto, o null si no son válidos. */
export function parseData(name, text) {
  // (los datos guardados como logo fijo, `f`, son de una versión anterior: se recalculan)
  try { const d = JSON.parse(text); return d && d.n === name && Array.isArray(d.o) && !d.f ? d : null; } catch { return null; }
}
/** Categorías de marcas (se avisa de que solo se suban logos que se puedan usar). */
export const isBrandCategory = (c) => c === 'logos' || c === 'social';

// ---------------------------------------------------------------- SVG subido -> icono 24×24
const NS = 'http://www.w3.org/2000/svg';
const SHAPES = 'path, rect, circle, ellipse, line, polyline, polygon';
const NO_PAINT = 'defs, symbol, pattern, marker, linearGradient, radialGradient, clipPath, mask';

/** Quita todo lo que no es geometría y cualquier cosa ejecutable. */
function sanitize(root, warn) {
  if (root.querySelector('text, tspan, textPath')) warn('Los textos no se incluyen: conviértelos en contornos (trazados) en tu editor.');
  if (root.querySelector('image, foreignObject')) warn('Las imágenes incrustadas no se incluyen: solo vale dibujo vectorial.');
  if (root.querySelector('[mask]')) warn('Las máscaras no se aplican: si algo sale de más, une o resta las formas en tu editor.');
  root.querySelectorAll('script, foreignObject, image, text, filter, animate, animateTransform, animateMotion, set, iframe, video, audio, metadata, title, desc')
    .forEach((n) => n.remove());
  root.querySelectorAll('a, switch').forEach((n) => n.replaceWith(...n.childNodes));
  for (const el of [root, ...root.querySelectorAll('*')]) {
    for (const a of [...el.attributes]) {
      const n = a.name.toLowerCase();
      if (n.startsWith('on') || n === 'mask' || n === 'filter' ||
        ((n === 'href' || n === 'xlink:href') && !a.value.trim().startsWith('#'))) el.removeAttribute(a.name);
    }
  }
}

/** Sustituye cada <use> por una copia de lo que referencia (iconos exportados de Figma, sprites...). */
function inlineUses(doc, svg) {
  for (let pass = 0; pass < 6; pass++) {
    const uses = [...svg.querySelectorAll('use')];
    if (!uses.length) return;
    for (const u of uses) {
      const href = (u.getAttribute('href') || u.getAttribute('xlink:href') || '').trim();
      const target = href.startsWith('#') ? doc.getElementById(href.slice(1)) : null;
      const g = doc.createElementNS(NS, 'g');
      for (const a of u.attributes) if (!['href', 'xlink:href', 'x', 'y', 'width', 'height', 'transform'].includes(a.name)) g.setAttribute(a.name, a.value);
      const x = parseFloat(u.getAttribute('x')) || 0, y = parseFloat(u.getAttribute('y')) || 0;
      g.setAttribute('transform', `${u.getAttribute('transform') || ''} translate(${x} ${y})`);
      if (target && !target.contains(u)) {
        let c = target.cloneNode(true);
        c.removeAttribute('id');
        if (c.localName === 'symbol' || c.localName === 'svg') {
          const inner = doc.createElementNS(NS, 'g');
          const vb = (c.getAttribute('viewBox') || '').split(/[\s,]+/).map(Number);
          const w = parseFloat(u.getAttribute('width')), h = parseFloat(u.getAttribute('height'));
          if (vb.length === 4 && w && h && vb[2] > 0 && vb[3] > 0) {
            const k = Math.min(w / vb[2], h / vb[3]);
            inner.setAttribute('transform', `translate(${(w - vb[2] * k) / 2} ${(h - vb[3] * k) / 2}) scale(${k}) translate(${-vb[0]} ${-vb[1]})`);
          }
          inner.append(...c.childNodes);
          c = inner;
        }
        g.append(c);
      }
      u.replaceWith(g);
    }
  }
}

/**
 * Carga el SVG en un iframe aislado (sin scripts) para que el navegador calcule los estilos finales de cada forma
 * (clases CSS de <style>, herencia de grupos, currentColor...) y los escribe como atributos simples.
 */
async function resolveStyles(xml, warn) {
  const frame = document.createElement('iframe');
  frame.setAttribute('sandbox', 'allow-same-origin');
  frame.setAttribute('aria-hidden', 'true');
  frame.style.cssText = 'position:fixed;left:-10000px;top:0;width:300px;height:300px;border:0;visibility:hidden';
  const loaded = new Promise((r) => { frame.onload = r; });
  frame.srcdoc = '<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0;color:#000">' + xml + '</body></html>';
  document.body.appendChild(frame);
  try {
    await loaded;
    const doc = frame.contentDocument, win = frame.contentWindow;
    const svg = doc.querySelector('svg');
    if (!svg) throw new Error('No es un SVG válido.');
    inlineUses(doc, svg);
    let dashed = false;
    for (const el of [...svg.querySelectorAll('*')]) {
      if (!el.isConnected || el.closest(NO_PAINT)) continue;
      const cs = win.getComputedStyle(el);
      if (cs.display === 'none') { el.remove(); continue; }
      if (el.matches(SHAPES)) {
        if (cs.visibility === 'hidden' || cs.visibility === 'collapse') { el.remove(); continue; }
        const paint = (v) => (v.startsWith('url(') ? (/\)\s*(none|transparent)\s*$/.test(v) ? 'none' : '#000000') : v);
        el.setAttribute('fill', paint(cs.fill));
        el.setAttribute('fill-opacity', cs.fillOpacity);
        el.setAttribute('fill-rule', cs.fillRule);
        el.setAttribute('stroke', paint(cs.stroke));
        el.setAttribute('stroke-opacity', cs.strokeOpacity);
        el.setAttribute('stroke-width', String(parseFloat(cs.strokeWidth) || 0));
        if (cs.strokeDasharray && cs.strokeDasharray !== 'none') dashed = true;
      }
      if (cs.opacity !== '1') el.setAttribute('opacity', cs.opacity);
      el.removeAttribute('style');
      el.removeAttribute('class');
    }
    if (dashed) warn('Los trazos discontinuos salen como línea continua.');
    svg.querySelectorAll('style').forEach((n) => n.remove());
    svg.removeAttribute('style');
    svg.removeAttribute('class');
    return new XMLSerializer().serializeToString(svg);
  } finally {
    frame.remove();
  }
}

const isWhite = (c) => c && c.red > 0.94 && c.green > 0.94 && c.blue > 0.94;
const visibleColor = (c) => c && c.alpha > 0.05;

/**
 * Lee un SVG y devuelve { warnings, hasStrokes, weight(fit), build({ fit, weight }) }.
 * build() da { fills, strokes, warnings } en la cuadrícula de 24:
 *  - fit: ajusta el dibujo al cuadro (2 px de margen, como la librería) en vez de usar el viewBox tal cual
 *  - weight: grosor del trazo más habitual en la cuadrícula de 24 (2 = el normal de youricons); los demás
 *    trazos van en proporción. Sin weight se queda el grosor original.
 * Las partes blancas se tratan como "goma": recortan lo que hay debajo (como se ve en pantalla).
 */
export async function readSvg(text) {
  if (text.length > 400000) throw new Error('El SVG es demasiado grande (máx. 400 KB).');
  const doc = new DOMParser().parseFromString(text, 'image/svg+xml');
  const root = doc.documentElement;
  if (!root || root.localName !== 'svg' || doc.querySelector('parsererror')) throw new Error('No es un SVG válido.');
  const warnings = new Set();
  const warn = (m) => warnings.add(m);
  sanitize(root, warn);

  let vb = (root.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(Number);
  if (vb.length !== 4 || vb.some((n) => !isFinite(n)) || vb[2] <= 0 || vb[3] <= 0) {
    const w = parseFloat(root.getAttribute('width')) || 24, h = parseFloat(root.getAttribute('height')) || 24;
    vb = [0, 0, w, h];
  }
  const xml = await resolveStyles(new XMLSerializer().serializeToString(root), warn);
  const { paper, geo } = await loadLib();

  // geometría en coordenadas del SVG, en orden de pintado
  const item = paper.project.importSVG(xml, { expandShapes: true, insert: false, applyMatrix: true });
  const pieces = [];
  const inClip = (it) => { for (let p = it; p; p = p.parent) if (p.clipMask) return true; return false; };
  const items = item.getItems({ match: (it) => (it instanceof paper.Path || it instanceof paper.CompoundPath) && !(it.parent instanceof paper.CompoundPath) });
  for (const p of items) {
    if (inClip(p)) continue;
    let op = 1, vis = true;
    for (let a = p; a; a = a.parent) { op *= a.opacity; vis = vis && a.visible; }
    if (!vis || op < 0.05) continue;
    const g = p.clone({ insert: false });
    if (p.parent) g.transform(p.parent.globalMatrix);
    // recortes (clip-path) de los grupos que lo contienen; el del propio <svg> (viewBox) no cuenta
    const clips = [];
    for (let a = p.parent; a && a !== item; a = a.parent) {
      const m = a.clipped && a.children.find((k) => k.clipMask);
      if (m) { const c = m instanceof paper.Shape ? m.toPath(false) : m.clone({ insert: false }); c.transform(a.globalMatrix); clips.push(c); }
    }
    if (visibleColor(p.fillColor)) {
      if (p.fillRule === 'evenodd' && g.children && g.children.length > 1) {
        // evenodd -> nonzero: cada subpath se orienta según cuántos otros lo contienen (par = relleno, impar = hueco)
        const kids = g.children.slice();
        const depth = kids.map((k) => kids.filter((o) => o !== k && Math.abs(o.area) > Math.abs(k.area) && o.contains(k.getPointAt(k.length / 3))).length);
        for (let i = 0; i < kids.length; i++) if ((kids[i].area > 0) !== (depth[i] % 2 === 0)) kids[i].reverse();
      }
      pieces.push({ kind: isWhite(p.fillColor) ? 'erase' : 'fill', item: g, clips });
    }
    if (visibleColor(p.strokeColor) && p.strokeWidth > 0) {
      const m = p.parent ? p.parent.globalMatrix : new paper.Matrix();
      const scale = Math.sqrt(Math.abs(m.a * m.d - m.b * m.c));
      pieces.push({ kind: isWhite(p.strokeColor) ? 'eraseStroke' : 'stroke', item: g, w: p.strokeWidth * scale, clips });
    }
  }
  if (!pieces.some((x) => x.kind === 'fill' || x.kind === 'stroke')) throw new Error('No se encontraron formas en el SVG (¿todo es blanco o texto?).');
  if (pieces.some((x) => x.kind.startsWith('erase'))) warn('Las partes blancas se han convertido en huecos (los iconos son de un solo color).');

  const strokeWs = pieces.filter((x) => x.kind === 'stroke' || x.kind === 'eraseStroke').map((x) => x.w).sort((a, b) => a - b);
  const median = strokeWs.length ? strokeWs[Math.floor(strokeWs.length / 2)] : 0;
  const shapeBounds = () => pieces.filter((x) => x.kind === 'fill' || x.kind === 'stroke').reduce((b, x) => (b ? b.unite(x.item.bounds) : x.item.bounds), null);
  /** Escala del SVG a la cuadrícula: con fit, el dibujo (más el trazo final) ocupa 20 px. */
  const scaleFor = (fit, weight) => {
    if (!fit) return 24 / Math.max(vb[2], vb[3]);
    const b = shapeBounds(), size = Math.max(b.width, b.height, 1e-6);
    const maxSrc = strokeWs.length ? strokeWs[strokeWs.length - 1] : 0;
    // el trazo sobresale medio ancho por cada lado: se reserva su sitio
    if (weight && median) return (20 - Math.min(4, (weight * maxSrc) / median)) / size;
    return 20 / (size + maxSrc);
  };
  /** Grosor original del trazo más habitual, ya en la cuadrícula de 24. */
  const weightOf = (fit) => (median ? Math.round(median * scaleFor(fit, 0) * 100) / 100 : 0);

  const build = ({ fit = true, weight = 0 } = {}) => {
    const norm = weight > 0 && median > 0;
    // escala y desplazamiento a la cuadrícula de 24
    const k = scaleFor(fit, norm ? weight : 0);
    let tx, ty;
    if (fit) { const b = shapeBounds(); tx = 12 - (b.x + b.width / 2) * k; ty = 12 - (b.y + b.height / 2) * k; }
    else { tx = -vb[0] * k + (24 - vb[2] * k) / 2; ty = -vb[1] * k + (24 - vb[3] * k) / 2; }
    const M = new paper.Matrix(k, 0, 0, k, tx, ty);
    const W = (w) => Math.round(Math.min(4, Math.max(0.5, norm ? (weight * w) / median : w * k)) * 100) / 100;
    const area = (it) => Math.abs(it.area || 0);
    const opts = { insert: false };

    const fills = [], strokes = [];
    const outline = (it, w) => geo.strokeToOutline(it.pathData, w, 'round');
    const clipTo = (it, clips) => clips.reduce((acc, c) => acc.intersect(c, opts), it);
    for (const x of pieces) {
      const g = x.item.clone({ insert: false }); g.transform(M);
      const clips = x.clips.map((c) => { const cc = c.clone({ insert: false }); cc.transform(M); return cc; });
      if (x.kind === 'fill') { fills.push(clips.length ? clipTo(g, clips) : g); continue; }
      if (x.kind === 'stroke') {
        const w = W(x.w);
        if (clips.length) {
          // un trazo recortado solo pasa a relleno si el recorte de verdad lo corta
          const o = outline(g, w), oc = clipTo(o, clips);
          if (area(o) - area(oc) > 0.05) { fills.push(oc); continue; }
        }
        strokes.push({ item: g, w });
        continue;
      }
      // goma (blanco): resta lo que hay debajo
      let E = x.kind === 'erase' ? g : outline(g, W(x.w));
      if (clips.length) E = clipTo(E, clips);
      const eb = E.bounds;
      for (let i = 0; i < fills.length; i++) if (fills[i].bounds.intersects(eb)) fills[i] = fills[i].subtract(E, opts);
      for (let i = strokes.length - 1; i >= 0; i--) {
        const s = strokes[i];
        if (!s.item.bounds.expand(s.w).intersects(eb)) continue;
        const o = outline(s.item, s.w), cut = o.subtract(E, opts);
        if (area(o) - area(cut) > 0.05) { strokes.splice(i, 1); fills.push(cut); }
      }
    }
    const d = (it) => it.getPathData(null, 2);
    const out = clean({
      fills: fills.filter((f) => area(f) > 0.02).map(d).filter(Boolean),
      strokes: strokes.map((s) => ({ d: d(s.item), w: s.w })).filter((s) => s.d),
    });
    const w = [...warnings];
    if (!out.fills.length && !out.strokes.length) throw new Error('No quedó ninguna forma visible.');
    if (out.fills.length + out.strokes.length > 60) throw new Error('Demasiadas formas (máx. 60). Une las formas en tu editor.');
    if (!fit) {
      const all = [...fills, ...strokes.map((s) => s.item)].reduce((b, it) => (b ? b.unite(it.bounds) : it.bounds), null);
      if (all && (all.left < -0.2 || all.top < -0.2 || all.right > 24.2 || all.bottom > 24.2)) w.push('Parte del dibujo se sale del cuadro: activa «Ajustar al cuadro».');
    }
    return { ...out, warnings: w };
  };
  return { warnings: [...warnings], hasStrokes: pieces.some((x) => x.kind === 'stroke'), weight: weightOf, build };
}

/** Nombre de archivo -> nombre en kebab-case. */
export const toName = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\.svg$/, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);

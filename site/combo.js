// Buscador de categorías (combobox con lista filtrable). Lo usan la galería, el formulario de subida y el admin.

/** Nombre en español e icono de cada categoría. */
export const CAT_LABELS = {
  interface: ['Interfaz', 'settings'], arrows: ['Flechas', 'arrow-right'], media: ['Multimedia', 'play'],
  communication: ['Comunicación', 'message'], files: ['Archivos', 'folder'], devices: ['Dispositivos', 'smartphone'],
  commerce: ['Comercio', 'shopping-cart'], weather: ['Clima', 'cloud-sun'], development: ['Desarrollo', 'code'],
  objects: ['Objetos', 'lightbulb'], health: ['Salud', 'heart-pulse'], nature: ['Naturaleza', 'leaf'],
  text: ['Texto', 'type'], charts: ['Gráficos', 'bar-chart'], travel: ['Viajes', 'map'], time: ['Tiempo', 'clock'],
  food: ['Comida', 'utensils'], education: ['Educación', 'graduation-cap'], security: ['Seguridad', 'shield'],
  sports: ['Deportes', 'dumbbell'], layout: ['Diseño', 'layout'], people: ['Personas', 'users'],
  social: ['Redes sociales', 'instagram'], math: ['Matemáticas', 'sigma'], shapes: ['Formas', 'hexagon'],
  household: ['Hogar', 'sofa'], finance: ['Finanzas', 'piggy-bank'], logos: ['Logos', 'github'],
  editing: ['Edición', 'pen-tool'], emoji: ['Emoji', 'face-happy'], accessibility: ['Accesibilidad', 'accessibility-circle'],
  music: ['Música', 'music-note'], connectivity: ['Conectividad', 'wifi'], business: ['Negocios', 'briefcase'],
  transport: ['Transporte', 'bus'], buildings: ['Edificios', 'skyscraper'], animals: ['Animales', 'cat'],
  science: ['Ciencia', 'test-tube'], space: ['Espacio', 'planet'], tools: ['Herramientas', 'screwdriver'],
  clothing: ['Ropa', 'tshirt'], games: ['Juegos', 'dices'], celebration: ['Celebraciones', 'party-popper'],
  community: ['Comunidad', 'users'],
};

export const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/**
 * input: el <input>; list: el <ul class="listbox"> (con id); items(): [{ key, label, icon, count? }];
 * current(): la clave elegida; onPick(item).
 * Al abrir sin filtro se marca y se muestra la categoría elegida; al escribir se filtra.
 */
export function combo({ input, list, items, current, onPick }) {
  let options = [], active = -1;
  const label = () => items().find((c) => c.key === current())?.label || '';
  function mark() {
    list.querySelectorAll('li[role=option]').forEach((li, k) => li.setAttribute('aria-selected', k === active));
    if (active < 0) { input.removeAttribute('aria-activedescendant'); return; }
    const li = list.querySelector(`[data-i="${active}"]`);
    if (li) list.scrollTop = Math.max(0, li.offsetTop - (list.clientHeight - li.offsetHeight) / 2);
    input.setAttribute('aria-activedescendant', `${list.id}-${active}`);
  }
  function open(filter = '') {
    const f = norm(filter.trim());
    options = items().filter((c) => !f || norm(c.label).includes(f) || c.key.includes(f));
    const cur = f ? -1 : options.findIndex((c) => c.key === current());
    active = cur >= 0 ? cur : options.length ? 0 : -1;
    list.innerHTML = options.length
      ? options.map((c, i) => `<li role="option" id="${list.id}-${i}" data-i="${i}" class="${c.key === current() ? 'current' : ''}">` +
          `<i class="yi yi-${c.icon}"></i><span>${esc(c.label)}</span>${c.count != null ? `<span class="c">${c.count}</span>` : ''}</li>`).join('')
      : '<li class="none">Ninguna categoría coincide</li>';
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    mark();
  }
  function close() { list.hidden = true; input.setAttribute('aria-expanded', 'false'); input.value = label(); }
  function move(i) { if (!options.length) return; active = (i + options.length) % options.length; mark(); }
  function choose(i) { if (i < 0 || !options[i]) return; onPick(options[i]); close(); input.blur(); }
  input.setAttribute('role', 'combobox');
  input.setAttribute('aria-autocomplete', 'list');
  input.setAttribute('aria-controls', list.id);
  input.setAttribute('autocomplete', 'off');
  // al enfocar se ve la elegida y se puede escribir encima para buscar otra
  input.addEventListener('focus', () => { open(); input.select(); });
  input.addEventListener('click', () => { if (list.hidden) open(); });
  input.addEventListener('input', () => open(input.value));
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); list.hidden ? open() : move(active + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(active - 1); }
    else if (e.key === 'Enter') { e.preventDefault(); choose(active); }
    else if (e.key === 'Escape' && !list.hidden) { e.preventDefault(); e.stopPropagation(); close(); input.blur(); }
  });
  input.addEventListener('blur', () => setTimeout(close, 120));
  list.addEventListener('mousedown', (e) => { e.preventDefault(); const li = e.target.closest('li[role=option]'); if (li) choose(+li.dataset.i); });
  return { sync: () => { input.value = label(); } };
}

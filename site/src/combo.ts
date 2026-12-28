import type { Category } from "./categories.ts";
import { escapeHtml, normalize, ui } from "./dom.ts";
import { t } from "./i18n.ts";

export type ComboItem = Category & { count?: number };

type ComboOptions = {
    input: HTMLInputElement;
    /** El <ul class="listbox">, con id. */
    list: HTMLElement;
    items: () => ComboItem[];
    current: () => string;
    onPick: (item: ComboItem) => void;
};

/** Buscador de categorías: al abrirse muestra la elegida y al escribir filtra. */
export const setupCombo = ({ input, list, items, current, onPick }: ComboOptions) => {
    let options: ComboItem[] = [];
    let active = -1;

    const sync = () => { input.value = items().find(({ id }) => id === current())?.label ?? ""; };
    const mark = () => {
        list.querySelectorAll("li[role=option]").forEach((item, i) => item.setAttribute("aria-selected", String(i === active)));
        const item = list.querySelector<HTMLElement>(`[data-i="${active}"]`);
        if (!item) {
            input.removeAttribute("aria-activedescendant");
            return;
        }
        list.scrollTop = item.offsetTop - (list.clientHeight - item.offsetHeight) / 2;
        input.setAttribute("aria-activedescendant", item.id);
    };
    const open = (filter = "") => {
        const query = normalize(filter.trim());
        options = items().filter(({ id, label }) => normalize(label).includes(query) || id.includes(query));
        const selected = query ? -1 : options.findIndex(({ id }) => id === current());
        active = selected >= 0 ? selected : options.length ? 0 : -1;
        list.innerHTML = options.map(({ id, label, icon, count }, i) =>
            `<li role="option" id="${list.id}-${i}" data-i="${i}" class="${id === current() ? "current" : ""}">${ui(icon)}` +
            `<span>${escapeHtml(label)}</span>${count === undefined ? "" : `<span class="c">${count}</span>`}</li>`).join("") ||
            `<li class="none">${t("Ninguna categoría coincide")}</li>`;
        list.hidden = false;
        input.setAttribute("aria-expanded", "true");
        mark();
    };
    const close = () => {
        list.hidden = true;
        input.setAttribute("aria-expanded", "false");
        sync();
    };
    const move = (step: number) => {
        if (!options.length) return;
        active = (active + step + options.length) % options.length;
        mark();
    };
    const choose = (index: number) => {
        if (!options[index]) return;
        onPick(options[index]);
        close();
        input.blur();
    };

    input.setAttribute("role", "combobox");
    input.setAttribute("aria-autocomplete", "list");
    input.setAttribute("aria-controls", list.id);
    input.setAttribute("autocomplete", "off");
    input.addEventListener("focus", () => { open(); input.select(); });
    input.addEventListener("click", () => { if (list.hidden) open(); });
    input.addEventListener("input", () => open(input.value));
    input.addEventListener("blur", close);
    input.addEventListener("keydown", (event) => {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            if (list.hidden) open();
            else move(event.key === "ArrowDown" ? 1 : -1);
        } else if (event.key === "Enter") {
            event.preventDefault();
            choose(active);
        } else if (event.key === "Escape" && !list.hidden) {
            event.preventDefault();
            event.stopPropagation();
            close();
            input.blur();
        }
    });
    // mousedown, para elegir antes de que el campo pierda el foco
    list.addEventListener("mousedown", (event) => {
        event.preventDefault();
        const item = (event.target as Element).closest<HTMLElement>("li[role=option]");
        if (item) choose(Number(item.dataset.i));
    });
    return { sync };
};

import type { Animation, Corners, Flip, Mode, Variant, Weight } from "youricons";
import { countCategories, drawEntry, drawName, entries, findEntry, type Entry } from "./catalog.ts";
import { getCategoryLabel } from "./categories.ts";
import { setupCombo } from "./combo.ts";
import { $, copy, escapeHtml, formatCode, normalize, paintRange, setupDialog, ui } from "./dom.ts";
import { t } from "./i18n.ts";
import { ANIMATIONS, CORNERS, FLIPS, previewColor, ROTATIONS, TWO_COLORS, VARIANTS, WEIGHTS } from "./options.ts";
import { getFontHelp, getFontSnippets, getSnippets } from "./snippets.ts";

const state = {
    query: "",
    category: "",
    mode: "svg" as Mode,
    size: 32,
    color: "",
    secondaryColor: "",
    variant: "outline" as Variant,
    weight: "regular" as Weight,
    corners: "round" as Corners,
    rotate: 0,
    flip: "" as Flip | "",
    animate: "" as Animation | "",
};
/** El primer bloque de la galería; "Ver más" añade otros dos. */
const PAGE = 120;
let shown = PAGE;

const usesTwoColors = () => TWO_COLORS.includes(state.variant);
const getStyle = () => ({
    variant: state.variant,
    weight: state.weight,
    corners: state.corners,
    secondaryColor: (usesTwoColors() && state.secondaryColor) || undefined,
    rotate: state.rotate || undefined,
    flip: state.flip || undefined,
    animate: state.animate || undefined,
});
/** En las fuentes solo están los iconos de la librería: los de la comunidad se dibujan siempre como SVG. */
const isFont = ({ icon }: Entry) => state.mode === "font" && !icon;
const draw = (entry: Entry, size: number) => isFont(entry)
    ? drawName(entry.name, { size, ...getStyle(), mode: "font" })
    : drawEntry(entry, { size, ...getStyle() });

const drawCell = (entry: Entry) => {
    const { name, author } = entry;
    const title = author ? `${name} · ${t("comunidad, por {author}", { author })}` : name;
    return `<button class="cell${author ? " community" : ""}" type="button" data-name="${name}" title="${escapeHtml(title)}">` +
        `${author ? `<span class="tagc"></span>` : ""}${draw(entry, state.size)}<span class="n">${name}</span></button>`;
};

const onChange: (() => void)[] = [];
/** Avisa cuando cambian las opciones de la galería. */
export const onOptionsChange = (callback: () => void) => {
    onChange.push(callback);
    callback();
};

const render = (keepPage = false) => {
    const query = normalize(state.query.trim());
    const results = entries.filter(({ categories, search }) =>
        (!state.category || categories.includes(state.category)) && search.includes(query));
    if (!keepPage) shown = PAGE;

    $("grid").innerHTML = results.slice(0, shown).map(drawCell).join("");
    $("more").hidden = results.length <= shown;
    $("more-btn").textContent = t("Ver más ({count})", { count: results.length - shown });
    $("empty").hidden = results.length > 0;
    $("count").innerHTML = t("{count} de {total} iconos", { count: results.length, total: entries.length }) + (state.category
        ? ` <span class="chip">${getCategoryLabel(state.category)}<button id="chip-x" aria-label="${t("Quitar filtro")}">${ui("x")}</button></span>`
        : "");
    onChange.forEach((callback) => callback());
};

// Categoría

const categoryInput = $<HTMLInputElement>("cat");
const categoryCombo = setupCombo({
    input: categoryInput,
    list: $("cat-list"),
    current: () => state.category,
    items: () => [{ id: "", label: t("Todas las categorías"), icon: "grid", count: entries.length }, ...countCategories()],
    onPick: ({ id }) => setCategory(id),
});
const syncCategory = () => {
    categoryCombo.sync();
    if (!state.category) categoryInput.value = "";
};
function setCategory(id: string) {
    state.category = id;
    syncCategory();
    $("cat-clear").hidden = !id;
    $("cat-toggle").hidden = Boolean(id);
    render();
}

// Estilo

const styleButton = $("style-btn");
const styleMenu = $("style-menu");
const toggleMenu = (isOpen: boolean) => {
    styleMenu.hidden = !isOpen;
    styleButton.setAttribute("aria-expanded", String(isOpen));
};
const paintStyle = () => {
    const heart = (variant: Variant, size: number) => drawName("heart", { variant, size, color: previewColor(variant) });
    const { id, label } = VARIANTS.find((variant) => variant.id === state.variant)!;
    styleButton.innerHTML = `${heart(id, 18)}<span>${label}</span>${ui("chevron-down", "chev")}`;
    styleMenu.innerHTML = VARIANTS.map((variant) => {
        const isActive = variant.id === state.variant;
        return `<li role="option" data-id="${variant.id}" aria-selected="${isActive}" class="${isActive ? "active" : ""}">` +
            `<span class="ck">${isActive ? ui("check") : ""}</span><span class="prev">${heart(variant.id, 24)}</span>` +
            `<span><span class="name st-${variant.id}">${variant.label}</span><small>${variant.hint}</small></span></li>`;
    }).join("");
};
const paintSecondColor = () => {
    const group = $("color2-group");
    const styles = VARIANTS.filter(({ id }) => TWO_COLORS.includes(id)).map(({ label }) => label).join(", ");
    group.classList.toggle("disabled", !usesTwoColors());
    group.title = usesTwoColors() ? "" : t("Solo cambia los estilos {styles}.", { styles });
    group.querySelectorAll<HTMLButtonElement | HTMLInputElement>("button, input").forEach((control) => {
        control.disabled = !usesTwoColors();
    });
};
export const setVariant = (variant: Variant) => {
    state.variant = variant;
    paintStyle();
    paintSecondColor();
    render(true);
};

// Barra de herramientas

/** Una fila de colores, con el último para elegir cualquiera. */
const setupSwatches = (id: string, customId: string, pick: (color: string) => void) => {
    const swatches = [...$(id).querySelectorAll<HTMLElement>(".sw")];
    const select = (color: string, swatch: HTMLElement) => {
        swatches.forEach((other) => other.setAttribute("aria-pressed", String(other === swatch)));
        pick(color);
    };
    swatches.forEach((swatch) => {
        const color = swatch.dataset.c;
        if (color !== undefined) swatch.addEventListener("click", () => select(color, swatch));
    });
    const custom = $<HTMLInputElement>(customId);
    custom.addEventListener("input", () => {
        const swatch = custom.closest<HTMLElement>(".sw")!;
        swatch.style.background = custom.value;
        select(custom.value, swatch);
    });
};

const setupTools = () => {
    const setupSteps = <T>(id: string, steps: { id: T; label: string }[], pick: (step: T) => void) => {
        const range = $<HTMLInputElement>(id);
        const paint = () => {
            const step = steps[Number(range.value)];
            $(`${id}-val`).textContent = step.label;
            pick(step.id);
            paintRange(range);
        };
        paint();
        range.addEventListener("input", () => { paint(); render(true); });
    };
    setupSteps("weight", WEIGHTS, (weight) => { state.weight = weight; });
    setupSteps("corners", CORNERS, (corners) => { state.corners = corners; });
    $("corner-a").innerHTML = drawName("square", { size: 16, corners: "sharp" });
    $("corner-b").innerHTML = drawName("square", { size: 16, corners: "rounder" });

    const setupSelect = <T extends string | number>(id: string, options: { id: T; label: string }[], pick: (option: T) => void) => {
        const select = $<HTMLSelectElement>(id);
        select.append(...options.map(({ label }) => new Option(label)));
        select.addEventListener("change", () => {
            pick(options[select.selectedIndex].id);
            render(true);
        });
    };
    setupSelect("rotate", ROTATIONS, (rotate) => { state.rotate = rotate; });
    setupSelect("flip", FLIPS, (flip) => { state.flip = flip; });
    setupSelect("animate", ANIMATIONS, (animate) => { state.animate = animate; });

    const size = $<HTMLInputElement>("size");
    paintRange(size);
    size.addEventListener("input", () => {
        state.size = Number(size.value);
        $("size-val").textContent = `${size.value}px`;
        paintRange(size);
        render(true);
    });

    const search = $<HTMLInputElement>("q");
    const setQuery = (query: string) => {
        state.query = query;
        $("q-clear").hidden = !query;
        $("q-kbd").hidden = Boolean(query);
        render();
    };
    search.addEventListener("input", () => setQuery(search.value));
    $("q-clear").addEventListener("click", () => {
        search.value = "";
        setQuery("");
        search.focus();
    });

    setupSwatches("swatches", "color", (color) => {
        state.color = color;
        if (color) document.documentElement.style.setProperty("--icon", color);
        else document.documentElement.style.removeProperty("--icon");
        onChange.forEach((callback) => callback());
    });
    setupSwatches("swatches2", "color2", (color) => {
        state.secondaryColor = color;
        render(true);
    });

    const setMode = (mode: Mode) => {
        // La hoja de estilos solo se descarga si alguien prueba la fuente
        if (mode === "font" && !$("font-css")) {
            const link = Object.assign(document.createElement("link"), { id: "font-css", rel: "stylesheet", href: "/fonts/font.css" });
            document.head.append(link);
        }
        state.mode = mode;
        $("m-svg").setAttribute("aria-pressed", String(mode === "svg"));
        $("m-font").setAttribute("aria-pressed", String(mode === "font"));
        render(true);
    };
    $("m-svg").addEventListener("click", () => setMode("svg"));
    $("m-font").addEventListener("click", () => setMode("font"));
};

// Detalle de un icono

const dialog = $<HTMLDialogElement>("dlg");
let selected: Entry | undefined;
let tab = "React";
let downloadUrl = "";

const paintTabs = () => {
    if (!selected) return;
    const options = { ...getStyle(), color: state.color || undefined };
    const snippets = isFont(selected) ? getFontSnippets(selected, options) : getSnippets(selected, options);
    // No todas las pestañas están en los dos modos, ni con un icono de la comunidad
    const shown = Object.hasOwn(snippets, tab) ? tab : "React";
    $("d-tabs").innerHTML = Object.keys(snippets)
        .map((name) => `<button role="tab" aria-selected="${name === shown}" data-tab="${name}">${name}</button>`).join("");
    $("d-code").textContent = snippets[shown];
    $("d-font").hidden = !isFont(selected);
    if (isFont(selected)) $("d-font").innerHTML = formatCode(getFontHelp(shown));
};

/** El código que sale primero al abrir un icono. */
export const showPlatform = (name: string) => { tab = name; };

const getSvg = (entry: Entry, color?: string) =>
    drawEntry(entry, { size: 24, ...getStyle(), color: state.color || color });

const openIcon = (name: string) => {
    selected = findEntry(name);
    if (!selected) return;
    const { categories, tags, author, icon } = selected;
    $("d-prev").innerHTML = draw(selected, 56);
    $("d-name").textContent = name;
    $("d-meta").textContent = [
        author && t("comunidad, por {author}", { author }),
        categories.filter((id) => id !== "community").map(getCategoryLabel).join(", "),
        tags.join(", "),
    ].filter(Boolean).join(" · ");
    $("d-note").hidden = !icon;
    URL.revokeObjectURL(downloadUrl);
    downloadUrl = URL.createObjectURL(new Blob([getSvg(selected, "#000")], { type: "image/svg+xml" }));
    Object.assign($("d-dl"), { href: downloadUrl, download: `${name}.svg` });
    paintTabs();
    dialog.showModal();
};

const setupDetail = () => {
    setupDialog(dialog, $("d-close"));
    $("grid").addEventListener("click", (event) => {
        const cell = (event.target as Element).closest<HTMLElement>(".cell");
        if (cell) openIcon(cell.dataset.name!);
    });
    $("d-tabs").addEventListener("click", (event) => {
        const button = (event.target as Element).closest<HTMLElement>("button");
        if (!button) return;
        tab = button.dataset.tab!;
        paintTabs();
    });
    $("d-copy").addEventListener("click", () => copy($("d-code").textContent!, $("d-copy")));
    $("d-copysvg").addEventListener("click", () => { if (selected) copy(getSvg(selected), $("d-copysvg")); });
};

/** Vuelve a pintar tras cargar los iconos de la comunidad. */
export const refreshGallery = () => {
    if (document.activeElement !== categoryInput) syncCategory();
    render(true);
};

export const setupGallery = () => {
    $("cat-clear").addEventListener("click", () => setCategory(""));
    $("cat-toggle").addEventListener("click", () => categoryInput.focus());
    $("more-btn").addEventListener("click", () => {
        shown += PAGE * 2;
        render(true);
    });

    paintStyle();
    paintSecondColor();
    styleButton.addEventListener("click", (event) => {
        event.stopPropagation();
        toggleMenu(Boolean(styleMenu.hidden));
    });
    styleMenu.addEventListener("click", (event) => {
        const item = (event.target as Element).closest<HTMLElement>("li");
        if (item) setVariant(item.dataset.id as Variant);
    });
    document.addEventListener("click", () => toggleMenu(false));
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") toggleMenu(false);
        const isTyping = /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName ?? "");
        if (event.key === "/" && !isTyping && !document.querySelector("dialog[open]")) {
            event.preventDefault();
            $("q").focus();
        }
    });
    // Una línea debajo de la barra cuando se queda pegada arriba
    new IntersectionObserver(
        ([{ intersectionRatio }]) => $("gallery-bar").classList.toggle("stuck", intersectionRatio < 1),
        { rootMargin: "-65px 0px 0px 0px", threshold: [1] },
    ).observe($("gallery-bar"));

    setupTools();
    setupDetail();
    render();
};

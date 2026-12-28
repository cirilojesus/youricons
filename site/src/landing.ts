import { iconNames, type IconName, type Variant } from "youricons";
import { countCategories, drawName } from "./catalog.ts";
import { $, copy, storage, ui } from "./dom.ts";
import { setVariant } from "./gallery.ts";
import { PLATFORMS, setupGuide } from "./guide.ts";
import { t } from "./i18n.ts";
import { previewColor, VARIANTS } from "./options.ts";

const setupStats = () => {
    $("stats").innerHTML = [
        [iconNames.length, t("iconos")],
        [VARIANTS.length, t("estilos")],
        [countCategories().length, t("categorías")],
        [PLATFORMS.length, t("plataformas")],
    ].map(([value, label]) => `<div><b>${value}</b><span>${label}</span></div>`).join("");
};

// La muestra de arriba: cada poco, tres iconos cambian de estilo

const SHOWN: IconName[] = ["heart", "star", "home", "bell", "camera", "rocket", "music", "sun", "cloud", "gift", "shopping-cart", "message"];
const STYLES: Variant[] = ["3d", "outline", "bubble", "duotone", "gradient", "solid", "neon", "pixel", "sketch", "shadow", "ink", "3d"];
const COLORS = ["var(--text)", "var(--accent)", "#6D5BD0"];

const setupShowcase = () => {
    let round = 0;
    const getVariant = (i: number) => STYLES[(i + round) % STYLES.length];
    const drawTile = (i: number) => drawName(SHOWN[i], { size: 44, variant: getVariant(i), color: COLORS[i % 3] });
    $("showcase").innerHTML = SHOWN.map((_, i) =>
        `<div class="tile"><div class="ic">${drawTile(i)}</div><small>${getVariant(i)}</small></div>`).join("");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setInterval(() => {
        if (document.hidden) return;
        round++;
        const first = (round * 5) % SHOWN.length;
        for (const i of [first, (first + 5) % SHOWN.length, (first + 7) % SHOWN.length]) {
            const tile = $("showcase").children[i];
            const [icon, label] = tile.children;
            const [html, variant] = [drawTile(i), getVariant(i)];
            icon.classList.add("swap");
            setTimeout(() => {
                icon.innerHTML = html;
                label.textContent = variant;
                icon.classList.remove("swap");
            }, 350);
        }
    }, 2200);
};

const setupFeatures = () => {
    const features: [icon: IconName, title: string, text: string][] = [
        ["zap", t("Muy ligero"), t("Un icono en tu página ocupa 1,5 KB, y cada uno más, unos 40 bytes. Sin dependencias.")],
        ["layers", t("Igual en todas partes"), t("Las mismas opciones en React, Vue, Svelte, Angular, React Native, Expo y HTML.")],
        ["palette", t("11 estilos"), t("De outline a 3D, con 5 grosores y 4 tipos de esquina para cada icono.")],
        ["code", t("SVG o fuente"), t("Un comando genera la fuente solo con los iconos y estilos que usa tu proyecto.")],
        ["upload", t("Sube los tuyos"), t("Envía tu SVG y, al aprobarse, cualquiera podrá usarlo con todos los estilos.")],
        ["wifi-off", t("Funciona sin conexión"), t("Nada viene de un servidor externo. Con una línea, todos los iconos van dentro de tu web o app.")],
    ];
    $("features").innerHTML = features.map(([icon, title, text]) =>
        `<div class="feature"><div class="fi">${ui(icon)}</div><h3>${title}</h3><p>${text}</p></div>`).join("");
};

const setupStyles = () => {
    $("styles").innerHTML = VARIANTS.map(({ id, label, hint }) => {
        const icons = (["heart", "star", "bell"] as const).map((name) => {
            const color = previewColor(id);
            return drawName(name, { size: 34, variant: id, color: name === "star" && color !== "currentColor" ? "#6D5BD0" : color });
        });
        return `<button class="style-card" data-id="${id}"><div class="row">${icons.join("")}</div>` +
            `<div><b>${label}</b><span class="h">${hint}</span></div></button>`;
    }).join("");
    $("styles").addEventListener("click", (event) => {
        const card = (event.target as Element).closest<HTMLElement>(".style-card");
        if (!card) return;
        setVariant(card.dataset.id as Variant);
        $("iconos").scrollIntoView();
    });
};

const setupTheme = () => {
    const root = document.documentElement;
    const paint = () => { $("theme").innerHTML = ui(root.dataset.theme === "dark" ? "sun" : "moon"); };
    paint();
    $("theme").addEventListener("click", () => {
        root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
        storage.set("yi-theme", root.dataset.theme);
        paint();
    });
};

export const setupLanding = () => {
    setupStats();
    setupShowcase();
    setupFeatures();
    setupStyles();
    setupGuide();
    setupTheme();
    document.querySelectorAll<HTMLElement>("[data-copy]").forEach((button) =>
        button.addEventListener("click", () => copy(button.dataset.copy!, button)));
};

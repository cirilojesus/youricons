import type { IconName } from "youricons";
import { $, copy, escapeHtml, formatCode, storage, ui } from "./dom.ts";
import { showPlatform } from "./gallery.ts";
import { t } from "./i18n.ts";
import { getCode } from "./snippets.ts";

/** Un trozo de la guía: qué hacer y, si hace falta, el código. Lo que va entre `comillas` sale como código. */
type Step = { title: string; text?: string; code?: string };
type Extra = Step & { icon: IconName };
type Guide = { steps: Step[]; extras: Extra[]; options: [name: string, values: string, text: string][] };

const SCRIPT_END = "</script>";
const CDN = "https://cdn.jsdelivr.net/npm/youricons-css/youricons.css";

/** Lo que cambia de un framework a otro. */
type Framework = {
    install?: Step;
    /** El icono suelto; `props` se añaden detrás del tamaño. */
    single: (props?: string) => string;
    byName: string;
    /** <YIcon> con esas opciones, sin el import. */
    named: (props: string) => string;
    font?: Extra;
    /** Dónde se pone el CSS que carga las fuentes desde el CDN. */
    cssImport?: string;
    offline?: Extra;
    isNative?: boolean;
};

const toFramework = (from: string, dynamicName = "name={item.icon}"): Framework => ({
    single: (props = "") => `import { YiHome } from "youricons/${from}";\n\n<YiHome size={24}${props} />`,
    byName: `import { YIcon } from "youricons/${from}";\n\n<YIcon ${dynamicName} size={24} />`,
    named: (props) => `<YIcon name="home"${props} />`,
});

const FRAMEWORKS: Record<string, () => Framework> = {
    React: () => toFramework("react"),
    Vue: () => ({
        ...toFramework("vue"),
        single: (props = "") => `<script setup>\nimport { YiHome } from "youricons/vue";\n${SCRIPT_END}\n\n<template>\n  <YiHome size="24"${props} />\n</template>`,
        byName: `<script setup>\nimport { YIcon } from "youricons/vue";\n${SCRIPT_END}\n\n<template>\n  <YIcon :name="item.icon" size="24" />\n</template>`,
    }),
    Svelte: () => ({
        ...toFramework("svelte"),
        single: (props = "") => `<script>\n  import { YiHome } from "youricons/svelte";\n${SCRIPT_END}\n\n<YiHome size={24}${props} />`,
        byName: `<script>\n  import { YIcon } from "youricons/svelte";\n${SCRIPT_END}\n\n<YIcon name={item.icon} size={24} />`,
    }),
    Angular: () => ({
        ...toFramework("angular"),
        single: (props = "") => `import { YIcon, YiHome } from "youricons/angular";\n\n@Component({\n  imports: [YIcon],\n  template: \`<YIcon [icon]="YiHome" size="24"${props} />\`,\n})\nexport class Demo {\n  readonly YiHome = YiHome;\n}`,
        byName: `<YIcon [name]="item.icon" size="24" />`,
        font: {
            icon: "type",
            title: t("Usarlos como fuente"),
            text: t("El comando crea una fuente solo con los iconos que usas. Añade su CSS en `angular.json` y pon `mode=\"font\"`. Repítelo cuando uses iconos nuevos."),
            code: `npx youricons --out src/youricons\n\n// angular.json\n"styles": ["src/youricons/font.css"]\n\n<YIcon name="home" mode="font" />`,
        },
        cssImport: `// angular.json\n"styles": ["node_modules/youricons/dist/css/youricons.css"]`,
    }),
    "React Native / Expo": () => ({
        ...toFramework("native"),
        isNative: true,
        install: {
            title: t("Instala"),
            text: t("Junto a `react-native-svg`, que dibuja los iconos."),
            code: `# Expo\nnpx expo install youricons react-native-svg\n\n# ${t("React Native sin Expo")}\nnpm i youricons react-native-svg\nnpx pod-install`,
        },
        font: {
            icon: "type",
            title: t("Usarlos como fuente"),
            text: t("El comando crea una fuente solo con los iconos que usas. Impórtala una vez al abrir la app y pon `mode=\"font\"`. Sin Expo, además hay que incluirla en la app y volver a compilarla."),
            code: `npx youricons\n\n# ${t("Solo sin Expo")}\nnpx react-native-asset -a ./youricons/fonts\n\n// App.tsx\nimport "./youricons";\n\n<YIcon name="home" mode="font" />`,
        },
        offline: {
            icon: "wifi-off",
            title: t("Sin conexión"),
            text: t("Funciona siempre, sin hacer nada: todos los iconos y estilos van dentro de la app."),
        },
    }),
};

const HTML = "HTML";
export const PLATFORMS = [...Object.keys(FRAMEWORKS), HTML];

const getFrameworkGuide = (name: string): Guide => {
    const { install, single, byName, named, font, offline, isNative, cssImport = `import "youricons/css";` } = FRAMEWORKS[name]();
    return {
        steps: [
            install ?? { title: t("Instala"), text: t("Un solo paquete, sin dependencias."), code: "npm i youricons" },
            { title: t("Pon un icono"), text: t("Su nombre lleva `Yi` delante: `arrow-left` es `YiArrowLeft`. A tu página solo llegan los que importas."), code: single() },
            { title: t("Cámbialo a tu gusto"), text: t("Con las mismas opciones en todos los iconos. Están todas más abajo."), code: single(` variant="duotone" weight="bold" color="#5246E2"`) },
        ],
        extras: [
            {
                icon: "code",
                title: t("El icono sale de tus datos"),
                text: isNative
                    ? t("Si no sabes cuál será al escribir el código, usa `YIcon` con su nombre.")
                    : t("Si no sabes cuál será al escribir el código, usa `YIcon` con su nombre. Cada icono se descarga de tu web la primera vez que aparece."),
                code: byName,
            },
            font ?? {
                icon: "type",
                title: t("Usarlos como fuente"),
                text: t("El comando crea una fuente solo con los iconos que usas. Importa su CSS una vez y pon `mode=\"font\"`. Repítelo cuando uses iconos nuevos."),
                code: `npx youricons --out src/youricons\n\nimport "./youricons/font.css";\n\n${named(` mode="font"`)}`,
            },
            ...(isNative ? [] : [{
                icon: "cloud" as const,
                title: t("Fuente sin ejecutar nada"),
                text: t("Carga todos los iconos desde un CDN, así que necesita internet. Para que funcione sin conexión, crea la fuente con el comando de arriba."),
                code: `${cssImport}\n\n${named(` mode="font"`)}`,
            }]),
            offline ?? {
                icon: "wifi-off",
                title: t("Sin conexión"),
                text: t("Los iconos salen de tu propia web, nunca de un servidor externo. Para tenerlos todos desde el principio, en una PWA, Electron o Capacitor, añade esta línea una vez. Suma unos 150 KB."),
                code: `import "youricons/offline";`,
            },
            ...(isNative ? [] : [{
                icon: "palette" as const,
                title: t("En tus propias clases de CSS"),
                text: t("Como máscara: el color es el del fondo. Para usar la fuente o SCSS, toca un icono en la galería y abre la pestaña \"Tu CSS\"."),
                code: `.my-icon {\n  width: 24px;\n  height: 24px;\n  background: currentColor;\n  mask: url("youricons/svg/home.svg") center / contain no-repeat;\n}`,
            }]),
        ],
        options: [
            ["variant", "outline, solid, duotone, pixel, sketch, ink, bubble, shadow, 3d, neon, gradient", t("El estilo")],
            ["size", "24", t("El tamaño, en píxeles")],
            ["color", "#5246E2", isNative ? t("El color; si no lo pones, negro") : t("El color; si no lo pones, el del texto")],
            ["weight", "thin, light, regular, bold, heavy", t("El grosor, también con un número")],
            ["corners", "sharp, round, soft, rounder", t("Las esquinas")],
            ["secondaryColor", "#E9499A", t("El segundo color de duotone, shadow, 3d, neon y gradient")],
            ["animate", "spin, pulse, bounce, shake, draw", t("La animación")],
            ["rotate", "90", t("El giro, en grados")],
            ["flip", "horizontal, vertical, both", t("El volteo")],
            ["title", t("Inicio"), t("Lo que dicen los lectores de pantalla")],
        ],
    };
};

const getHtmlGuide = (): Guide => ({
    steps: [
        { title: t("Enlaza el CSS"), text: t("Dentro de `<head>`. No hay que instalar nada."), code: `<link rel="stylesheet" href="${CDN}" />` },
        { title: t("Pon un icono"), text: t("Con la clase `yi` y su nombre."), code: `<i class="yi yi-home"></i>` },
        { title: t("Cámbialo a tu gusto"), text: t("Con más clases. El tamaño y el color son los del texto."), code: `<i class="yi yi-home yi-duotone yi-bold"\n   style="font-size: 32px; color: #5246E2"></i>` },
    ],
    extras: [
        {
            icon: "type",
            title: t("Escribiendo el nombre"),
            text: t("Sin la clase del icono. Funciona en outline, solid, pixel, sketch e ink."),
            code: `<span class="yi">home</span>\n<span class="yi yi-solid">arrow-left</span>`,
        },
        {
            icon: "wifi-off",
            title: t("Sin conexión"),
            text: t("El enlace necesita internet. Para no depender de él, descarga el paquete `youricons-css`, copia sus archivos en tu web y enlázalos desde ahí."),
            code: `<link rel="stylesheet" href="/youricons-css/youricons.css" />`,
        },
        {
            icon: "palette",
            title: t("En tus propias clases de CSS"),
            text: t("El código de cada icono sale en la galería: tócalo y abre la pestaña \"Tu CSS\"."),
            code: `.my-button::before {\n  content: "\\${getCode("home")}";\n  font: 400 24px/1 "youricons";\n}`,
        },
        {
            icon: "code",
            title: t("Como componente, si usas npm"),
            text: t("Con Vite u otro empaquetador. Tiene las mismas opciones que en React o Vue, y se dibuja como SVG."),
            code: `npm i youricons\n\nimport "youricons/web";\n\n<your-icon name="home" size="24" variant="duotone"></your-icon>`,
        },
    ],
    options: [
        [t("Estilo"), "yi-solid, yi-duotone, yi-pixel, yi-sketch, yi-ink, yi-bubble, yi-shadow, yi-3d, yi-neon, yi-gradient", t("Sin clase, outline")],
        [t("Grosor"), "yi-thin, yi-light, yi-bold, yi-heavy", t("Sin clase, regular")],
        [t("Animación"), "yi-spin, yi-pulse, yi-bounce, yi-shake, yi-draw", t("Sin clase, quieto")],
        [t("Tamaño"), "font-size: 32px; yi-xs, yi-sm, yi-lg, yi-2x, yi-3x, yi-4x, yi-5x", t("Como el de un texto, o con una clase")],
        [t("Ancho fijo"), "yi-fw", t("Para alinear iconos en una lista")],
        [t("Giro y volteo"), "yi-rotate-90, yi-rotate-180, yi-rotate-270, yi-flip-h, yi-flip-v", t("Uno a la vez")],
        [t("Color"), "color: #5246E2", t("Como el de un texto")],
        [t("Segundo color"), "--yi-secondary: #E9499A; --yi-secondary-opacity: 1", t("En duotone, shadow y neon")],
    ],
});

const drawCode = (code = "") => code && `<div class="g-code"><pre>${escapeHtml(code)}</pre>` +
    `<button class="icon-btn g-copy" title="${t("Copiar")}" aria-label="${t("Copiar")}">${ui("copy")}</button></div>`;

const drawGuide = ({ steps, extras, options }: Guide) => `
<ol class="g-steps">${steps.map(({ title, text = "", code }, i) => `
  <li><span class="n">${i + 1}</span><div class="g-text"><h3>${title}</h3><p>${formatCode(text)}</p></div>${drawCode(code)}</li>`).join("")}
</ol>
<h3 class="g-more">${t("¿Necesitas algo más?")}</h3>
<div class="g-extras">
  <details><summary>${ui("sliders")} ${t("Todas las opciones")}</summary><div class="g-body"><dl>${options.map(([name, values, text]) => `
    <div><dt>${name}</dt><dd>${text}<code>${values}</code></dd></div>`).join("")}</dl></div></details>${extras.map(({ icon, title, text = "", code }) => `
  <details><summary>${ui(icon)} ${title}</summary><div class="g-body"><p>${formatCode(text)}</p>${drawCode(code)}</div></details>`).join("")}
</div>`;

export const setupGuide = () => {
    const saved = storage.get("yi-platform");
    let current = PLATFORMS.includes(saved) ? saved : PLATFORMS[0];
    const paint = () => {
        $("g-tabs").innerHTML = PLATFORMS.map((name) =>
            `<button role="tab" aria-selected="${name === current}" aria-controls="guide" data-tab="${name}">${name}` +
            `${name === HTML ? `<small>${t("sin instalar")}</small>` : ""}</button>`).join("");
        $("guide").innerHTML = drawGuide(current === HTML ? getHtmlGuide() : getFrameworkGuide(current));
        // Al tocar un icono de la galería sale primero el código de este sitio
        showPlatform(current);
    };
    $("g-tabs").addEventListener("click", (event) => {
        const button = (event.target as Element).closest<HTMLElement>("button");
        if (!button) return;
        current = button.dataset.tab!;
        storage.set("yi-platform", current);
        paint();
        $("g-tabs").querySelector<HTMLElement>("[aria-selected=true]")!.focus({ preventScroll: true });
    });
    $("guide").addEventListener("click", (event) => {
        const button = (event.target as Element).closest<HTMLElement>(".g-copy");
        if (button) copy(button.previousElementSibling!.textContent!);
    });
    paint();
};

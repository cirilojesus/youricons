import { readdirSync, readFileSync } from "node:fs";
import { createIcon, iconNames, type Weight } from "youricons";
import { defineConfig, type Plugin } from "vite";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");
const english: { html: [string, string][]; text: Record<string, string> } = JSON.parse(read("i18n/en.json"));
const { version } = JSON.parse(read("../package.json"));
const { googleVerification } = JSON.parse(read("data/seo.json"));

export const LANGUAGES = {
    en: { path: "", locale: "en_US", other: { path: "es/", lang: "es", name: "Español" } },
    es: { path: "es/", locale: "es_ES", other: { path: "", lang: "en", name: "English" } },
};
export type Language = keyof typeof LANGUAGES;

/** La dirección de la web publicada. */
export const SITE_URL = (process.env.SITE_URL ?? "https://youricons-3af51.web.app/").replace(/\/*$/, "/");

/** Todo lo que se traduce tiene que estar en i18n/en.json, y lo que hay allí se tiene que usar. */
export const checkTranslations = () => {
    const code = readdirSync(new URL("src/", import.meta.url))
        .filter((file) => file.endsWith(".ts") && file !== "i18n.ts").map((file) => read(`src/${file}`)).join("\n");
    const used = new Set([...code.matchAll(/\bt\(("(?:[^"\\]|\\.)*")/g)].map(([, text]) => JSON.parse(text) as string));
    const page = read("index.html");
    const problems = [
        ...[...used].filter((text) => !Object.hasOwn(english.text, text)).map((text) => `Sin traducir: ${text}`),
        ...Object.keys(english.text).filter((text) => !used.has(text)).map((text) => `Ya no se usa: ${text}`),
        ...english.html.filter(([text]) => !page.includes(text)).map(([text]) => `Ya no está en index.html: ${text}`),
    ];
    if (problems.length) throw new Error(`i18n/en.json\n${problems.join("\n")}`);
};

const translate = (html: string) =>
    // Los textos largos primero, para que uno corto no rompa otro que lo contiene
    english.html.toSorted(([a], [b]) => b.length - a.length)
        .reduce((text, [spanish, translation]) => text.replaceAll(spanish, translation), html);

/** <YIcon name="upload" /> en el HTML es un <svg> en la página: se ve sin esperar al código. */
const drawIcons = (html: string) => html.replace(/<YIcon ([^>]*?)\s*\/>/g, (_, text: string) => {
    const { name, weight, class: className = "" } = Object.fromEntries([...text.matchAll(/(\w+)="([^"]*)"/g)].map(([, key, value]) => [key, value]));
    const svg = createIcon(name, { size: "1em", weight: weight as Weight }, `html-${name}`);
    if (!svg) throw new Error(`No existe el icono "${name}"`);
    return svg.replace("<svg", `<svg class="${`ico ${className}`.trim()}" aria-hidden="true"`);
});

const page = (language: Language): Plugin => ({
    name: "youricons-page",
    transformIndexHtml: {
        order: "pre",
        handler: (html) => {
            const { path, locale, other } = LANGUAGES[language];
            const values: Record<string, string> = {
                VERSION: version,
                COUNT: String(iconNames.length),
                SITE_URL,
                PAGE_URL: SITE_URL + path,
                OG_LOCALE: locale,
                OTHER_URL: `/${other.path}`,
                OTHER_LANG: other.lang,
                OTHER_NAME: other.name,
                GOOGLE_VERIFICATION: googleVerification ? `<meta name="google-site-verification" content="${googleVerification}" />` : "",
            };
            const translated = language === "en" ? translate(html) : html;
            return drawIcons(translated).replace(/%([A-Z_]+)%/g, (all, key) => values[key] ?? all);
        },
    },
});

// El idioma es el modo de Vite: "vite --mode en"
export default defineConfig(({ mode }) => ({
    plugins: [page(mode === "en" ? "en" : "es")],
    build: { chunkSizeWarningLimit: 600 }, // la galería lleva todos los iconos
    // Lo que se escribe en src/ de la librería se ve al momento
    server: { fs: { allow: [".."] } },
}));

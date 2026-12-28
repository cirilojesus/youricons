import texts from "../i18n/en.json" with { type: "json" };

/** El código está escrito en español; la versión en inglés sale de i18n/en.json. */
// Fuera de Vite (scripts/community.ts) no hay "env"
export const LANG = import.meta.env?.MODE === "en" ? "en" : "es";
const english: Record<string, string> = LANG === "en" ? texts.text : {};

/** t("Espera {seconds} s", { seconds: 5 }) */
export const t = (text: string, values: Record<string, string | number> = {}) =>
    (english[text] ?? text).replace(/\{(\w+)\}/g, (all, key) => String(values[key] ?? all));

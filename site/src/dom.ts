import { createIcon, type IconName } from "youricons";
import { t } from "./i18n.ts";

export const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;

const ENTITIES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const escapeHtml = (text: unknown) => String(text ?? "").replace(/[&<>"']/g, (letter) => ENTITIES[letter]);
/** Un texto donde lo que va entre `comillas` es código. */
export const formatCode = (text: string) => escapeHtml(text).replace(/`([^`]+)`/g, "<code>$1</code>");

/** Un icono de la propia página: mide lo mismo que el texto. */
export const ui = (name: IconName, className = "") =>
    createIcon(name, { size: "1em" }, `ui-${name}`)!.replace("<svg", `<svg class="ico ${className}" aria-hidden="true"`);

/** Sin tildes ni mayúsculas, para buscar. */
export const normalize = (text: string) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

let toastTimer: number | undefined;
export const toast = (message: string) => {
    const element = $("toast");
    element.textContent = message;
    element.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => element.classList.remove("on"), 1800);
};

export const copy = async (text: string, button?: HTMLElement) => {
    try {
        await navigator.clipboard.writeText(text);
    } catch {
        toast(t("No se pudo copiar"));
        return;
    }
    toast(t("Copiado"));
    if (!button || button.dataset.copied) return;
    const content = button.innerHTML;
    button.dataset.copied = "true";
    button.innerHTML = `${ui("check")} ${t("Copiado")}`;
    setTimeout(() => {
        button.innerHTML = content;
        delete button.dataset.copied;
    }, 1200);
};

/** localStorage, que en algunos navegadores está bloqueado. */
export const storage = {
    get(key: string) {
        try { return localStorage.getItem(key) ?? ""; } catch { return ""; }
    },
    set(key: string, value: string) {
        try { localStorage.setItem(key, value); } catch { /* no se recuerda */ }
    },
};

/** Un diálogo se cierra también al pulsar fuera. */
export const setupDialog = (dialog: HTMLDialogElement, closeButton: HTMLElement) => {
    closeButton.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", ({ target }) => { if (target === dialog) dialog.close(); });
};

/** Pinta la parte recorrida de un control deslizante. */
export const paintRange = (range: HTMLInputElement) => {
    const [value, min, max] = [range.value, range.min, range.max].map(Number);
    range.style.setProperty("--p", `${((value - min) / (max - min)) * 100}%`);
};

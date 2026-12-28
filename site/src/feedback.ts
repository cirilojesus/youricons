import type { IconName } from "youricons";
import * as community from "./community.ts";
import { $, setupDialog, storage, ui } from "./dom.ts";
import { t } from "./i18n.ts";

const CONTACT_KEY = "yi-contact";
const TYPES: { id: string; label: string; icon: IconName }[] = [
    { id: "idea", label: t("Idea"), icon: "lightbulb" },
    { id: "icono", label: t("Pedir un icono"), icon: "sparkles" },
    { id: "mejora", label: t("Mejora"), icon: "feather" },
    { id: "error", label: t("Error"), icon: "bug" },
    { id: "otro", label: t("Otro"), icon: "message" },
];

export const setupFeedback = () => {
    const dialog = $<HTMLDialogElement>("fb");
    const text = $<HTMLTextAreaElement>("fb-text");
    const contact = $<HTMLInputElement>("fb-contact");
    const trap = $<HTMLInputElement>("fb-web");
    const sendButton = $<HTMLButtonElement>("fb-send");
    let type = "idea";
    let openedAt = 0;

    const showError = (message = "") => {
        $("fb-err").textContent = message;
        $("fb-err").hidden = !message;
    };
    const validate = () => {
        $("fb-count").textContent = `${text.value.length} / 2000`;
        sendButton.disabled = !community.isEnabled || text.value.trim().length < 5;
    };
    const showForm = (isForm: boolean) => {
        $("fb-form").hidden = !isForm;
        sendButton.hidden = !isForm;
        $("fb-done").hidden = isForm;
        $("fb-another").hidden = isForm;
    };
    const reset = () => {
        text.value = "";
        trap.value = "";
        openedAt = Date.now();
        showError();
        showForm(true);
        validate();
    };

    $("fb-types").innerHTML = TYPES.map(({ id, label, icon }) =>
        `<button type="button" data-id="${id}" aria-pressed="${id === type}">${ui(icon)}${label}</button>`).join("");
    $("fb-types").addEventListener("click", (event) => {
        const button = (event.target as Element).closest<HTMLElement>("button");
        if (!button) return;
        type = button.dataset.id!;
        for (const other of $("fb-types").children) other.setAttribute("aria-pressed", String(other === button));
    });

    setupDialog(dialog, $("fb-close"));
    $("fb-open").addEventListener("click", () => {
        $("fb-off").hidden = community.isEnabled;
        // Un mensaje a medias se conserva al cerrar
        if (!openedAt || !$("fb-done").hidden) reset();
        contact.value ||= storage.get(CONTACT_KEY);
        dialog.showModal();
        text.focus();
    });
    text.addEventListener("input", validate);
    $("fb-another").addEventListener("click", reset);
    $("fb-form").addEventListener("submit", async (event) => {
        event.preventDefault();
        showError();
        if (trap.value) return showForm(false);
        if (Date.now() - openedAt < 3000) return showError(t("Un momento… vuelve a pulsar Enviar."));
        sendButton.disabled = true;
        try {
            storage.set(CONTACT_KEY, contact.value.trim());
            await community.sendMessage({ type, text: text.value, contact: contact.value });
            showForm(false);
        } catch (error) {
            showError((error as Error).message);
        }
        validate();
    });
};

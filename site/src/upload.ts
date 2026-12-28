import { countCategories, drawIcon, entries } from "./catalog.ts";
import { isBrandCategory } from "./categories.ts";
import { setupCombo } from "./combo.ts";
import * as community from "./community.ts";
import { $, escapeHtml, paintRange, setupDialog, storage, ui } from "./dom.ts";
import { t } from "./i18n.ts";
import { findNameProblem, isValidName, toIconName } from "./names.ts";
import { previewColor, VARIANTS } from "./options.ts";
import type { SvgReader } from "./readSvg.ts";
import { sketchToSvg } from "./sketch.ts";
import type { Sketch } from "./toIcon.ts";

const AUTHOR_KEY = "yi-author";
const dialog = $<HTMLDialogElement>("up");
const input = (id: string) => $<HTMLInputElement>(id);

let reader: SvgReader | undefined;
let sketch: Sketch | undefined;
let category = "interface";
let openedAt = 0;

const showError = (message = "") => {
    $("up-err").textContent = message;
    $("up-err").hidden = !message;
};
const validate = () => {
    input("up-send").disabled = !(sketch && isValidName(input("up-name").value) && input("up-ok").checked);
};

const categoryCombo = setupCombo({
    input: input("up-cat"),
    list: $("up-cat-list"),
    items: () => countCategories().filter(({ id }) => id !== "community").map(({ count, ...item }) => item),
    current: () => category,
    onPick: ({ id }) => {
        category = id;
        $("up-cat-note").hidden = !isBrandCategory(id);
    },
});

/** Vuelve a la primera pantalla, para elegir un archivo. */
const reset = () => {
    reader = undefined;
    sketch = undefined;
    openedAt = Date.now();
    for (const id of ["up-file", "up-name", "up-tags", "up-web"]) input(id).value = "";
    input("up-ok").checked = false;
    $("up-drop").hidden = !community.isEnabled;
    $("up-send").hidden = !community.isEnabled;
    for (const id of ["up-form", "up-done", "up-another"]) $(id).hidden = true;
    $("up-head-prev").innerHTML = ui("upload", "x2");
    $("up-styles").innerHTML = "";
    showError();
    validate();
};

const showDone = () => {
    $("up-form").hidden = true;
    $("up-send").hidden = true;
    $("up-done").hidden = false;
    $("up-another").hidden = false;
};

const showMine = async () => {
    const mine = community.isEnabled ? await community.listMine().catch(() => []) : [];
    const labels = { pending: t("En revisión"), approved: t("Aprobado"), rejected: t("Rechazado") };
    $("up-mine").hidden = !mine.length;
    $("up-mine").innerHTML = `<h4>${t("Tus envíos")}</h4>` + mine.map((icon) =>
        `<div>${sketchToSvg(icon, 20)}<span>${escapeHtml(icon.name)}</span>` +
        `${icon.status === "rejected" && icon.note ? `<small>· ${escapeHtml(icon.note)}</small>` : ""}` +
        `<span class="st ${escapeHtml(icon.status)}">${labels[icon.status] ?? ""}</span></div>`).join("");
};

const open = () => {
    category = "interface";
    categoryCombo.sync();
    $("up-cat-note").hidden = true;
    $("up-off").hidden = community.isEnabled;
    $("up-who").textContent = community.isEnabled ? t("No necesitas cuenta: lo revisamos antes de publicarlo.") : "";
    input("up-author").value = storage.get(AUTHOR_KEY);
    reset();
    dialog.showModal();
    showMine();
};

/** Los 11 estilos, con el mismo cálculo que tendrá el icono al aprobarse. */
let previews = 0;
let previewTimer: number | undefined;
const previewStyles = () => {
    clearTimeout(previewTimer);
    if (!$("up-styles").childElementCount) $("up-styles").innerHTML = `<div class="loading">${t("Calculando estilos…")}</div>`;
    previewTimer = window.setTimeout(async () => {
        const preview = ++previews;
        const { toIcon } = await import("./toIcon.ts");
        if (!sketch || preview !== previews) return;
        const icon = toIcon(sketch);
        $("up-styles").innerHTML = VARIANTS.map(({ id, label }) =>
            `<div title="${label}">${drawIcon(icon, { variant: id, size: 30, color: previewColor(id) })}<span>${label}</span></div>`).join("");
    }, 150);
};

const paintSketch = () => {
    if (!reader) return;
    showError();
    const width = input("up-w");
    $("up-w-val").textContent = `${Number(width.value).toFixed(2)} px`;
    paintRange(width);
    try {
        const { warnings, ...built } = reader.build({
            fit: input("up-fit").checked,
            strokeWidth: reader.hasStrokes ? Number(width.value) : undefined,
        });
        sketch = built;
        const sizes = [48, 32, 24, 16].map((size) => sketchToSvg(built, size)).join("");
        $("up-lt").innerHTML = sizes;
        $("up-dk").innerHTML = sizes;
        $("up-head-prev").innerHTML = sketchToSvg(built, 56);
        $("up-warn").innerHTML = warnings.map((warning) => `<div class="warn">${escapeHtml(warning)}</div>`).join("");
        previewStyles();
    } catch (error) {
        sketch = undefined;
        showError((error as Error).message);
    }
    validate();
};

const readFile = async (file: File | undefined) => {
    if (!file || !community.isEnabled) return;
    showError();
    $("up-form").hidden = false;
    if (!/\.svg$/i.test(file.name) && file.type !== "image/svg+xml") {
        showError(t("Elige un archivo .svg"));
        $("up-form").hidden = true;
        return;
    }
    const title = $("up-drop").querySelector("b")!;
    const text = title.textContent;
    title.textContent = t("Leyendo el SVG…");
    try {
        const { readSvg } = await import("./readSvg.ts");
        reader = await readSvg(await file.text());
        // Un trazo muy fino desaparece a 16-24 px: se propone entre fino y normal
        input("up-w").value = String(Math.min(2, Math.max(1.25, Math.round(reader.strokeWidth * 4) / 4)));
        $("up-w-group").hidden = !reader.hasStrokes;
        input("up-fit").checked = true;
        input("up-name").value ||= toIconName(file.name);
        $("up-drop").hidden = true;
        paintSketch();
    } catch (error) {
        reader = undefined;
        sketch = undefined;
        $("up-form").hidden = true;
        showError((error as Error).message);
    }
    title.textContent = text;
    validate();
};

const send = async () => {
    if (!sketch) return;
    showError();
    const name = input("up-name").value;
    const problem = findNameProblem(name, entries.map((entry) => entry.name));
    if (problem) return showError(problem);
    // El campo trampa solo lo rellenan los bots, y nadie sube un icono en menos de 3 segundos
    if (input("up-web").value) return showDone();
    if (Date.now() - openedAt < 3000) return showError(t("Un momento… revisa los datos y vuelve a pulsar Enviar."));

    input("up-send").disabled = true;
    try {
        const author = input("up-author").value.trim();
        const tags = input("up-tags").value.split(",").map((tag) => tag.trim().toLowerCase().slice(0, 30)).filter(Boolean).slice(0, 8);
        storage.set(AUTHOR_KEY, author);
        await community.submitIcon({ name, tags, category, author, sketch });
        showDone();
        showMine();
    } catch (error) {
        showError((error as Error).message);
    }
    validate();
};

export const setupUpload = () => {
    document.querySelectorAll(".up-open").forEach((button) => button.addEventListener("click", open));
    setupDialog(dialog, $("up-close"));
    $("up-cat-toggle").addEventListener("click", () => $("up-cat").focus());

    const drop = $("up-drop");
    input("up-file").addEventListener("change", () => readFile(input("up-file").files?.[0]));
    drop.addEventListener("dragover", (event) => {
        event.preventDefault();
        drop.classList.add("over");
    });
    drop.addEventListener("dragleave", () => drop.classList.remove("over"));
    drop.addEventListener("drop", (event) => {
        event.preventDefault();
        drop.classList.remove("over");
        readFile(event.dataTransfer?.files[0]);
    });

    $("up-fit").addEventListener("change", paintSketch);
    $("up-w").addEventListener("input", paintSketch);
    $("up-ok").addEventListener("change", validate);
    const name = input("up-name");
    name.addEventListener("input", () => {
        name.value = name.value.toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-{2,}/g, "-");
        validate();
    });
    $("up-another").addEventListener("click", reset);
    $("up-send").addEventListener("click", send);
};

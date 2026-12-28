import { drawIcon, ownNames } from "./catalog.ts";
import { CATEGORIES } from "./categories.ts";
import { setupCombo } from "./combo.ts";
import * as community from "./community.ts";
import { $, copy, escapeHtml, toast, ui } from "./dom.ts";
import { findNameProblem } from "./names.ts";
import { previewColor, VARIANTS } from "./options.ts";
import { closePublish, openPublish } from "./publish.ts";
import { cleanSketch, sketchToSvg } from "./sketch.ts";
import { toIcon } from "./toIcon.ts";

type ListView = "icons" | "messages";
type View = ListView | "publish";
type Status = community.Status | community.Message["status"];

const VIEWS: Record<ListView, { tabs: [status: Status, label: string][]; help: string }> = {
    icons: {
        tabs: [["pending", "Pendientes"], ["approved", "Aprobados"], ["rejected", "Rechazados"]],
        help: "Al aprobar un icono sale al momento en la galería y ya se puede usar. Para meterlo en la librería, publica una versión nueva en <b>Publicar</b>.",
    },
    messages: {
        tabs: [["new", "Nuevos"], ["read", "Leídos"]],
        help: "Sugerencias, iconos pedidos, errores y demás mensajes de la web.",
    },
};
const TYPES: Record<string, string> = { idea: "Idea", icono: "Pide un icono", mejora: "Mejora", error: "Error", otro: "Otro" };

let view: ListView = "icons";
let status: Status = "pending";
let icons: community.Submission[] = [];
let messages: community.Message[] = [];

const formatDate = (date?: { toDate(): Date }) => date?.toDate().toLocaleString("es") ?? "";
const showError = (error: unknown) => toast(`Error: ${(error as Error).message}`);

// Entrada

const showGate = (html: string) => {
    $("gate").innerHTML = html;
    $("gate").hidden = false;
    $("app").hidden = true;
};

const LOGIN_ERRORS: Record<string, string> = {
    "auth/invalid-credential": "Correo o contraseña incorrectos.",
    "auth/wrong-password": "Correo o contraseña incorrectos.",
    "auth/user-not-found": "Correo o contraseña incorrectos.",
    "auth/invalid-email": "Correo o contraseña incorrectos.",
    "auth/too-many-requests": "Demasiados intentos. Espera un poco.",
};

const showLogin = () => {
    showGate(`<h2>Panel de administración</h2><p>Entra con la cuenta de admin para revisar los iconos y mensajes.</p>
        <form class="login" id="login">
            <div class="field"><label for="email">Correo</label><input id="email" type="email" autocomplete="username" required /></div>
            <div class="field"><label for="password">Contraseña</label><input id="password" type="password" autocomplete="current-password" required /></div>
            <div class="err" id="login-error" role="alert"></div>
            <button class="btn primary" id="login-button">Entrar</button>
        </form>`);
    $("email").focus();
    $("login").addEventListener("submit", async (event) => {
        event.preventDefault();
        const button = $<HTMLButtonElement>("login-button");
        button.disabled = true;
        try {
            await community.signIn($<HTMLInputElement>("email").value.trim(), $<HTMLInputElement>("password").value);
        } catch (error) {
            const { code = "", message } = error as { code?: string; message: string };
            $("login-error").textContent = LOGIN_ERRORS[code] ?? message;
            button.disabled = false;
        }
    });
};

const showUser = (user: community.User | null) => {
    const isSigned = user && !user.isAnonymous;
    $("who").innerHTML = isSigned ? `${escapeHtml(user.email)} <button class="btn" id="sign-out">Salir</button>` : "";
    if (!isSigned) return showLogin();
    $("sign-out").addEventListener("click", () => community.signOut());
    if (!community.isAdmin(user)) return showGate("<h2>Sin permiso</h2><p>Esta cuenta no es la de administración.</p>");
    $("gate").hidden = true;
    $("app").hidden = false;
    load();
    countPending();
};

// Listas

const countPending = async () => {
    const [pending, unread] = await Promise.all([
        community.listIcons("pending").catch(() => []),
        community.listMessages("new").catch(() => []),
    ]);
    for (const [id, { length }] of [["vn-icons", pending], ["vn-messages", unread]] as const) {
        $(id).textContent = String(length);
        $(id).hidden = !length;
    }
};

const paintCount = () => {
    const { length } = view === "icons" ? icons : messages;
    $("tab-count").textContent = String(length);
    $("empty").hidden = length > 0;
};

let loads = 0;
const load = async () => {
    const current = ++loads;
    const { tabs, help } = VIEWS[view];
    $("sub").innerHTML = help;
    $("tabs").innerHTML = tabs.map(([id, label]) =>
        `<button data-status="${id}" aria-selected="${id === status}">${label}${id === status ? `<span class="n" id="tab-count"></span>` : ""}</button>`).join("");
    $("list").innerHTML = "";
    $("empty").hidden = true;
    try {
        const found = view === "icons"
            ? await community.listIcons(status as community.Status)
            : await community.listMessages(status as community.Message["status"]);
        // Si mientras tanto se ha cambiado de pestaña, esta respuesta ya no sirve
        if (current !== loads) return;
        if (view === "icons") icons = found as community.Submission[];
        else messages = found as community.Message[];
    } catch (error) {
        if (current === loads) showError(error);
        return;
    }
    paintCount();
    if (view === "icons") paintIcons();
    else paintMessages();
};

/** Quita la tarjeta de la lista al cambiar de estado. */
const removeCard = (card: HTMLElement) => {
    const { id } = card.dataset;
    icons = icons.filter((icon) => icon.id !== id);
    messages = messages.filter((message) => message.id !== id);
    card.remove();
    paintCount();
    countPending();
};

// Iconos

const drawStyles = (icon: community.Submission) => {
    try {
        const drawing = toIcon(cleanSketch(icon));
        return VARIANTS.map(({ id }) => drawIcon(drawing, { variant: id, size: 26, color: previewColor(id) })).join("");
    } catch (error) {
        return `<span class="wait">No se puede dibujar: ${escapeHtml((error as Error).message)}</span>`;
    }
};

const paintIcons = () => {
    $("list").innerHTML = icons.map((icon) => {
        const sizes = [48, 24, 16].map((size) => sketchToSvg(icon, size)).join("");
        const problem = icon.status === "approved" ? undefined : findNameProblem(icon.name, ownNames);
        const category = CATEGORIES.some(({ id }) => id === icon.category) ? icon.category : "community";
        const button = (action: string, label: string, className = "") => `<button class="btn ${className}" data-action="${action}">${label}</button>`;
        return `<div class="card" data-id="${escapeHtml(icon.id)}">
            <div class="prev"><div class="lt">${sizes}</div><div class="dk">${sizes}</div></div>
            <div class="styles"></div>
            <div class="body">
                <div class="meta">Por <b>${escapeHtml(icon.author)}</b> · ${escapeHtml(formatDate(icon.createdAt))}${icon.reviewer ? ` · revisado por ${escapeHtml(icon.reviewer)}` : ""}</div>
                ${problem ? `<div class="warn">${escapeHtml(problem)}</div>` : ""}${icon.note ? `<div class="note">${escapeHtml(icon.note)}</div>` : ""}
                <div class="row">
                    <div><label>Nombre</label><input data-field="name" value="${escapeHtml(icon.name)}" maxlength="40" /></div>
                    <div><label>Categoría</label><div class="cbx"><input data-field="category" data-id="${escapeHtml(category)}" placeholder="Busca una categoría" /><ul class="listbox" id="list-${escapeHtml(icon.id)}" role="listbox" hidden></ul>${ui("chevron-down")}</div></div>
                </div>
                <div class="field"><label>Etiquetas</label><input data-field="tags" value="${escapeHtml((icon.tags ?? []).join(", "))}" /></div>
            </div>
            <div class="acts">
                ${icon.status === "approved" ? button("save", "Guardar cambios") : button("approve", "Aprobar", "ok")}
                ${icon.status === "rejected" ? "" : button("reject", "Rechazar", "bad")}
                ${icon.status === "pending" ? "" : button("pending", "Volver a pendiente")}
                ${button("copy", "Copiar SVG", "sp")}
                ${icon.status === "rejected" ? button("delete", "Borrar", "bad") : ""}
            </div></div>`;
    }).join("");

    document.querySelectorAll<HTMLInputElement>("[data-field=category]").forEach((input) => setupCombo({
        input,
        list: input.nextElementSibling as HTMLElement,
        items: () => CATEGORIES,
        current: () => input.dataset.id!,
        onPick: ({ id }) => { input.dataset.id = id; },
    }).sync());
    paintStyles();
};

/** Los estilos van uno detrás de otro, para no bloquear la página. */
const paintStyles = async () => {
    const current = loads;
    for (const icon of icons) {
        await new Promise((resolve) => setTimeout(resolve));
        if (current !== loads) return;
        const box = document.querySelector(`.card[data-id="${CSS.escape(icon.id)}"] .styles`);
        if (box) box.innerHTML = drawStyles(icon);
    }
};

const reviewIcon = async (action: string, card: HTMLElement) => {
    const icon = icons.find(({ id }) => id === card.dataset.id)!;
    const field = (name: string) => card.querySelector<HTMLInputElement>(`[data-field=${name}]`)!;
    const details = {
        name: field("name").value.trim(),
        category: field("category").dataset.id!,
        tags: field("tags").value.split(",").map((tag) => tag.trim().toLowerCase().slice(0, 30)).filter(Boolean).slice(0, 8),
    };

    if (action === "copy") return copy(sketchToSvg(icon, 24));
    if (action === "delete") {
        if (!confirm("¿Borrar este envío para siempre?")) return;
        await community.remove(icon.id, "submissions");
        toast("Borrado");
    } else if (action === "reject") {
        const note = prompt("Motivo del rechazo (lo verá quien lo envió):", icon.note || "No encaja con la librería");
        if (note === null) return;
        await community.reviewIcon(icon.id, { ...details, status: "rejected", note: note.slice(0, 200) });
        toast("Rechazado");
    } else if (action === "pending") {
        await community.reviewIcon(icon.id, { ...details, status: "pending" });
        toast("Vuelve a pendientes");
    } else {
        const approved = await community.listIcons("approved");
        const others = approved.filter(({ id }) => id !== icon.id).map(({ name }) => name);
        const problem = findNameProblem(details.name, [...ownNames, ...others]);
        if (problem) return toast(problem);
        // El icono compilado, listo para la galería y para la librería
        const data = toIcon(cleanSketch(icon));
        if (!data) return toast("El dibujo está vacío");
        await community.reviewIcon(icon.id, { ...details, status: "approved", note: "", data });
        if (action === "save") {
            Object.assign(icon, details);
            return toast("Guardado");
        }
        toast("Aprobado");
    }
    removeCard(card);
};

// Mensajes

const paintMessages = () => {
    $("list").innerHTML = messages.map(({ id, type, createdAt, contact, text, status }) => {
        const reply = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)
            ? `<a class="btn" href="mailto:${encodeURIComponent(contact)}?subject=${encodeURIComponent("Tu mensaje a youricons")}">Responder</a>`
            : "";
        return `<div class="card msg" data-id="${escapeHtml(id)}">
            <div class="body">
                <div class="meta"><span class="type">${escapeHtml(TYPES[type] ?? type)}</span> · ${escapeHtml(formatDate(createdAt))} · ${escapeHtml(contact || "sin contacto")}</div>
                <p>${escapeHtml(text)}</p>
            </div>
            <div class="acts">
                ${status === "new" ? `<button class="btn ok" data-action="read">Marcar leído</button>` : `<button class="btn" data-action="new">Marcar nuevo</button>`}
                ${reply}
                <button class="btn sp" data-action="copy">Copiar</button>
                <button class="btn bad" data-action="delete">Borrar</button>
            </div></div>`;
    }).join("");
};

const reviewMessage = async (action: string, card: HTMLElement) => {
    const { id, text } = messages.find((message) => message.id === card.dataset.id)!;
    if (action === "copy") return copy(text);
    if (action === "delete") {
        if (!confirm("¿Borrar este mensaje?")) return;
        await community.remove(id, "messages");
        toast("Borrado");
    } else {
        await community.setMessageStatus(id, action as community.Message["status"]);
        toast(action === "read" ? "Leído" : "Marcado como nuevo");
    }
    removeCard(card);
};

$("list").addEventListener("click", async (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>("button[data-action]");
    if (!button) return;
    const card = button.closest<HTMLElement>(".card")!;
    button.disabled = true;
    try {
        await (view === "icons" ? reviewIcon : reviewMessage)(button.dataset.action!, card);
    } catch (error) {
        showError(error);
    }
    button.disabled = false;
});
$("views").addEventListener("click", (event) => {
    const button = (event.target as Element).closest<HTMLElement>("button");
    if (!button) return;
    for (const other of $("views").children) other.setAttribute("aria-selected", String(other === button));
    const next = button.dataset.v as View;
    const isPublish = next === "publish";
    for (const id of ["sub", "tabs", "list"]) $(id).hidden = isPublish;
    $("publish").hidden = !isPublish;
    if (isPublish) {
        // Lo que se estuviera cargando ya no se pinta
        loads++;
        $("empty").hidden = true;
        return openPublish();
    }
    closePublish();
    view = next;
    status = VIEWS[view].tabs[0][0];
    load();
});
$("tabs").addEventListener("click", (event) => {
    const button = (event.target as Element).closest<HTMLElement>("button");
    if (!button) return;
    status = button.dataset.status as Status;
    load();
});

if (community.isEnabled) community.onUser(showUser).catch((error) => showGate(`<h2>Sin conexión</h2><p>${escapeHtml(error.message)}</p>`));
else showGate("<h2>Firebase no está configurado</h2><p>Rellena <code>site/data/firebase.json</code>.</p>");

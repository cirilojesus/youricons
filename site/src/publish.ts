import { drawIcon } from "./catalog.ts";
import * as community from "./community.ts";
import { $, escapeHtml, storage, toast } from "./dom.ts";
import { cleanSketch } from "./sketch.ts";
import { toIcon } from "./toIcon.ts";

// Publicar en npm: el botón lanza .github/workflows/release.yml. El token de GitHub se guarda solo en este navegador

const REPO = "cirilojesus/youricons";
const BRANCH = "master";
const WORKFLOW = "/actions/workflows/release.yml";
const PACKAGES = ["youricons", "youricons-css"];
/** La misma clave que usaba el panel anterior: si ya había un token, sigue valiendo. */
const TOKEN_KEY = "yi-admin-github";
const REFRESH = 8000;
/** GitHub tarda unos segundos en mostrar lo que se acaba de lanzar. */
const LAUNCH_TIME = 60_000;

type Run = { status: string; conclusion: string | null; run_number: number; created_at: string; html_url: string };

const getToken = (): string => {
    try {
        return JSON.parse(storage.get(TOKEN_KEY))?.token ?? "";
    } catch {
        return "";
    }
};
const setToken = (token: string) => storage.set(TOKEN_KEY, JSON.stringify({ repo: REPO, token }));

const ERRORS: Record<number, string> = {
    401: "El token de GitHub no es válido o ha caducado.",
    403: "El token no tiene el permiso Actions: Read and write en el repositorio.",
    404: `El token no tiene acceso a ${REPO}, o falta subir .github/workflows/release.yml a ${BRANCH}.`,
};
const github = async (path: string, token: string, body?: object) => {
    const response = await fetch(`https://api.github.com/repos/${REPO}${path}`, {
        method: body ? "POST" : "GET",
        cache: "no-store",
        headers: { Accept: "application/vnd.github+json", Authorization: `Bearer ${token}`, "X-GitHub-Api-Version": "2022-11-28" },
        body: body && JSON.stringify(body),
    });
    if (!response.ok) throw new Error(ERRORS[response.status] ?? `GitHub respondió ${response.status}`);
    return response.status === 204 ? undefined : response.json();
};

const fetchOk = async (url: string) => {
    const response = await fetch(url, { cache: "no-cache" });
    if (!response.ok) throw new Error(`${new URL(url).host} respondió ${response.status}`);
    return response;
};

/** Las versiones que hay en npm y los iconos aprobados que aún no están en ellas. */
const getState = async () => {
    const [approved, ...versions] = await Promise.all([
        community.listIcons("approved"),
        ...PACKAGES.map(async (name): Promise<string> => (await (await fetchOk(`https://registry.npmjs.org/${name}/latest`)).json()).version),
    ]);
    const names = await (await fetchOk(`https://cdn.jsdelivr.net/npm/youricons@${versions[0]}/dist/icons/names.js`)).text();
    const published = new Set(names.match(/[a-z0-9-]+/g));
    return { versions, waiting: approved.filter(({ name }) => !published.has(name)) };
};

const RESULTS: Record<string, [label: string, className: string]> = {
    success: ["Terminada", "good"],
    failure: ["Falló", "wrong"],
    timed_out: ["Tardó demasiado", "wrong"],
    cancelled: ["Cancelada", ""],
};

/** Sin definir mientras no se sabe: entonces decide el propio GitHub. */
let waitingCount: number | undefined;
let launchedAt = 0;
let wasBusy = false;
let timer: number | undefined;
/** Cada vez que se abre o se cierra la vista: lo que llegue de una anterior ya no sirve. */
let visit = 0;

const showCount = (count: number) => {
    waitingCount = count;
    $("vn-publish").textContent = String(count);
    $("vn-publish").hidden = !count;
};

const paintState = async () => {
    const current = visit;
    waitingCount = undefined;
    try {
        const { versions, waiting } = await getState();
        if (current !== visit) return;
        showCount(waiting.length);
        $("publish-state").innerHTML = `
            <p>${PACKAGES.map((name, index) => `${name} <b>${escapeHtml(versions[index])}</b>`).join(" · ")}</p>
            <p>${waiting.length ? `Aprobados que aún no están en npm: <b>${waiting.length}</b>` : "Todos los iconos aprobados ya están en npm."}</p>
            <div class="chips">${waiting.map((icon) => {
                let drawing = "";
                try {
                    drawing = drawIcon(toIcon(cleanSketch(icon)), { size: 18 });
                } catch { /* sin dibujo, queda el nombre */ }
                return `<span class="chip">${drawing}${escapeHtml(icon.name)}</span>`;
            }).join("")}</div>`;
    } catch (error) {
        if (current === visit) $("publish-state").innerHTML = `<p class="wrong">No se pudo mirar npm: ${escapeHtml((error as Error).message)}</p>`;
    }
};

const paintRuns = async () => {
    clearTimeout(timer);
    const current = visit;
    try {
        const { workflow_runs: runs } = await github(`${WORKFLOW}/runs?per_page=5`, getToken()) as { workflow_runs: Run[] };
        if (current !== visit) return;
        const isStarting = Date.now() - launchedAt < LAUNCH_TIME && !runs.some((run) => Date.parse(run.created_at) >= launchedAt - 10_000);
        const isBusy = isStarting || runs.some(({ status }) => status !== "completed");
        $("publish-runs").innerHTML = `${isStarting ? "<p>Lanzada. Esperando a GitHub…</p>" : ""}<ul class="runs">${runs.map((run) => {
            const [label, className] = run.status === "completed" ? RESULTS[run.conclusion ?? ""] ?? ["Sin publicar", ""] : ["En marcha…", "busy"];
            return `<li><b class="${className}">${label}</b> ${escapeHtml(new Date(run.created_at).toLocaleString("es"))}
                <a href="${escapeHtml(run.html_url)}" target="_blank" rel="noopener">Ver en GitHub</a></li>`;
        }).join("")}</ul>${runs.length || isStarting ? "" : "<p>Todavía no hay ninguna.</p>"}`;
        $<HTMLButtonElement>("publish-button").disabled = isBusy;
        if (isBusy) timer = window.setTimeout(paintRuns, REFRESH);
        else if (wasBusy) paintState();
        wasBusy = isBusy;
    } catch (error) {
        if (current !== visit) return;
        $("publish-runs").innerHTML = `<p class="wrong">${escapeHtml((error as Error).message)}</p>`;
        $<HTMLButtonElement>("publish-button").disabled = false;
        // Un corte de red no deja de seguir una publicación en marcha
        if (wasBusy) timer = window.setTimeout(paintRuns, REFRESH);
    }
};

const publish = async () => {
    const force = $<HTMLInputElement>("publish-force").checked;
    if (waitingCount === 0 && !force) return toast("No hay iconos nuevos");
    if (!confirm("¿Publicar en npm una versión nueva de youricons y youricons-css?")) return;
    const button = $<HTMLButtonElement>("publish-button");
    button.disabled = true;
    try {
        await github(`${WORKFLOW}/dispatches`, getToken(), { ref: BRANCH, inputs: { force: String(force) } });
        launchedAt = Date.now();
        wasBusy = true;
        toast("Publicación lanzada");
        paintRuns();
    } catch (error) {
        $("publish-runs").innerHTML = `<p class="wrong">${escapeHtml((error as Error).message)}</p>`;
        button.disabled = false;
    }
};

const connect = async (event: Event) => {
    event.preventDefault();
    const token = $<HTMLInputElement>("github-token").value.trim();
    try {
        await github(WORKFLOW, token);
        setToken(token);
        toast("GitHub conectado");
        openPublish();
    } catch (error) {
        $("github-error").textContent = (error as Error).message;
    }
};

export const closePublish = () => {
    visit++;
    clearTimeout(timer);
};

export const openPublish = () => {
    closePublish();
    const isConnected = Boolean(getToken());
    $("publish").innerHTML = `
        <section class="box"><h2>En npm</h2><div id="publish-state"><p>Mirando npm…</p></div></section>
        ${isConnected ? `<section class="box">
            <h2>Publicar</h2>
            <p>Añade los iconos aprobados, pasa las pruebas y publica los dos paquetes con la misma versión. Tarda unos minutos.</p>
            <label class="check"><input type="checkbox" id="publish-force" /> Publicar aunque no haya iconos nuevos</label>
            <div><button class="btn primary" id="publish-button">Publicar versión nueva</button></div>
            <h3>Últimas publicaciones</h3><div id="publish-runs"><p>Cargando…</p></div>
            <div><button class="btn" id="github-forget">Olvidar el token de GitHub</button></div>
        </section>` : `<section class="box">
            <h2>Conectar con GitHub</h2>
            <p>Crea en GitHub un token <i>fine-grained</i> solo para <b>${REPO}</b>, con el permiso <b>Actions: Read and write</b> y ninguno más. Se guarda solo en este navegador.</p>
            <form id="github-form" class="line"><input id="github-token" type="password" autocomplete="off" placeholder="github_pat_…" aria-label="Token de GitHub" required />
                <button class="btn primary">Conectar</button></form>
            <p class="wrong" id="github-error" role="alert"></p>
        </section>`}`;
    paintState();
    if (!isConnected) return $("github-form").addEventListener("submit", connect);
    $("publish-button").addEventListener("click", publish);
    $("github-forget").addEventListener("click", () => {
        setToken("");
        openPublish();
    });
    paintRuns();
};

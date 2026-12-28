import "#youricons/engine"; // en un servidor carga ya el motor; en el navegador no hace nada
import { decorate } from "./decorate.ts";
import { load } from "./load.ts";
import { isFixed, readParts } from "./drawing.ts";
import { toStrokeWidth, type DrawOptions } from "./options.ts";
import { state } from "./state.ts";

export type Frame = {
    viewBox: string;
    width: number | string;
    height: number | string;
    fill: string;
    stroke?: string;
    role?: string;
};

/** Los atributos del <svg>, lo que va dentro y, si falta algo por cargar, qué hay que esperar. */
export type Drawn = [frame: Frame, html: string, waiting?: Promise<void>];

let loading: Promise<void> | undefined;

/** Si falla, avisa para dibujar mientras el contorno, y otra vez cuando por fin llega. */
const loadEngine = () =>
    loading ??= new Promise((resolve) => {
        const engine = load(() => import("./engine.ts"), () => {
            if (state.engine === null) return;
            state.engine = null;
            loading = engine;
            resolve();
        }).then((loaded) => {
            state.engine = loaded;
            resolve();
        });
    });

let animations: Promise<void> | undefined;
/** El CSS llega aparte: el icono se ve desde el principio y se mueve en cuanto está. */
const loadAnimations = () => {
    if (typeof document !== "undefined") animations ??= load(() => import("./animations.ts")).then((module) => module.addAnimations());
};

/** Las líneas del estilo normal, con el color que tenga el <svg>. Es lo único que lleva siempre la página. */
const drawOutline = (icon: string, { weight, corners }: DrawOptions) => {
    const width = toStrokeWidth(isFixed(icon) ? 2 : weight);
    const ends = corners === "sharp" ? `stroke-linecap="square"` : `stroke-linecap="round" stroke-linejoin="round"`;
    const lines: Record<string, string> = {};
    for (const [, role, scale, d] of readParts(icon)) {
        // Un solo path por grosor: donde las líneas se cruzan, la transparencia no se acumula
        if (/[fik]/.test(role) && scale !== "0") lines[scale] = (lines[scale] ?? "") + d;
    }
    let html = "";
    for (const scale in lines) {
        html += `<path stroke-width="${width * (+scale || 2) / 2}" ${ends} d="${lines[scale]}"/>`;
    }
    return html;
};

const drawIcon = (
    icon: string | Promise<void> | undefined,
    options: DrawOptions,
    id: string,
): Drawn => {
    const { size = 24, color = "currentColor", variant = "outline", corners = "round" } = options;
    const frame: Frame = { viewBox: "0 0 24 24", width: size, height: size, fill: "none" };
    if (typeof icon !== "string") return [frame, "", icon];
    // Los rellenos ("solid" e "inlay"), otro estilo u otras esquinas necesitan el motor
    if (variant !== "outline" || !/^(round|sharp)$/.test(corners) || /[on]/.test(icon)) {
        if (state.engine) return [frame, state.engine.drawVariant(icon, options, id)];
        if (state.engine === undefined) return [frame, "", loadEngine()];
        return [{ ...frame, stroke: color }, drawOutline(icon, options), loading];
    }
    return [{ ...frame, stroke: color }, drawOutline(icon, options)];
};

/** Dibuja un icono compilado. Si no existe o todavía se está cargando, deja su hueco. */
export const draw = (icon: string | Promise<void> | undefined, options: DrawOptions, id: string): Drawn => {
    if (options.animate) loadAnimations();
    const [frame, html, waiting] = drawIcon(icon, options, id);
    return [...decorate(frame, html, icon, options), waiting];
};

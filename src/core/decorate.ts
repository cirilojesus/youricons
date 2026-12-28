import { escape } from "./escape.ts";
import type { DrawOptions, Flip } from "./options.ts";

/** Para darle la vuelta: [horizontal, vertical]. */
export const toScale = (flip?: Flip) =>
    [/^[hb]/.test(`${flip}`) ? -1 : 1, /^[vb]/.test(`${flip}`) ? -1 : 1];

/** Lo que es igual en todos los estilos: girar, voltear, animar y el texto para lectores de pantalla. */
export const decorate = <T extends object>(
    frame: T,
    html: string,
    icon: unknown,
    { variant = "outline", rotate, flip, animate, title }: DrawOptions,
): [frame: T, html: string] => {
    const extra: Record<string, string> = {};
    if (Number(rotate) || flip) {
        // Primero se voltea y luego se gira, siempre desde el centro
        html = `<g transform="translate(12 12) rotate(${Number(rotate) || 0}) scale(${toScale(flip)}) translate(-12 -12)">${html}</g>`;
    }
    // Al girar, las puntas se salen del cuadro
    if (Number(rotate) || animate) extra.overflow = "visible";
    // Solo se puede ir dibujando una línea; lo relleno se descubre de lado a lado
    if (animate) extra["data-yi-animate"] = animate === "draw" && (variant !== "outline" || /[on]/.test(`${icon}`)) ? "reveal" : animate;
    if (title) {
        extra.role = "img";
        html = `<title>${escape(title)}</title>${html}`;
    }
    return [{ ...frame, ...extra }, html];
};

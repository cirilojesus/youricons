import * as icons from "../icons/index.js"; // lo genera "npm run build"
import { createAnimationCss } from "./animations.ts";
import { decorate } from "./decorate.ts";
import { drawVariant } from "./engine.ts";
import { toFontTag, usesFont } from "./font.ts";
import { toExportName } from "./names.ts";
import type { DrawOptions, IconOptions } from "./options.ts";
import { toSvg } from "./toSvg.ts";

/**
 * Devuelve el HTML del icono, o null si no existe. Lleva dentro todos los iconos y estilos:
 * en una página pesa menos usar el componente.
 *
 * `id` distingue los degradados y máscaras de dos iconos distintos en la misma página.
 */
export const createIcon = (name: string, options: IconOptions = {}, id?: string): string | null => {
    const icon = (icons as Record<string, string>)[toExportName(name)];
    if (icon === undefined) return null;

    if (usesFont(options)) return toFontTag(name, options);

    return createSvg(icon, options, id || name);
};

/** El HTML de un dibujo que no está en la librería, como los de la comunidad. */
export const createSvg = (icon: string, options: DrawOptions = {}, id = "icon"): string => {
    const { size = 24, variant = "outline", weight = "regular", corners = "round" } = options;
    // Sin caracteres que rompan url(#...)
    const uniqueId = `${id}-${variant}-${weight}-${corners}`;
    const html = drawVariant(icon, options, `yi-${uniqueId.replace(/[^\w-]/g, "_")}`);
    const frame = { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size, fill: "none" };
    // Lleva dentro su animación, para que se mueva también como archivo suelto
    const style = options.animate ? `<style>${createAnimationCss([options.animate])}</style>` : "";
    return toSvg(decorate(frame, style + html, icon, options));
};

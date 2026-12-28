import type { IconName } from "../icons/names.js"; // lo genera "npm run build"
import type { CORNERS } from "./corners.ts";

/** Grosores con nombre: ancho del trazo en la cuadrícula de 24. */
export const WEIGHTS = { thin: 1, light: 1.5, regular: 2, bold: 2.5, heavy: 3 };
export const VARIANTS = [
    "outline", "solid", "duotone", "pixel", "sketch", "ink", "bubble", "shadow", "3d", "neon", "gradient",
] as const;

export type Weight = keyof typeof WEIGHTS;
export type Corners = keyof typeof CORNERS;
export type Variant = (typeof VARIANTS)[number];
export type Mode = "svg" | "font";
export const FLIPS = ["horizontal", "vertical", "both"] as const;
export const ANIMATIONS = ["spin", "pulse", "bounce", "shake", "draw"] as const;
export type Flip = (typeof FLIPS)[number];
export type Animation = (typeof ANIMATIONS)[number];

/** Las opciones de un icono suelto, iguales en todos los frameworks. */
export type DrawOptions = {
    size?: number | string;
    color?: string;
    /** El estilo del dibujo. */
    variant?: Variant;
    /** Segundo color de duotone, shadow, 3d, neon y gradient. */
    secondaryColor?: string;
    /** Un nombre o el ancho del trazo. La fuente usa el grosor con nombre más cercano. */
    weight?: Weight | number;
    /** La forma de las esquinas. */
    corners?: Corners;
    /** Grados, en el sentido del reloj. */
    rotate?: number | string;
    /** Le da la vuelta, antes de girarlo. */
    flip?: Flip;
    /** "draw" se dibuja una vez; las demás se repiten. No se mueven si el sistema pide menos movimiento. */
    animate?: Animation;
    /** Lo que dicen los lectores de pantalla. Sin él, el icono es un adorno y lo ignoran. */
    title?: string;
};

/** Las opciones de un icono por nombre. */
export type IconOptions = DrawOptions & {
    /**
     * "font" necesita las fuentes que genera el comando "npx youricons".
     * "3d" con secondaryColor se dibuja siempre como SVG.
     */
    mode?: Mode;
};

/** Qué icono dibuja YIcon: uno de la librería, por su nombre, o el dibujo de uno que aún no está en ella. */
export type IconSource =
    | { name: IconName; mode?: Mode; icon?: undefined }
    | { icon: string; name?: undefined; mode?: undefined };

export const toStrokeWidth = (weight: Weight | number = "regular"): number =>
    WEIGHTS[weight as Weight] ?? (Number(weight) > 0 ? Number(weight) : WEIGHTS.regular);

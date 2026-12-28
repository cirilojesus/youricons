import { CORNERS } from "./corners.ts";
import { ANIMATIONS, VARIANTS, WEIGHTS } from "./options.ts";

/** Las clases de la fuente que no son iconos: "yi-solid", "yi-heavy", "yi-spin"… Un icono no puede llamarse así. */
const RESERVED = new Set<string>([
    ...VARIANTS, ...Object.keys(WEIGHTS), ...Object.keys(CORNERS), ...ANIMATIONS, "two-colors",
    "xs", "sm", "lg", "fw", "rotate-90", "rotate-180", "rotate-270", "flip-h", "flip-v",
]);

export const isReservedName = (name: string) => RESERVED.has(name);

import type { Role } from "./icons/types.ts";

/** La letra de cada papel en un icono compilado. Ninguna se usa en un path. */
export const ROLE_CODES: Record<Role, string> = {
    fill: "f",
    line: "i",
    cut: "k",
    shine: "w",
    solid: "o",
    hole: "b",
    inlay: "n",
    area: "r",
    gap: "g",
};

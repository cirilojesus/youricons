import type { DrawOptions } from "./options.ts";

export type Engine = { drawVariant(icon: string, options: DrawOptions, id: string): string };
/** Un archivo con algunos iconos: { YiHome: "fM3 10l9-7…" }. */
export type IconFile = Record<string, string>;

export const state: {
    /** null si no se pudo descargar. */
    engine?: Engine | null;
    /** En un servidor están todos los iconos desde el principio. */
    icons?: IconFile;
    /** En el navegador, los archivos que se han ido pidiendo. */
    files: (IconFile | Promise<void> | undefined)[];
} = { files: [] };

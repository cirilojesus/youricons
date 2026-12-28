// Lo que "npm run build" escribe en dist/icons, para poder comprobar los tipos antes de compilar

declare module "*/icons/loaders.js" {
    const loaders: (() => Promise<Record<string, string>>)[];
    export default loaders;
}

/** Todos los iconos: { YiHome: "fM3 10l9-7…" }. */
declare module "*/icons/index.js" {
    const icons: Record<string, string>;
    export = icons;
}

declare module "*/icons/names.js" {
    export type IconName = string;
    /** Ordenados por su código en la fuente. */
    export const iconNames: IconName[];
    export const codeNames: (IconName | "")[];
}

declare module "#youricons/engine" {}
declare module "#youricons/icons" {}

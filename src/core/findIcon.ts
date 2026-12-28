import "#youricons/icons"; // en un servidor carga ya todos los iconos; en el navegador no hace nada
import loaders from "../icons/loaders.js"; // lo genera "npm run build"
import { load } from "./load.ts";
import { getFileIndex, toExportName } from "./names.ts";
import { state } from "./state.ts";

/** El icono con ese nombre, undefined si no existe, o qué hay que esperar mientras se descarga. */
export const findIcon = (name: string): string | undefined | Promise<void> => {
    const { files, icons } = state;
    const index = getFileIndex(name);
    const file = icons ?? (files[index] ??= load(loaders[index]).then((loaded) => { files[index] = loaded; }));
    return file instanceof Promise ? file : file[toExportName(name)];
};

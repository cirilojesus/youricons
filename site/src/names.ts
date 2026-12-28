import { isReservedName } from "../../src/core/classes.ts";
import { toExportName } from "../../src/core/names.ts";
import { t } from "./i18n.ts";

export const isValidName = (name: string) => /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name) && name.length >= 2 && name.length <= 40;

/** Por qué no se puede usar un nombre para un icono nuevo, o undefined si se puede. */
export const findNameProblem = (name: string, taken: Iterable<string>) => {
    if (!isValidName(name)) return t("El nombre lleva minúsculas, números y guiones, y empieza por letra.");
    if (isReservedName(name)) {
        return t("\"{name}\" es una palabra reservada de youricons. Elige otro nombre.", { name });
    }
    const exported = toExportName(name);
    // "arrow-1" y "arrow1" se importarían igual: YiArrow1
    for (const other of taken) {
        if (toExportName(other) === exported) return t("Ya existe un icono llamado \"{name}\". Elige otro nombre.", { name: other });
    }
    return undefined;
};

/** De "Mi Icono.svg" a "mi-icono". */
export const toIconName = (text: string) =>
    text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\.svg$/, "")
        .replace(/[^a-z0-9]+/g, "-").replace(/^[^a-z]+|-+$/g, "").slice(0, 40);

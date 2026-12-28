import { createIcon, createSvg, iconNames, type DrawOptions, type IconOptions } from "youricons";
import communityData from "../data/community.json";
import iconData from "../data/icons.json";
import { CATEGORIES } from "./categories.ts";
import * as community from "./community.ts";
import { normalize } from "./dom.ts";
import { cleanSketch, isCompiledIcon } from "./sketch.ts";

export type Entry = {
    name: string;
    categories: string[];
    tags: string[];
    /** Quién lo subió. */
    author?: string;
    /** El dibujo compilado, si todavía no va en la librería. */
    icon?: string;
    /** Todo lo que se puede buscar. */
    search: string;
};
type Info = { categories?: string[]; tags?: string[]; author?: string };

const createEntry = (name: string, { categories = ["interface"], tags = [], author }: Info, icon?: string): Entry =>
    ({ name, categories, tags, author, icon, search: normalize([name, ...tags].join("\n")) });

const info: Record<string, Info> = { ...iconData, ...communityData };
export let entries: Entry[] = iconNames.map((name) => createEntry(name, info[name] ?? {}));

export const findEntry = (name: string) => entries.find((entry) => entry.name === name);

/** Los iconos propios. Los de la comunidad no cuentan: son los mismos envíos que se revisan. */
export const ownNames = iconNames.filter((name) => !Object.hasOwn(communityData, name));

/** Las categorías con iconos, y cuántos tiene cada una. */
export const countCategories = () => {
    const counts = new Map<string, number>();
    for (const { categories } of entries) for (const id of categories) counts.set(id, (counts.get(id) ?? 0) + 1);
    return CATEGORIES.filter(({ id }) => counts.has(id)).map((category) => ({ ...category, count: counts.get(category.id)! }));
};

let count = 0;
/** Cada dibujo lleva su propio id: en la página hay muchos iguales con distinto color. */
export const drawIcon = (icon: string, options: DrawOptions) => createSvg(icon, options, `c${count++}`);
export const drawName = (name: string, options: IconOptions) => createIcon(name, options, `n${count++}`) ?? "";
export const drawEntry = ({ name, icon }: Entry, options: DrawOptions) => (icon ? drawIcon(icon, options) : drawName(name, options));

/** El icono compilado de un envío. Lo guarda el admin al aprobar; si falta, se calcula aquí. */
const getIcon = async (submission: community.Submission) => {
    if (isCompiledIcon(submission.data)) return submission.data;
    const { toIcon } = await import("./toIcon.ts");
    return toIcon(cleanSketch(submission));
};

/** Añade los iconos aprobados que aún no están en la librería y quita los que se retiraron. */
export const loadCommunity = async () => {
    const approved = await community.listIcons("approved");
    const live = new Set(approved.map(({ name }) => name));
    entries = entries.filter(({ name }) => !Object.hasOwn(communityData, name) || live.has(name));

    const known = new Set(entries.map(({ name }) => name));
    for (const submission of approved) {
        const { name, category, tags, author } = submission;
        if (known.has(name)) continue;
        try {
            const icon = await getIcon(submission);
            if (!icon) continue;
            drawIcon(icon, { variant: "bubble" }); // si no se puede dibujar, no se enseña
            known.add(name);
            const categories = [...new Set(["community", category])].filter((id) => CATEGORIES.some((other) => other.id === id));
            entries.push(createEntry(name, { categories, tags, author }, icon));
        } catch (error) {
            console.warn(`Icono "${name}" de la comunidad:`, error);
        }
    }
};

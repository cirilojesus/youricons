import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, resolve } from "node:path";
import { toNamedWeight } from "../core/font.ts";
import { CORNERS } from "../core/corners.ts";
import { VARIANTS, WEIGHTS, type Corners, type Variant, type Weight } from "../core/options.ts";

const CODE = new Set([
    ".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs", ".mts", ".cts",
    ".vue", ".svelte", ".astro", ".html", ".htm", ".md", ".mdx", ".php",
]);
const SKIPPED = new Set(["node_modules", "dist", "build", "out", "coverage"]);

const readCode = function* (path: string, output: string): Generator<string> {
    if (resolve(path) === output) return;
    if (!statSync(path).isDirectory()) {
        if (CODE.has(extname(path))) yield readFileSync(path, "utf8");
        return;
    }
    for (const entry of readdirSync(path, { withFileTypes: true })) {
        if (entry.name.startsWith(".") || SKIPPED.has(entry.name)) continue;
        if (entry.isDirectory() || entry.isFile()) yield* readCode(join(path, entry.name), output);
    }
};

export type Usage = { icons: string[]; variants: Variant[]; weights: Weight[]; corners: Corners[] };

/**
 * Busca en el código los iconos y opciones que usa. Cuenta cualquier texto entre comillas que
 * coincida con un nombre: puede sobrar alguno, pero encuentra también los que están en listas.
 */
export const scan = (paths: string[], output: string, names: readonly string[]): Usage => {
    const words = new Set<string>();
    const weights = new Set<Weight>(["regular"]);
    for (const path of paths) {
        for (const code of readCode(path, output)) {
            for (const [, word] of code.matchAll(/(?<=["'`\s])(?:yi-)?([a-z0-9-]+)(?=["'`])/g)) words.add(word);
            for (const [, word] of code.matchAll(/\byi-([a-z0-9-]+)/g)) words.add(word);
            // <span class="yi">home</span>
            for (const [, word] of code.matchAll(/\byi\b[^<>]*>\s*([a-z0-9-]+)\s*</g)) words.add(word);
            // weight={1.5}, :weight="1.5", weight: 1.5
            for (const [, width] of code.matchAll(/\bweight\]?\s*[=:]\s*["'{]*([\d.]+)/g)) weights.add(toNamedWeight(Number(width)));
        }
    }
    const used = <T extends string>(options: readonly T[], base?: T) =>
        options.filter((option) => option === base || words.has(option));
    return {
        icons: used(names),
        variants: used(VARIANTS, "outline"),
        weights: (Object.keys(WEIGHTS) as Weight[]).filter((weight) => weights.has(weight) || words.has(weight)),
        corners: used(Object.keys(CORNERS) as Corners[], "round"),
    };
};

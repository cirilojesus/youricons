#!/usr/bin/env node
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { parseArgs } from "node:util";
import { isMainThread } from "node:worker_threads";
import { FIRST_CODE } from "../core/codes.ts";
import { toExportName } from "../core/names.ts";
import { CORNERS } from "../core/corners.ts";
import { VARIANTS, WEIGHTS, type Corners, type Weight } from "../core/options.ts";
import * as allIcons from "../icons/index.js";
import { codeNames, iconNames } from "../icons/names.js";
import { createCss } from "./font/css.ts";
import { hasOwnTubes } from "./font/glyphs.ts";
import { buildFonts, listenForFonts, type FontRequest } from "./font/pool.ts";
import { scan } from "./scan.ts";

const HELP = `Genera las fuentes de youricons solo con los iconos y estilos que usa tu proyecto.

  npx youricons [carpetas]

Busca en las carpetas indicadas (por defecto, src o la actual) y escribe el resultado en "youricons".

  --out <carpeta>      dónde escribir las fuentes
  --icons <a,b>        añade iconos que no aparecen escritos en el código, o "all"
  --variants <a,b>     añade estilos, o "all"
  --weights <a,b>      añade grosores, o "all"
  --corners <a,b>      añade esquinas, o "all"
  --native, --web      para React Native o para la web (por defecto, según package.json)
`;

class UsageError extends Error {}

const usesPackage = (name: string) => {
    if (!existsSync("package.json")) return false;
    const { dependencies = {}, devDependencies = {} } = JSON.parse(readFileSync("package.json", "utf8"));
    return name in { ...dependencies, ...devDependencies };
};

/** Lo encontrado en el código más lo pedido a mano, en el orden de `options`. */
const withExtra = <T extends string>(options: readonly T[], found: T[], extra = "", flag: string): T[] => {
    if (extra === "all") return [...options];
    const asked = extra.split(",").map((text) => text.trim()).filter(Boolean);
    const unknown = asked.filter((name) => !options.includes(name as T));
    if (unknown.length) throw new UsageError(`${flag}: no existe ${unknown.map((name) => `"${name}"`).join(", ")}`);
    return options.filter((option) => found.includes(option) || asked.includes(option));
};

/**
 * Con Expo, las fuentes se cargan al abrir la app con "expo-font", que ya viene en "expo". Sin Expo
 * van dentro de la app, y React Native las encuentra por el nombre del archivo.
 */
const createNativeIndex = (isExpo: boolean, fonts: FontRequest[], names: string[], codes: Map<string, number>) => {
    const tree: Record<string, Record<string, string[]>> = {};
    for (const { variant, weight, corners } of fonts) {
        const file = isExpo ? `require("./fonts/youricons-${variant}-${weight}-${corners}.ttf")` : "true";
        ((tree[variant] ??= {})[corners] ??= []).push(`${weight}: ${file}`);
    }
    const variants = Object.entries(tree).map(([variant, byCorners]) => {
        const lines = Object.entries(byCorners).map(([corners, entries]) => `      ${corners}: { ${entries.join(", ")} },`);
        return `    "${variant}": {\n${lines.join("\n")}\n    },`;
    });
    return `// Generado por "npx youricons". No lo edites.
${isExpo ? `import { useFonts } from "expo-font";\n` : ""}import { registerFonts } from "youricons/native";

registerFonts({
${isExpo ? "  useFonts,\n" : ""}  codepoints: { ${names.map((name) => `"${name}": ${codes.get(name)}`).join(", ")} },
  files: {
${variants.join("\n")}
  },
});
`;
};

/** Borra las fuentes de la vez anterior, y nada más. */
const clean = (output: string) => {
    if (!existsSync(output)) return;
    const pattern = new RegExp(
        `^(?:youricons-)?(${VARIANTS.join("|")})-(${Object.keys(WEIGHTS).join("|")})-(${Object.keys(CORNERS).join("|")})\\.(woff2|ttf)$`,
    );
    for (const file of readdirSync(output)) if (pattern.test(file)) rmSync(join(output, file));
};

const run = async () => {
    const { values, positionals } = parseArgs({
        allowPositionals: true,
        options: {
            out: { type: "string", default: "youricons" },
            icons: { type: "string" },
            variants: { type: "string" },
            weights: { type: "string" },
            corners: { type: "string" },
            native: { type: "boolean" },
            web: { type: "boolean" },
            help: { type: "boolean", short: "h" },
        },
    });
    if (values.help) {
        console.log(HELP);
        return;
    }
    const output = resolve(values.out);
    const folders = positionals.length ? positionals : [existsSync("src") ? "src" : "."];
    const missing = folders.find((folder) => !existsSync(folder));
    if (missing) throw new UsageError(`No existe la carpeta "${missing}"`);

    const found = scan(folders, output, iconNames);
    const names = withExtra(iconNames, found.icons, values.icons, "--icons");
    const variants = withExtra(VARIANTS, found.variants, values.variants, "--variants");
    const weights = withExtra(Object.keys(WEIGHTS) as Weight[], found.weights, values.weights, "--weights");
    const corners = withExtra(Object.keys(CORNERS) as Corners[], found.corners, values.corners, "--corners");
    if (names.length === 0) {
        throw new UsageError(`No encontré ningún icono en ${folders.join(", ")}. Indica otra carpeta o usa --icons home,user`);
    }

    const isExpo = usesPackage("expo") || usesPackage("expo-font");
    const isNative = values.native ?? (values.web ? false : usesPackage("react-native"));
    const codes = new Map<string, number>(codeNames.map((name, i) => [name, FIRST_CODE + i]));
    const icons = names.map((name) =>
        ({ name, code: codes.get(name)!, icon: (allIcons as Record<string, string>)[toExportName(name)] }));
    const requests = variants
        // En web, "gradient" usa los glifos de "solid"
        .map((variant) => (variant === "gradient" && !isNative ? "solid" : variant))
        .filter((variant, i, all) => all.indexOf(variant) === i)
        .flatMap((variant) => weights.flatMap((weight) => corners.map((corner): FontRequest =>
            ({
                variant, weight, corners: corner, format: isNative ? "ttf" : "woff2",
                // En web, los demás salen de la fuente "outline"
                icons: variant === "neon" && !isNative ? icons.filter(({ icon }) => hasOwnTubes(icon)) : icons,
            }))))
        .filter((request) => request.icons.length);

    const cache = join(existsSync("node_modules") ? "node_modules/.cache" : output, "youricons");
    const fonts = await buildFonts(requests, cache, (left) => console.log(`  faltan ${left} fuentes…`));
    if (cache.startsWith(output)) rmSync(cache, { recursive: true });

    // Las de React Native van aparte para poder enlazar la carpeta entera a la app
    const folder = isNative ? join(output, "fonts") : output;
    mkdirSync(folder, { recursive: true });
    clean(output);
    clean(folder);
    requests.forEach(({ variant, weight, corners: corner, format }, i) =>
        writeFileSync(join(folder, `${isNative ? "youricons-" : ""}${variant}-${weight}-${corner}.${format}`), fonts[i]));
    const entry = isNative ? "index.ts" : "font.css";
    writeFileSync(join(output, entry), isNative
        ? createNativeIndex(isExpo, requests, names, codes)
        : createCss(requests, new Map(names.map((name) => [name, codes.get(name)!]))));

    const size = fonts.reduce((sum, font) => sum + font.length, 0) / 1000;
    const path = relative("", join(output, isNative ? "" : entry)).replaceAll("\\", "/");
    console.log(`${names.length} iconos en ${fonts.length} fuentes, ${size.toFixed(1)} KB en total` +
        ` (${(size / fonts.length).toFixed(1)} KB cada una).\nImpórtalas una vez: import "./${path}"`);
    if (isNative && !isExpo) {
        console.log(`Inclúyelas en la app y vuelve a compilarla: npx react-native-asset -a ./${path}/fonts`);
    }
};

if (isMainThread) {
    run().catch((error) => {
        const isUsage = error instanceof UsageError || String(error.code).startsWith("ERR_PARSE_ARGS");
        console.error(isUsage ? `${error.message}\n\n${HELP}` : error);
        process.exitCode = 1;
    });
} else {
    listenForFonts();
}

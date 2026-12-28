import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { FIRST_CODE } from "../../src/core/codes.ts";
import { icons, fixedIcons, type IconName } from "../../src/core/icons/index.ts";
import { isReservedName } from "../../src/core/classes.ts";
import { FILE_COUNT, getFileIndex, toExportName } from "../../src/core/names.ts";
import { encodeIcon } from "./encode.ts";

/** Los componentes que se pueden importar sueltos en cada framework. */
const FRAMEWORKS = {
    react: { type: "FunctionComponent<IconProps>", from: "react", props: "./Icon.js", extension: "js" },
    vue: { type: "FunctionalComponent<IconProps>", from: "vue", props: "./createIconComponent.js", extension: "js" },
    svelte: { type: "Component<IconProps>", from: "svelte", props: "./createIconComponent.js", extension: "js" },
    native: { type: "FunctionComponent<IconProps>", from: "react", props: "./Icon", extension: "ts" },
};
const YICON = {
    react: `export { YIcon } from "./YIcon.js";`,
    vue: `export { YIcon } from "./YIcon.js";`,
    svelte: `export { default as YIcon } from "./YIcon.svelte";`,
    native: `export { YIcon } from "./YIcon";\nexport { registerFonts } from "./registry";`,
};
/** Cuántos archivos por nombre comparten uno de iconos sueltos. */
const GROUP_SIZE = 8;

// Guarda este archivo en git: mantiene fijo el código de cada icono en la fuente
const codepointsFile = new URL("codepoints.json", import.meta.url);
// Iconos de la comunidad que se retiraron: su código no se reutiliza. Lo escribe "npm run community"
const retiredFile = new URL("retired.json", import.meta.url);

/**
 * Todos los nombres, por su código: uno nuevo va al final y los demás nunca cambian, porque hay quien
 * los tiene escritos en su CSS. "" es un hueco: un icono retirado o un código que ya se saltaba la primera versión.
 */
const getNames = () => {
    const codepoints: Record<string, string> = JSON.parse(readFileSync(codepointsFile, "utf8"));
    const retired = new Set<string>(JSON.parse(readFileSync(retiredFile, "utf8")));
    const names: string[] = [];
    for (const [name, code] of Object.entries(codepoints)) {
        const index = parseInt(code, 16) - FIRST_CODE;
        if (!(index >= 0) || names[index] !== undefined) throw new Error(`El código de "${name}" no es válido o está repetido`);
        if (!Object.hasOwn(icons, name) && !retired.has(name)) throw new Error(`Falta "${name}", que ya tiene un código`);
        names[index] = name;
    }
    for (const name of Object.keys(icons)) {
        if (Object.hasOwn(codepoints, name)) continue;
        codepoints[name] = (FIRST_CODE + names.length).toString(16);
        names.push(name);
    }
    writeFileSync(codepointsFile, JSON.stringify(codepoints, null, 2) + "\n");
    return Array.from(names, (name) => (name && Object.hasOwn(icons, name) ? name as IconName : ""));
};

const getExports = (names: IconName[]) => {
    const exports = new Map<string, IconName>();
    for (const name of names) {
        if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name)) {
            throw new Error(`Nombre "${name}" no válido: usa minúsculas, números y guiones, y empieza por letra`);
        }
        if (isReservedName(name)) throw new Error(`"${name}" ya es una clase de la fuente: yi-${name}`);
        const exported = toExportName(name);
        if (exports.has(exported)) throw new Error(`"${name}" se importaría como ${exported}, que ya existe`);
        exports.set(exported, name);
    }
    return exports;
};

/** Escribe en `dist` los iconos compilados y los componentes sueltos de cada framework. */
export const generateIcons = (dist: URL) => {
    const codeNames = getNames();
    const names = codeNames.filter((name) => name !== "");
    const exports = getExports(names);
    const folder = new URL("icons/", dist);
    mkdirSync(folder, { recursive: true });
    const write = (file: string, text: string) => writeFileSync(new URL(file, folder), text + "\n");

    // Cada icono está dos veces: en un archivo que se descarga al pedirlo por nombre (05a.js) y en
    // otro para importarlo suelto (05.js). Si fuera el mismo, esbuild metería todos en la página.
    // Con estos nombres npm los guarda seguidos, y al comprimir el paquete la copia no ocupa casi nada.
    const groups = Array.from({ length: FILE_COUNT / GROUP_SIZE }, (_, group) => ({
        id: String(group).padStart(2, "0"),
        parts: Array.from({ length: GROUP_SIZE }, (): string[] => []),
    }));
    for (const [exported, name] of exports) {
        const index = getFileIndex(name);
        const line = `export const ${exported}=${JSON.stringify(encodeIcon(icons[name], fixedIcons.has(name)))};`;
        groups[Math.floor(index / GROUP_SIZE)].parts[index % GROUP_SIZE].push(line);
    }
    const loaders: string[] = [];
    for (const { id, parts } of groups) {
        write(`${id}.js`, parts.flat().join("\n"));
        parts.forEach((lines, i) => {
            const file = `${id}${String.fromCharCode(97 + i)}.js`;
            write(file, lines.join("\n") || "export {};");
            loaders.push(`()=>import("./${file}")`);
        });
    }
    write("loaders.js", `export default [\n${loaders.join(",\n")}\n];`);
    write("index.js", groups.map(({ id }) => `export * from "./${id}.js";`).join("\n"));
    write("names.js", names.length === codeNames.length
        ? `export const iconNames="${names.join(" ")}".split(" ");\nexport {iconNames as codeNames};`
        : `export const codeNames="${codeNames.join(" ")}".split(" ");\nexport const iconNames=/*#__PURE__*/codeNames.filter(Boolean);`);
    write("names.d.ts", `export type IconName = ${names.map((name) => `"${name}"`).join("|")};
/** Ordenados por su código en la fuente. */
export declare const iconNames: IconName[];
/** El primero lleva el código FIRST_CODE y así en adelante. "" es un hueco. */
export declare const codeNames: (IconName | "")[];`);

    const list = [...exports.keys()];
    write("index.d.ts", `export declare const ${list.map((name) => `${name}: string`).join(", ")};`);

    for (const [framework, { type, from, props, extension }] of Object.entries(FRAMEWORKS)) {
        const target = new URL(`frameworks/${framework}/`, dist);
        const [typeName] = type.split("<");
        const isNative = framework === "native";
        const local = isNative ? "./createIconComponent" : "./createIconComponent.js";
        const types = [
            `export type { IconProps } from "${props}";`,
            ...(framework === "react" || isNative ? [`export type { YIconProps } from "${isNative ? "./YIcon" : "./YIcon.js"}";`] : []),
            `export type { IconName } from "../../icons/names.js";`,
        ];
        writeFileSync(new URL(`index.${extension}`, target), [
            YICON[framework as keyof typeof YICON],
            ...(isNative ? types : []),
            `import { createIconComponent as c } from "${local}";`,
            `import * as i from "../../icons/index.js";`,
            ...list.map((name) => `export const ${name}=/*#__PURE__*/c(i.${name});`),
        ].join("\n") + "\n");
        if (isNative) continue;
        writeFileSync(new URL("index.d.ts", target), [
            YICON[framework as keyof typeof YICON],
            ...types,
            `import type { ${typeName} } from "${from}";`,
            `import type { IconProps } from "${props}";`,
            `type IconComponent = ${type};`,
            `export declare const ${list.map((name) => `${name}: IconComponent`).join(", ")};`,
        ].join("\n") + "\n");
    }

    // En Angular, los iconos sueltos se pasan a YIcon: <YIcon [icon]="YiHome" />
    const angular = new URL("frameworks/angular/", dist);
    writeFileSync(new URL("index.js", angular), `export { YIcon } from "./YIcon.js";\nexport * from "../../icons/index.js";\n`);
    writeFileSync(new URL("index.d.ts", angular), `export { YIcon } from "./YIcon.js";
export type { IconName } from "../../icons/names.js";
export * from "../../icons/index.js";
`);
    return names.length;
};

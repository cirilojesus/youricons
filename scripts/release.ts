import { execFileSync } from "node:child_process";
import { appendFileSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { icons } from "../src/core/icons/index.ts";

/*
 * Prepara una versión nueva: trae los iconos aprobados en la web y sube la versión. No publica nada: eso lo hace
 * .github/workflows/release.yml, que se lanza con el botón del panel.
 *
 * Sin iconos nuevos no hace nada, salvo con --force o si la versión de package.json aún no está en npm.
 */
const PACKAGES = ["youricons", "youricons-css"];
const root = fileURLToPath(new URL("../", import.meta.url));
const read = (file: string) => readFileSync(root + file, "utf8");
const readJson = (file: string) => JSON.parse(read(file));
const writeJson = (file: string, data: unknown) => writeFileSync(root + file, JSON.stringify(data, null, 2) + "\n");
const output = (key: string, value: string) => {
    if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `${key}=${value}\n`);
};

const getPublished = async (name: string): Promise<string[]> => {
    const response = await fetch(`https://registry.npmjs.org/${name}`);
    if (response.status === 404) return [];
    if (!response.ok) throw new Error(`npm respondió ${response.status} al mirar ${name}`);
    const { versions = {}, time = {} } = await response.json() as { versions?: object; time?: object };
    // "time" guarda también las versiones borradas, que npm no deja volver a usar
    return [...Object.keys(versions), ...Object.keys(time)];
};

const COMMUNITY = ["src/core/icons/community.ts", "site/data/community.json"];
const readCommunity = () => COMMUNITY.map(read).join("\n");
const countCommunity = () => Object.keys(readJson("site/data/community.json")).length;

const { version: current } = readJson("package.json") as { version: string };
const published = await Promise.all(PACKAGES.map(getPublished));
const isNew = published.every((versions) => !versions.includes(current));
const isComplete = published.every((versions) => versions.includes(current));

const before = readCommunity();
const ownCount = Object.keys(icons).length - countCommunity();
const oldCount = Object.keys(icons).length;
execFileSync(process.execPath, ["scripts/community.ts"], { cwd: root, stdio: "inherit" });

if (before === readCommunity() && isComplete && !process.argv.includes("--force")) {
    console.log("No hay iconos nuevos: no se publica nada.");
    output("changed", "false");
    process.exit();
}

// La siguiente que no esté en ninguno de los dos: si una publicación se quedó a medias, no se mezclan versiones
let version = current;
if (!isNew) {
    const [major, minor, patch] = current.split(".").map(Number);
    let next = patch + 1;
    while (published.some((versions) => versions.includes(`${major}.${minor}.${next}`))) next++;
    version = `${major}.${minor}.${next}`;
}

// Los códigos de la versión anterior quedan fijados en las pruebas
writeJson("tests/published-codes.json", { ...readJson("tests/published-codes.json"), ...readJson("scripts/icons/codepoints.json") });

const count = ownCount + countCommunity();
const formats = [",", "."].map((separator) => (value: number) => String(value).replace(/\B(?=(\d{3})+$)/g, separator));
for (const file of ["package.json", "README.md", "README.es.md", "CONTRIBUTING.md"]) {
    let text = read(file).replaceAll(`youricons-css@${current}`, `youricons-css@${version}`);
    for (const format of formats) text = text.replaceAll(`${format(oldCount)} icon`, `${format(count)} icon`);
    writeFileSync(root + file, text);
}
if (version !== current) {
    const lock = readJson("package-lock.json");
    lock.version = lock.packages[""].version = version;
    writeJson("package-lock.json", lock);
    writeJson("package.json", { ...readJson("package.json"), version });
}

console.log(`Versión ${version}, con ${count} iconos.`);
output("changed", "true");
output("version", version);

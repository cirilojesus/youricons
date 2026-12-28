import { readFileSync, writeFileSync } from "node:fs";
import { readParts } from "../src/core/drawing.ts";
import { community } from "../src/core/icons/community.ts";
import { icons } from "../src/core/icons/index.ts";
import type { Role } from "../src/core/icons/types.ts";
import { ROLE_CODES } from "../src/core/roles.ts";
import { findNameProblem } from "../site/src/names.ts";
import { cleanSketch, isCompiledIcon } from "../site/src/sketch.ts";
import { toIcon } from "../site/src/toIcon.ts";

// Trae los iconos aprobados en la web y los mete en la librería. Después: npm run build

const CONFIG = new URL("../site/data/firebase.json", import.meta.url);
const ICONS = new URL("../src/core/icons/community.ts", import.meta.url);
const INFO = new URL("../site/data/community.json", import.meta.url);
const RETIRED = new URL("icons/retired.json", import.meta.url);
const CODEPOINTS = new URL("icons/codepoints.json", import.meta.url);
const MAX = 2000;

type Value = {
    stringValue?: string;
    integerValue?: string;
    doubleValue?: number;
    arrayValue?: { values?: Value[] };
    mapValue?: { fields?: Record<string, Value> };
};
/** De los valores con tipo de la API de Firestore a valores normales. */
const toPlain = (value: Value): unknown => {
    if (value.arrayValue) return (value.arrayValue.values ?? []).map(toPlain);
    if (value.mapValue) return toObject(value.mapValue.fields ?? {});
    return value.stringValue ?? value.doubleValue ?? (value.integerValue === undefined ? undefined : Number(value.integerValue));
};
const toObject = (fields: Record<string, Value>): Record<string, unknown> =>
    Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, toPlain(value)]));

/** Los aprobados son de lectura pública: no hace falta ninguna clave privada. */
const fetchApproved = async () => {
    const { projectId, apiKey } = JSON.parse(readFileSync(CONFIG, "utf8"));
    const response = await fetch(
        `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents:runQuery?key=${apiKey}`,
        {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({
                structuredQuery: {
                    from: [{ collectionId: "submissions" }],
                    where: { fieldFilter: { field: { fieldPath: "status" }, op: "EQUAL", value: { stringValue: "approved" } } },
                    orderBy: [{ field: { fieldPath: "createdAt" }, direction: "DESCENDING" }],
                    limit: MAX,
                },
            }),
        },
    );
    if (!response.ok) throw new Error(`Firestore respondió ${response.status}: ${await response.text()}`);
    const rows = await response.json() as { document?: { fields: Record<string, Value> } }[];
    return rows.flatMap(({ document }) => (document ? [toObject(document.fields)] : []));
};

const ROLES = Object.fromEntries(Object.entries(ROLE_CODES).map(([role, code]) => [code, role as Role]));

/** El icono compilado, escrito como los demás de src/core/icons. */
const toSource = (name: string, icon: string) => {
    const elements = [...readParts(icon)].map(([, code, width, d]) => {
        const attrs = `{ d: ${JSON.stringify(d)}${width ? `, strokeWidth: ${Number(width)}` : ""} }`;
        return `        ["path", ${attrs}${ROLES[code] === "line" ? "" : `, "${ROLES[code]}"`}],`;
    });
    return `    ${/^\w+$/.test(name) ? name : `"${name}"`}: [\n${elements.join("\n")}\n    ],`;
};

const text = (value: unknown, max: number) => (typeof value === "string" ? value.slice(0, max) : "");
const taken = Object.keys(icons).filter((name) => !Object.hasOwn(community, name));
const found = new Map<string, { icon: string; info: object }>();
const skipped: string[] = [];
for (const submission of await fetchApproved()) {
    const name = text(submission.name, 40);
    const problem = findNameProblem(name, [...taken, ...found.keys()]);
    if (problem) {
        skipped.push(`  ${name}: ${problem}`);
        continue;
    }
    // Los aprobados en la web anterior no traen el icono compilado
    const icon = isCompiledIcon(submission.data) ? submission.data : toIcon(cleanSketch(submission));
    if (!icon) {
        skipped.push(`  ${name}: el dibujo está vacío`);
        continue;
    }
    const category = text(submission.category, 30);
    const tags = (Array.isArray(submission.tags) ? submission.tags : []).map((tag) => text(tag, 30)).filter(Boolean);
    found.set(name, {
        icon,
        info: { author: text(submission.author, 60), categories: [...new Set(["community", category])].filter(Boolean), tags },
    });
}
const list = [...found].sort(([a], [b]) => (a < b ? -1 : 1));

writeFileSync(ICONS, `import { defineIcons } from "./types.ts";

// Iconos enviados desde la web y aprobados. Lo escribe "npm run community": no lo edites.
export const community = defineIcons({
${list.map(([name, { icon }]) => toSource(name, icon)).join("\n\n")}
});
`);
writeFileSync(INFO, JSON.stringify(Object.fromEntries(list.map(([name, { info }]) => [name, info])), null, 2) + "\n");

// Un icono que ya tenía código y se ha retirado deja su hueco, para no mover los códigos de los demás
const before = Object.keys(community);
const removed = before.filter((name) => !found.has(name));
const codepoints = JSON.parse(readFileSync(CODEPOINTS, "utf8"));
const retired = new Set<string>([...JSON.parse(readFileSync(RETIRED, "utf8")), ...removed.filter((name) => Object.hasOwn(codepoints, name))]);
writeFileSync(RETIRED, JSON.stringify([...retired].filter((name) => !found.has(name)).sort(), null, 2) + "\n");

const added = list.map(([name]) => name).filter((name) => !before.includes(name));
console.log(`${list.length} iconos de la comunidad.`);
if (added.length) console.log(`Nuevos: ${added.join(", ")}`);
if (removed.length) console.log(`Retirados: ${removed.join(", ")}`);
if (skipped.length) console.log(`Sin añadir:\n${skipped.join("\n")}`);
console.log("Para compilarlos: npm run build");

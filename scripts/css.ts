import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

/*
 * El paquete "youricons-css": el CSS y las fuentes ya hechas, con todos los estilos y grosores,
 * para usar los iconos con un <link>. Va aparte para que "youricons" siga siendo ligero. Las esquinas distintas de "round" multiplicarían el peso por cuatro:
 * para esas está "npx youricons".
 */
const root = fileURLToPath(new URL("../", import.meta.url));
const folder = `${root}dist-css`;
rmSync(folder, { recursive: true, force: true });
mkdirSync(folder, { recursive: true });
execFileSync(process.execPath, [
    "dist/cli/index.js", folder, "--web", "--out", folder,
    "--icons", "all", "--variants", "all", "--weights", "all",
], { cwd: root, stdio: ["ignore", "ignore", "inherit"] });

const css = readFileSync(`${folder}/font.css`, "utf8")
    .replace(/\/\*.*?\*\//gs, "")
    .replace(/\s*\n\s*/g, "")
    .replace(/\s*([{};])\s*/g, "$1")
    .replace(/;}/g, "}");
rmSync(`${folder}/font.css`);
writeFileSync(`${folder}/youricons.css`, `/*! youricons | MIT */\n${css}\n`);
writeFileSync(`${folder}/youricons.d.ts`, "export {};\n");

// Siempre la misma versión que "youricons": así las dos tienen los mismos iconos
const { version, private: isPrivate, homepage, repository, bugs } = JSON.parse(readFileSync(`${root}package.json`, "utf8"));
writeFileSync(`${folder}/package.json`, JSON.stringify({
    name: "youricons-css",
    version,
    private: isPrivate,
    description: "CSS and ready-made icon fonts for youricons",
    license: "MIT",
    homepage,
    repository,
    bugs,
    type: "module",
    sideEffects: ["*.css"],
    style: "./youricons.css",
    jsdelivr: "./youricons.css",
    unpkg: "./youricons.css",
    exports: {
        ".": { types: "./youricons.d.ts", default: "./youricons.css" },
        "./youricons.css": "./youricons.css",
        "./package.json": "./package.json",
    },
}, null, 2) + "\n");
copyFileSync(`${root}LICENSE`, `${folder}/LICENSE`);
writeFileSync(`${folder}/README.md`, `# youricons-css

The CSS and ready-made fonts of [youricons](https://www.npmjs.com/package/youricons), to use the icons without installing anything:

\`\`\`html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/youricons-css@${version}/youricons.css" />

<i class="yi yi-home yi-heavy"></i>
\`\`\`

To serve it from your own site, install it and use \`import "youricons-css"\`.

In an npm project, [youricons](https://www.npmjs.com/package/youricons) is better: \`npx youricons\` creates a font with only the icons you use.
`);
console.log("Paquete youricons-css en dist-css");

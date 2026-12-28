import { execFileSync } from "node:child_process";
import { chmodSync, cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { rolldown } from "rolldown";
import { generateIcons } from "./icons/generate.ts";
import { generateStyles } from "./icons/styles.ts";

const source = new URL("../src/", import.meta.url);
const dist = new URL("../dist/", import.meta.url);
const ngc = new URL("../node_modules/@angular/compiler-cli/bundles/src/bin/ngc.js", import.meta.url);

rmSync(dist, { recursive: true, force: true });
execFileSync(process.execPath, [fileURLToPath(ngc), "-p", fileURLToPath(source)], { stdio: "inherit" });

// Metro y el compilador de Svelte trabajan con los archivos originales
for (const framework of ["native", "svelte"]) {
    cpSync(new URL(`frameworks/${framework}/`, source), new URL(`frameworks/${framework}/`, dist), { recursive: true });
}
const count = generateIcons(dist);
await generateStyles(dist);

// import "youricons/css", y las páginas que ya enlazan este archivo: las fuentes, que pesan, llegan desde el CDN
const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
mkdirSync(new URL("css/", dist));
for (const file of ["youricons.css", "youricons.min.css"]) {
    writeFileSync(new URL(`css/${file}`, dist), `@import url("https://cdn.jsdelivr.net/npm/youricons-css@${version}/youricons.css");\n`);
}
writeFileSync(new URL("css/youricons.d.ts", dist), "export {};\n");

// Para usar <your-icon> con un <script> normal desde un CDN. Los iconos y los estilos se piden aparte, al usarlos
const script = await rolldown({
    input: fileURLToPath(new URL("frameworks/web/index.js", dist)),
    platform: "browser",
    plugins: [{
        name: "separate-files",
        resolveId: (id) => {
            const [file] = /[^/]+$/.exec(id)!;
            if (/^\d+[a-h]\.js$/.test(file)) return { id: `./icons/${file}`, external: true };
            return /^(engine|animations)\.js$/.test(file) ? { id: `./core/${file}`, external: true } : null;
        },
    }],
});
await script.write({ file: fileURLToPath(new URL("youricons.js", dist)), minify: true, format: "iife", name: "youricons" });

// El comando va en un solo archivo, con sus dependencias dentro: quien lo usa no instala nada más
const bundle = await rolldown({
    input: fileURLToPath(new URL("cli/index.ts", source)),
    platform: "node",
    external: /\/icons\/(index|names)\.js$/,
});
const command = fileURLToPath(new URL("cli/index.js", dist));
await bundle.write({ file: command, minify: true, format: "esm" });
chmodSync(command, 0o755);

console.log(`${count} iconos compilados`);

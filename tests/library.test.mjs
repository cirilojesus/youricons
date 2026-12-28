// Prueba lo que se publica, en dist. Antes: npm run build
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createSSRApp, h } from "vue";
import { renderToString } from "vue/server-renderer";
import { ANIMATIONS, CORNERS, createIcon, iconNames, VARIANTS, WEIGHTS } from "youricons";
import * as react from "youricons/react";
import * as vue from "youricons/vue";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const readJson = (path) => JSON.parse(read(path));

test("los códigos de fuente publicados no cambian", () => {
    const codes = readJson("scripts/icons/codepoints.json");
    for (const [name, code] of Object.entries(readJson("tests/published-codes.json"))) {
        assert.equal(codes[name], code, `${name} tenía el código ${code}`);
    }
    assert.equal(new Set(Object.values(codes)).size, Object.keys(codes).length, "hay códigos repetidos");
});

test("todos los iconos se dibujan en todos los estilos", () => {
    for (const name of iconNames) {
        for (const variant of VARIANTS) {
            const svg = createIcon(name, { variant });
            assert.match(svg, /^<svg.*<(path|circle|rect|g|use)\b.*<\/svg>$/s, `${name} en ${variant} está vacío`);
            assert.doesNotMatch(svg, /NaN|undefined|Infinity/, `${name} en ${variant}`);
        }
    }
});

test("los estilos a mano funcionan con todas las esquinas", () => {
    for (const name of iconNames) {
        for (const variant of ["sketch", "ink"]) {
            for (const corners of Object.keys(CORNERS)) {
                assert.doesNotMatch(createIcon(name, { variant, corners }), /NaN|undefined|Infinity/, `${name} en ${variant}, ${corners}`);
            }
        }
    }
});

test("el grosor y las esquinas cambian el dibujo", () => {
    const count = (options) => new Set(options.map((option) => createIcon("home", option))).size;
    assert.equal(count(Object.keys(WEIGHTS).map((weight) => ({ weight }))), 5);
    assert.equal(count(Object.keys(CORNERS).map((corners) => ({ corners }))), 4);
});

test("lo que escribe quien usa el icono no puede inyectar HTML", () => {
    const attack = `"><script>alert(1)</script>`;
    for (const mode of ["svg", "font"]) {
        const html = createIcon("home", { mode, title: attack, color: attack, size: attack, secondaryColor: attack });
        assert.doesNotMatch(html, /<script/, mode);
    }
    assert.equal(createIcon("no-existe"), null);
});

test("todas las rutas del paquete existen", () => {
    const check = (target) => {
        if (typeof target === "object") Object.values(target).forEach(check);
        else if (!target.includes("*")) assert.ok(existsSync(new URL(target, root)), target);
    };
    const { exports, imports, bin } = readJson("package.json");
    [exports, imports, bin].forEach(check);
    assert.equal(exports["./react-native"], exports["./native"]);
    assert.deepEqual(exports["./element"], exports["./web"]);
});

test("React y Vue dibujan lo mismo suelto que por nombre", async () => {
    const options = { size: 32, variant: "duotone", weight: "bold", color: "red" };
    const single = renderToStaticMarkup(createElement(react.YiHome, options));
    const byName = renderToStaticMarkup(createElement(react.YIcon, { name: "home", ...options }));
    assert.match(single, /<svg.*<path/);
    assert.equal(byName, single);
    assert.match(await renderToString(createSSRApp({ render: () => h(vue.YIcon, { name: "home", ...options }) })), /<svg.*<path/);
    const font = renderToStaticMarkup(createElement(react.YIcon, { name: "home", mode: "font", variant: "solid" }));
    assert.match(font, /class="yi yi-home yi-solid"/);
});

test("npx youricons crea la fuente con las clases de siempre", () => {
    const folder = mkdtempSync(join(tmpdir(), "youricons-"));
    try {
        writeFileSync(join(folder, "app.jsx"), `<YIcon name="home" mode="font" />`);
        execFileSync(process.execPath, [fileURLToPath(new URL("dist/cli/index.js", root)), ".", "--web"], { cwd: folder });
        const css = readFileSync(join(folder, "youricons/font.css"), "utf8");
        const font = readFileSync(join(folder, "youricons/outline-regular-round.woff2"));
        assert.equal(font.toString("latin1", 0, 4), "wOF2");
        assert.ok(css.includes(`.yi-home { --yi: "\\${readJson("tests/published-codes.json").home}"`));
        const classes = [
            ...ANIMATIONS, ...Object.keys(WEIGHTS), "xs", "sm", "lg", "2x", "3x", "4x", "5x", "fw",
            "rotate-90", "rotate-180", "rotate-270", "flip-h", "flip-v",
        ];
        for (const name of classes) assert.match(css, new RegExp(`\\.yi-${name}\\b`), `falta .yi-${name}`);
        assert.match(css, /--yi-secondary-color/);
    } finally {
        rmSync(folder, { recursive: true });
    }
});

test("el paquete sigue siendo ligero", () => {
    const [{ size, files }] = JSON.parse(execFileSync("npm", ["pack", "--dry-run", "--ignore-scripts", "--json"], {
        cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"],
    }));
    assert.ok(size < 700_000, `pesa ${size} bytes`);
    assert.ok(!files.some(({ path }) => /\.(woff2|ttf)$/.test(path)), "lleva fuentes");
    assert.ok(files.some(({ path }) => path === "LICENSE"), "falta la licencia");
    assert.ok(statSync(new URL("dist/youricons.js", root)).size < 20_000, "youricons.js lleva todos los iconos dentro");
});

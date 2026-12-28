import { mkdirSync, writeFileSync } from "node:fs";
import { CSS_CORNERS, CSS_WEIGHTS, toFamily } from "../../src/cli/font/css.ts";
import { TEXT_VARIANTS } from "../../src/cli/font/ligatures.ts";
import { FIRST_CODE } from "../../src/core/codes.ts";

const toMap = (entries: [string, string | number][]) => entries.map(([key, value]) => `  "${key}": ${value},`).join("\n");

/** Lo que usan los estilos de cada proyecto: un SVG por icono, para máscaras, y las variables de SCSS. */
export const generateStyles = async (dist: URL) => {
    const { createIcon } = await import(new URL("core/index.js", dist).href);
    const { codeNames } = await import(new URL("icons/names.js", dist).href) as { codeNames: string[] };
    const codes = codeNames.flatMap((name, i): [string, string][] =>
        (name ? [[name, `"\\${(FIRST_CODE + i).toString(16)}"`]] : []));

    const svg = new URL("svg/", dist);
    mkdirSync(svg);
    for (const [name] of codes) writeFileSync(new URL(`${name}.svg`, svg), createIcon(name));

    const scss = new URL("scss/", dist);
    mkdirSync(scss);
    writeFileSync(new URL("_index.scss", scss), `@use "sass:map";

/// El contorno. Los demás estilos están en $families.
$family: "${toFamily("outline")}";
$families: (
${toMap(TEXT_VARIANTS.map((variant) => [variant, `"${toFamily(variant)}"`]))}
);
$weights: (
${toMap(Object.entries(CSS_WEIGHTS))}
);
$corners: (
${toMap(Object.entries(CSS_CORNERS))}
);
$icons: (
${toMap(codes)}
);

// El parámetro $corners del mixin tapa a la lista
$-all-corners: $corners;

@function -get($values, $name, $kind) {
  @if not map.has-key($values, $name) {
    @error "youricons: no existe #{$kind} \"#{$name}\"";
  }
  @return map.get($values, $name);
}

/// .boton::before { @include icon("home", $weight: "heavy"); }
/// Necesita las fuentes: las de "npx youricons" o las de "youricons-css".
@mixin icon($name, $variant: "outline", $weight: "regular", $corners: "round") {
  content: -get($icons, $name, "el icono");
  font-family: -get($families, $variant, "el estilo") !important;
  font-style: normal;
  font-weight: -get($weights, $weight, "el grosor");
  font-stretch: -get($-all-corners, $corners, "la esquina");
  line-height: 1;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
`);
};

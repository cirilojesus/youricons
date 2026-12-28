import { createAnimationCss } from "../../core/animations.ts";
import { WEIGHTS, type Corners, type Weight } from "../../core/options.ts";
import { FRAMES, NEON_CORE_OPACITY, NEON_TUBE, SHADES, SKETCH, toStops, type Shade } from "../../core/variants.ts";
import { BACK_OFFSET } from "../../core/codes.ts";
import type { Frame } from "./glyphs.ts";
import type { FontRequest } from "./pool.ts";

export const CSS_WEIGHTS: Record<Weight, number> = {
    thin: 100,
    light: 300,
    regular: 400,
    bold: 700,
    heavy: 900,
};

/**
 * Las esquinas se eligen con el "ancho" de la fuente, una propiedad estándar que aquí
 * no hace falta para otra cosa. Así no hay que combinar cada estilo con cada esquina.
 */
export const CSS_CORNERS: Record<Corners, string> = {
    sharp: "75%",
    round: "100%",
    soft: "125%",
    rounder: "150%",
};

/** Un degradado del SVG en CSS. `from` y `to` son dónde empieza y acaba, en % de la letra. */
const toGradient = (shade: Shade, direction: string, from: number, to: number) =>
    `linear-gradient(${direction}, ${toStops(shade).map(([offset, color, opacity]) =>
        `${color.replace(/,/g, " ").replace(")", ` / ${opacity})`)} ${Math.round((from + (to - from) * offset) * 10) / 10}%`).join(", ")})`;

/** Coloca el contorno como lo encoge el SVG. */
const toTransform = ({ scale, shift }: Frame) => `translate(${toEm(shift)}, ${toEm(shift)}) scale(${scale})`;
const toEm = (units: number) => `${Math.round((units / 24) * 1e5) / 1e5}em`;
/** El borde que devuelve a las líneas el grosor que pierden al encoger. `grow` es sobre el grosor normal. */
const toEdge = (grow: number) => `calc(${toEm(WEIGHTS.regular * grow)} * var(--yi-width, 1))`;

/** Por fuera, el tubo mide NEON_TUBE; por dentro queda NEON_CORE. */
const NEON_EDGE = NEON_TUBE / FRAMES.neon.scale - 1;

/** El segundo nombre es el de la primera versión. */
const SECOND_COLOR = "var(--yi-secondary, var(--yi-secondary-color, currentColor))";

/** Tamaños en partes del texto de alrededor, y giros. */
const HELPERS = `.yi-xs { font-size: 0.75em; }
.yi-sm { font-size: 0.875em; }
.yi-lg { font-size: 1.333em; }
.yi-2x { font-size: 2em; }
.yi-3x { font-size: 3em; }
.yi-4x { font-size: 4em; }
.yi-5x { font-size: 5em; }
.yi-fw { width: 1.25em; text-align: center; }
.yi-rotate-90 { transform: rotate(90deg); }
.yi-rotate-180 { transform: rotate(180deg); }
.yi-rotate-270 { transform: rotate(270deg); }
.yi-flip-h { transform: scaleX(-1); }
.yi-flip-v { transform: scaleY(-1); }`;

/** "youricons" es el contorno, el más usado; los demás llevan detrás su estilo. */
export const toFamily = (variant: string) => (variant === "outline" ? "youricons" : `youricons-${variant}`);

/** El navegador solo descarga los archivos que usa la página. */
export const createCss = (fonts: FontRequest[], codepoints: Map<string, number>) => {
    const fontFaces = fonts.map(({ variant, weight, corners }) => `@font-face {
  font-family: "${toFamily(variant)}";
  src: url("./${variant}-${weight}-${corners}.woff2") format("woff2");
  font-weight: ${CSS_WEIGHTS[weight]};
  font-stretch: ${CSS_CORNERS[corners]};
  font-display: block;
}`);
    const variants: string[] = [...new Set(fonts.map(({ variant }) => variant))];

    // "gradient" usa los glifos de "solid"
    const families = variants.filter((variant) => variant !== "outline")
        // Delante, "duotone" y "shadow" son iguales que "outline", y "neon" en casi todos los iconos
        .map((variant) => `.yi-${variant}${/^(duotone|shadow)$/.test(variant) ? "::before" : ""} { font-family: "${toFamily(variant)}"${variant === "neon" ? `, "${toFamily("outline")}"` : ""} !important; }`);
    const weights = Object.entries(CSS_WEIGHTS)
        .map(([weight, value]) => `.yi-${weight} { font-weight: ${value}; --yi-width: ${WEIGHTS[weight as Weight] / WEIGHTS.regular}; }`);
    const corners = Object.entries(CSS_CORNERS)
        .map(([name, value]) => `.yi-${name} { font-stretch: ${value}; }`);
    const icons = [...codepoints].map(([name, code]) =>
        `.yi-${name} { --yi: "\\${code.toString(16)}"; --yi-back: "\\${(code + BACK_OFFSET).toString(16)}"; }`);

    return `/* Generado por "npx youricons". No lo edites. */
${fontFaces.join("\n\n")}

.yi {
  position: relative;
  display: inline-block;
  font-family: "${toFamily("outline")}" !important;
  font-style: normal;
  font-weight: ${CSS_WEIGHTS.regular};
  font-stretch: ${CSS_CORNERS.round};
  font-variant: normal;
  line-height: 1;
  letter-spacing: normal;
  text-transform: none;
  white-space: nowrap;
  font-feature-settings: "liga";
  vertical-align: -0.125em;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Delante, el dibujo. Detrás, el relleno, la sombra o el volumen */
.yi::after {
  content: var(--yi);
  position: relative;
}

.yi-duotone::before,
.yi-bubble::before,
.yi-shadow::before,
.yi-3d::before {
  content: var(--yi-back);
  position: absolute;
  inset: 0;
}

.yi-sketch::before {
  content: var(--yi);
  position: absolute;
  inset: 0;
  transform: translate(${toEm(SKETCH.shift[0])}, ${toEm(SKETCH.shift[1])}) rotate(${SKETCH.angle}deg);
}

.yi-shadow::after {
  display: inline-block;
  transform: ${toTransform(FRAMES.shadow)};
  transform-origin: 0 0;
  -webkit-text-stroke: ${toEdge(1 / FRAMES.shadow.scale - 1)} currentColor;
}

${families.join("\n")}
.yi-gradient { font-family: "${toFamily("solid")}" !important; }

.yi-duotone::before {
  color: ${SECOND_COLOR};
  opacity: var(--yi-secondary-opacity, 0.28);
}

.yi-shadow::before {
  color: ${SECOND_COLOR};
  opacity: var(--yi-secondary-opacity, 0.35);
}

/* Dos veces el contorno: detrás la luz y delante el tubo, que es el borde, con su centro blanco */
.yi-neon::before,
.yi-neon::after {
  display: inline-block;
  transform: ${toTransform(FRAMES.neon)};
  transform-origin: 0 0;
  -webkit-text-stroke: ${toEdge(NEON_EDGE)} currentColor;
}

.yi-neon::before {
  content: var(--yi);
  position: absolute;
  inset: 0;
  text-shadow:
    0 0 0.06em ${SECOND_COLOR},
    0 0 0.143em ${SECOND_COLOR},
    0 0 0.238em ${SECOND_COLOR};
}

.yi-neon::after {
  -webkit-text-fill-color: rgb(255 255 255 / ${NEON_CORE_OPACITY});
}

/* El fondo se recorta con la forma de la letra */
.yi-bubble::after,
.yi-3d::after,
.yi-gradient::after {
  display: inline-block;
  background-image: var(--yi-light), linear-gradient(currentColor, currentColor);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.yi-bubble {
  --yi-light: ${toGradient(SHADES.bubble, "165deg", 11, 89)};
}

.yi-3d {
  --yi-light: ${toGradient(SHADES["3d"], "149deg", 13, 75)};
}

.yi-gradient {
  --yi-light: ${toGradient(SHADES.gradient, "to top left", 16.7, 83.3)};
}

.yi-two-colors {
  --yi-light: linear-gradient(to top left, var(--yi-secondary, var(--yi-secondary-color)) 16.7%, currentColor 83.3%);
}

${weights.join("\n")}
${corners.join("\n")}
${HELPERS}

${createAnimationCss()}

${icons.join("\n")}
`;
};

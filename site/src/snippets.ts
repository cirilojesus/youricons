import type { DrawOptions } from "youricons";
import { drawEntry, type Entry } from "./catalog.ts";
import { t } from "./i18n.ts";
import { CSS_CORNERS, CSS_WEIGHTS, toFamily } from "../../src/cli/font/css.ts";
import { TEXT_VARIANTS } from "../../src/cli/font/ligatures.ts";
import { codeNames } from "../../dist/icons/names.js";
import { FIRST_CODE } from "../../src/core/codes.ts";
import { fontProps, toCss, toNamedWeight } from "../../src/core/font.ts";
import { toExportName } from "../../src/core/names.ts";

export type SnippetOptions = Pick<DrawOptions, "variant" | "weight" | "corners" | "color" | "secondaryColor" | "rotate" | "flip" | "animate">;

/** El código de un icono en las fuentes, como "e001". */
export const getCode = (name: string) => (FIRST_CODE + (codeNames as string[]).indexOf(name)).toString(16);

/** Solo lo que cambia respecto a lo normal. */
const getChanges = ({ variant, weight, corners, color, secondaryColor, rotate, flip, animate }: SnippetOptions) => Object.entries({
    color,
    secondaryColor,
    variant: variant === "outline" ? undefined : variant,
    weight: weight === "regular" ? undefined : weight,
    corners: corners === "round" ? undefined : corners,
    rotate,
    flip,
    animate,
}).filter((entry): entry is [string, string | number] => Boolean(entry[1]));

const NATIVE = "React Native / Expo";

const SCRIPT_END = "</script>";

/** El icono como fuente sin componente. "3d" con dos colores no existe en la fuente. */
const getFontTag = (name: string, options: SnippetOptions) => {
    const { color, secondaryColor } = options;
    if (options.variant === "3d" && secondaryColor) return "";
    const { className, style } = fontProps(name, Object.fromEntries(getChanges(options)));
    const css = toCss(Object.fromEntries(Object.entries(style).filter(([key]) => key.startsWith("--") || key === "transform" || (key === "color" && color))));
    return `\n<i class="${className}"${css && ` style="${css}"`}></i>`;
};

const isText = (variant: string) => (TEXT_VARIANTS as readonly string[]).includes(variant);

/** Con un dibujo de un solo color basta para una máscara. */
const canMask = (variant: string) => isText(variant) || variant === "duotone" || variant === "shadow";

/** El icono dentro de tus propias clases de CSS o SCSS. */
const getOwnCss = (entry: Entry, options: SnippetOptions) => {
    const { name } = entry;
    const { variant = "outline", weight = "regular", corners = "round", color = "currentColor" } = options;
    const parts: string[] = [];
    if (isText(variant)) {
        const stretch = corners === "round" ? "" : `\n  font-stretch: ${CSS_CORNERS[corners]}; /* ${t("genera esta esquina con: npx youricons")} */`;
        const code = getCode(name);
        const changes = Object.entries({ variant, weight, corners })
            .filter(([, value]) => !["outline", "regular", "round"].includes(`${value}`)).map(([key, value]) => `, $${key}: "${value}"`).join("");
        parts.push(
            `/* ${t("1. Con la fuente. Antes, carga la de npx youricons o el <link> de la pestaña HTML")} */\n.my-button::before {\n  content: "\\${code}";\n` +
            `  font: ${CSS_WEIGHTS[toNamedWeight(weight)]} 24px/1 "${toFamily(variant)}";${stretch}\n  color: ${color};\n}`,
            `/* ${t("2. Lo mismo en SCSS")} */\n@use "youricons/scss" as yi;\n\n.my-button::before {\n  @include yi.icon("${name}"${changes});\n  font-size: 24px;\n  color: ${color};\n}`,
        );
    }
    if (canMask(variant)) {
        const { rotate, flip } = options;
        const isPlain = variant === "outline" && weight === "regular" && corners === "round" && !rotate && !flip;
        // Con otro estilo no hay archivo: el dibujo va dentro del CSS
        const url = isPlain
            ? `youricons/svg/${name}.svg`
            : `data:image/svg+xml,${drawEntry(entry, { variant, weight, corners, rotate, flip }).replace(/"/g, "'").replace(/[%#<>]/g, encodeURIComponent)}`;
        parts.push(`/* ${parts.length ? "3. " : ""}${t("Como máscara, sin fuentes: el color es el del fondo")} */\n.my-icon {\n  width: 24px;\n  height: 24px;\n` +
            `  background: ${color};\n  mask: url("${url}") center / contain no-repeat;\n}`);
    }
    return parts.join("\n\n") || `/* ${t("Este estilo lleva varios colores: usa las clases de la pestaña HTML.")} */`;
};

/** El icono con un <link>, sin instalar ni compilar nada. */
const getCssSnippet = (name: string, options: SnippetOptions) => {
    // El CSS del paquete solo trae las esquinas normales
    const tag = getFontTag(name, { ...options, corners: "round" }).trim();
    if (!tag) return `<!-- ${t("3d con segundo color solo existe como SVG: usa <your-icon>.")} -->`;
    const { variant = "outline", corners = "round" } = options;
    const text = isText(variant)
        ? `\n\n<!-- ${t("o escribiendo su nombre:")} -->\n${tag.replace(` yi-${name}`, "").replace("<i", "<span").replace("></i>", `>${name}</span>`)}`
        : "";
    const own = corners === "round" ? "" : `\n\n<!-- ${t("Para otras esquinas, genera tu fuente con: npx youricons")} -->`;
    return `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/youricons-css/youricons.css" />\n\n${tag}${text}${own}\n\n` +
        `<!-- ${t("En un proyecto con npm, mejor una fuente solo con tus iconos: npx youricons")} -->`;
};

/** Las opciones, como las escribe cada framework: los números van sin comillas. */
const writeProps = (options: SnippetOptions) => {
    const changes = getChanges(options);
    const toProps = (writeNumber: (key: string, value: number) => string) =>
        changes.map(([key, value]) => ` ${typeof value === "number" ? writeNumber(key, value) : `${key}="${value}"`}`).join("");
    return {
        props: toProps((key, value) => `${key}={${value}}`),
        vueProps: toProps((key, value) => `:${key}="${value}"`),
        angularProps: toProps((key, value) => `[${key}]="${value}"`),
        // En HTML los atributos no distinguen mayúsculas
        htmlProps: toProps((key, value) => `${key}="${value}"`).replace("secondaryColor", "secondary-color"),
        object: ["size: 24", ...changes.map(([key, value]) => `${key}: ${JSON.stringify(value)}`)].join(", "),
    };
};

/** Lo mismo con mode="font": crear la fuente, importarla y usar el icono. */
export const getFontSnippets = (entry: Entry, options: SnippetOptions): Record<string, string> => {
    const { name } = entry;
    const { props, vueProps, angularProps, htmlProps, object } = writeProps(options);
    const create = `# ${t("1. Crea la fuente, solo con los iconos que usas:")}\nnpx youricons`;
    const importOnce = t("2. Impórtala una vez, al empezar tu app:");
    const use = t("3. Usa el icono:");
    const web = `${create} --out src/youricons\n\n// ${importOnce}\nimport "./youricons/font.css";\n\n`;
    const jsx = (from: string) => `// ${use}\nimport { YIcon } from "${from}";\n\n<YIcon name="${name}" size={24}${props} mode="font" />`;
    return {
        React: web + jsx("youricons/react"),
        Vue: `${web}<!-- ${use} -->\n<script setup>\nimport { YIcon } from "youricons/vue";\n${SCRIPT_END}\n\n<template>\n  <YIcon name="${name}" :size="24"${vueProps} mode="font" />\n</template>`,
        Svelte: `${web}<!-- ${use} -->\n<script>\n  import { YIcon } from "youricons/svelte";\n${SCRIPT_END}\n\n<YIcon name="${name}" size={24}${props} mode="font" />`,
        Angular: `${create} --out src/youricons\n\n// ${t("2. Añádela en angular.json:")}\n"styles": ["src/youricons/font.css"]\n\n// ${use}\nimport { YIcon } from "youricons/angular";\n\n` +
            `@Component({\n  imports: [YIcon],\n  template: \`<YIcon name="${name}" [size]="24"${angularProps} mode="font" />\`,\n})\nexport class Demo {}`,
        [NATIVE]: `${create}\n\n# ${t("Solo sin Expo: inclúyela en la app y vuelve a compilarla")}\nnpx react-native-asset -a ./youricons/fonts\n\n` +
            `// ${importOnce}\nimport "./youricons";\n\n${jsx("youricons/native")}`,
        HTML: getCssSnippet(name, options),
        "Web component": `${web}// ${use}\nimport "youricons/web";\n\n<your-icon name="${name}" size="24"${htmlProps} mode="font"></your-icon>`,
        [t("Tu CSS")]: getOwnCss(entry, options),
        JavaScript: `${web}// ${use}\nimport { createIcon } from "youricons";\n\ndocument.querySelector("#demo").innerHTML = createIcon("${name}", { ${object}, mode: "font" });`,
    };
};

/** Qué hay que saber de la fuente en cada sitio. Lo que va entre `comillas` es código. */
export const getFontHelp = (platform: string) => {
    if (platform === "HTML") return t("El `<link>` trae las fuentes con todos los iconos: no hay que instalar ni crear nada. Necesita internet.");
    if (platform === t("Tu CSS")) return t("Primero carga la fuente, con `npx youricons` o con el `<link>` de la pestaña HTML. Después usa el código del icono en tus clases.");
    const create = t("El comando busca los iconos que usas y crea una fuente solo con ellos. Repítelo cuando uses iconos o estilos nuevos.");
    if (platform === NATIVE) return create;
    return `${create} ${platform === "Angular"
        ? t("¿Prefieres no ejecutar nada? Sáltate el paso 1 y pon `node_modules/youricons/dist/css/youricons.css` en `styles`: trae todos los iconos, pero necesita internet.")
        : t("¿Prefieres no ejecutar nada? Sáltate el paso 1 e importa `youricons/css` en el 2: trae todos los iconos, pero necesita internet.")}`;
};

/** El código para usar un icono en cada sitio: { React: "import…", Vue: "…" }. */
export const getSnippets = (entry: Entry, options: SnippetOptions): Record<string, string> => {
    const { name, icon } = entry;
    const { props, vueProps, angularProps, htmlProps, object } = writeProps(options);
    const svg = drawEntry(entry, { size: 24, ...options });

    if (icon) {
        // Aún no va en la librería: se usa con su dibujo, que es un texto corto
        const variable = `${name.replace(/-(.)/g, (_, letter) => letter.toUpperCase())}Icon`;
        const constant = `const ${variable} = "${icon}";`;
        return {
            React: `import { YIcon } from "youricons/react";\n\n${constant}\n\n<YIcon icon={${variable}} size={24}${props} />`,
            Vue: `<script setup>\nimport { YIcon } from "youricons/vue";\n\n${constant}\n${SCRIPT_END}\n\n<template>\n  <YIcon :icon="${variable}" :size="24"${vueProps} />\n</template>`,
            Svelte: `<script>\n  import { YIcon } from "youricons/svelte";\n\n  ${constant}\n${SCRIPT_END}\n\n<YIcon icon={${variable}} size={24}${props} />`,
            Angular: `import { YIcon } from "youricons/angular";\n\n@Component({\n  imports: [YIcon],\n  template: \`<YIcon [icon]="${variable}" [size]="24"${angularProps} />\`,\n})\nexport class Demo {\n  readonly ${variable} = "${icon}";\n}`,
            [NATIVE]: `import { YIcon } from "youricons/native";\n\n${constant}\n\n<YIcon icon={${variable}} size={24}${props} />`,
            "Web component": `<script type="module">\n  import "youricons/web";\n${SCRIPT_END}\n\n<your-icon icon="${icon}" size="24"${htmlProps}></your-icon>`,
            JavaScript: `import { createSvg } from "youricons";\n\n${constant}\n\ndocument.querySelector("#demo").innerHTML = createSvg(${variable}, { ${object} });`,
            SVG: svg,
        };
    }

    const component = toExportName(name);
    const byName = t("Si el icono cambia, úsalo por su nombre:");
    const jsx = (from: string) =>
        `import { ${component} } from "${from}";\n\n<${component} size={24}${props} />\n\n` +
        `// ${byName}\n// import { YIcon } from "${from}";\n// <YIcon name="${name}" size={24}${props} />`;
    return {
        React: jsx("youricons/react"),
        Vue: `<script setup>\nimport { ${component} } from "youricons/vue";\n${SCRIPT_END}\n\n<template>\n  <${component} :size="24"${vueProps} />\n</template>\n\n<!-- ${byName}\n  import { YIcon } from "youricons/vue";\n  <YIcon name="${name}" :size="24"${vueProps} /> -->`,
        Svelte: `<script>\n  import { ${component} } from "youricons/svelte";\n${SCRIPT_END}\n\n<${component} size={24}${props} />\n\n<!-- ${byName}\n  import { YIcon } from "youricons/svelte";\n  <YIcon name="${name}" size={24}${props} /> -->`,
        Angular: `import { YIcon, ${component} } from "youricons/angular";\n\n@Component({\n  imports: [YIcon],\n  template: \`<YIcon [icon]="${component}" [size]="24"${angularProps} />\`,\n})\nexport class Demo {\n  readonly ${component} = ${component};\n}\n\n// ${byName}\n// <YIcon name="${name}" [size]="24"${angularProps} />`,
        [NATIVE]: jsx("youricons/native"),
        HTML: getCssSnippet(name, options),
        "Web component": `<script type="module">\n  import "youricons/web";\n${SCRIPT_END}\n\n<your-icon name="${name}" size="24"${htmlProps}></your-icon>`,
        [t("Tu CSS")]: getOwnCss(entry, options),
        [t("Fuente")]: `# ${t("1. Genera la fuente, solo con los iconos y estilos que usas:")}\nnpx youricons\n\n// ${t("2. Impórtala una vez:")}\nimport "./youricons/font.css";\n\n// ${t("3. Usa el componente, o la clase sin componente:")}\n<YIcon name="${name}" size={24}${props} mode="font" />${getFontTag(name, options)}`,
        JavaScript: `import { createIcon } from "youricons";\n\ndocument.querySelector("#demo").innerHTML = createIcon("${name}", { ${object} });`,
        SVG: svg,
    };
};

import type { Corners, Variant, Weight } from "../../core/options.js";

/** Lo que genera "npx youricons": el código de cada icono y los archivos, tal como los devuelve require(). */
export type Fonts = {
    /** De "expo-font", en proyectos de Expo. Sin Expo, las fuentes ya van dentro de la app. */
    useFonts?: (files: Record<string, number>) => readonly [loaded: boolean, ...unknown[]];
    codepoints: Record<string, number>;
    files: Partial<Record<Variant, Partial<Record<Corners, Partial<Record<Weight, number | true>>>>>>;
};

const alreadyLoaded = () => [true] as const;

let fonts: Fonts | undefined;
const warned = new Set<string>();

export const registerFonts = (generated: Fonts) => {
    fonts = generated;
};

/** La fuente de un icono, o undefined si no está: entonces se dibuja como SVG. */
export const findFont = (name: string, variant: Variant, weight: Weight, corners: Corners) => {
    const code = fonts?.codepoints[name];
    const file = fonts?.files[variant]?.[corners]?.[weight];
    if (code !== undefined && file !== undefined) {
        const family = `youricons-${variant}-${weight}-${corners}`;
        const useFont = file === true || !fonts?.useFonts ? alreadyLoaded : fonts.useFonts.bind(undefined, { [family]: file });
        return { code, family, useFont };
    }
    const missing = [name, variant, weight, corners].join(" ");
    if (__DEV__ && !warned.has(missing)) {
        warned.add(missing);
        console.warn(
            fonts
                ? `[youricons] "${missing}" no está en las fuentes, así que se dibuja como SVG. Vuelve a ejecutar: npx youricons`
                : `[youricons] Para usar mode="font", ejecuta "npx youricons" e importa el archivo que genera.`,
        );
    }
    return undefined;
};

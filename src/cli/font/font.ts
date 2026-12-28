import { BACK_OFFSET, BACK_STEP } from "../../core/codes.ts";
import { createDrawing } from "../../core/engine.ts";
import type { DrawOptions } from "../../core/options.ts";
import type { Drawing } from "../../core/variants.ts";
import type { ColorGlyph } from "./color.ts";
import { GRID, SCALE, type Glyph, type Part } from "./glyphs.ts";
import type { Ligature } from "./ligatures.ts";
import { createTtf, toTtfFile, type FontGlyph } from "./ttf.ts";
import { toWoff2File } from "./woff2.ts";

/** Un icono por escribir en la fuente. */
export type FontIcon = { name: string; code: number; icon: string };

export const buildFont = (
    family: string,
    icons: FontIcon[],
    draw: (drawing: Drawing) => Glyph,
    options: DrawOptions,
    format: "woff2" | "ttf",
    hasLigatures = false,
): Buffer => {
    const glyphs: FontGlyph[] = [];
    const colorGlyphs: ColorGlyph[] = [];
    const ligatures: Ligature[] = [];
    // Devuelve el número del glifo; el 0 es el de "carácter desconocido"
    const addGlyph = (outline: string, code?: number) => glyphs.push({ code, outline });
    // Dos capas pueden tener la misma forma con distinto color
    const layerIds = new Map<string, number>();
    const addLayer = (outline: string) => {
        if (!layerIds.has(outline)) layerIds.set(outline, addGlyph(outline));
        return layerIds.get(outline)!;
    };
    const addPart = (code: number, part: Part) => {
        if (typeof part === "string") {
            addGlyph(part, code);
            return;
        }
        const visible = part.filter((layer) => layer.outline);
        if (visible.length === 0) return;
        colorGlyphs.push({
            glyphId: addGlyph(visible[0].outline, code),
            layers: visible.map(({ color, outline }) => ({ color, glyphId: addLayer(outline) })),
        });
    };

    for (const { name, code, icon } of icons) {
        try {
            const { front, backs = [] } = draw(createDrawing(icon, options));
            if (front && !front.length) throw new Error("el glifo quedó vacío");
            if (hasLigatures) ligatures.push({ text: name, glyphId: glyphs.length + 1 });
            if (front) addPart(code, front);
            backs.forEach((back, i) => addPart(code + BACK_OFFSET + i * BACK_STEP, back));
        } catch (error) {
            throw new Error(`Icono "${name}" en ${family}: ${(error as Error).message}`);
        }
    }

    const { tables, contours } = createTtf(family, GRID * SCALE, glyphs, colorGlyphs, ligatures);
    return format === "woff2" ? toWoff2File(tables, contours) : toTtfFile(tables);
};

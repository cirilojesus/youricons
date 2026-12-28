import type { Animation, Corners, Flip, Variant, Weight } from "youricons";
import { t } from "./i18n.ts";

export const VARIANTS: { id: Variant; label: string; hint: string }[] = [
    { id: "outline", label: "Outline", hint: t("Solo contorno") },
    { id: "solid", label: "Solid", hint: t("Formas rellenas") },
    { id: "duotone", label: "Duotone", hint: t("Dos tonos") },
    { id: "pixel", label: "Pixel", hint: "Pixel art" },
    { id: "sketch", label: "Sketch", hint: t("Dibujado a mano") },
    { id: "ink", label: "Ink", hint: t("Línea artística") },
    { id: "bubble", label: "Bubble", hint: t("Burbuja con brillo") },
    { id: "shadow", label: "Shadow", hint: t("Sombra extruida") },
    { id: "3d", label: "3D", hint: t("Volumen y brillo") },
    { id: "neon", label: t("Neón"), hint: t("Brillo luminoso") },
    { id: "gradient", label: "Gradient", hint: t("Degradado") },
];

export const WEIGHTS: { id: Weight; label: string }[] = [
    { id: "thin", label: t("Ultrafino") },
    { id: "light", label: t("Fino") },
    { id: "regular", label: t("Normal") },
    { id: "bold", label: t("Grueso") },
    { id: "heavy", label: t("Ultragrueso") },
];

export const CORNERS: { id: Corners; label: string }[] = [
    { id: "sharp", label: t("Afiladas") },
    { id: "round", label: t("Normales") },
    { id: "soft", label: t("Suaves") },
    { id: "rounder", label: t("Muy redondas") },
];

export const ROTATIONS = [0, 90, 180, 270].map((id) => ({ id, label: `${id}°` }));

export const FLIPS: { id: Flip | ""; label: string }[] = [
    { id: "", label: t("No") },
    { id: "horizontal", label: "Horizontal" },
    { id: "vertical", label: "Vertical" },
    { id: "both", label: t("Ambos") },
];

export const ANIMATIONS: { id: Animation | ""; label: string }[] = [
    { id: "", label: t("Ninguna") },
    { id: "spin", label: t("Girar") },
    { id: "pulse", label: t("Latir") },
    { id: "bounce", label: t("Botar") },
    { id: "shake", label: t("Sacudir") },
    { id: "draw", label: t("Dibujarse") },
];

/** Los estilos que usan el segundo color. */
export const TWO_COLORS: Variant[] = ["duotone", "shadow", "3d", "neon", "gradient"];

const COLORFUL: Variant[] = ["duotone", "neon", "gradient", "bubble", "3d"];
/** Los estilos con volumen o luz se entienden mejor con color. */
export const previewColor = (variant: Variant) => (COLORFUL.includes(variant) ? "var(--accent)" : "currentColor");

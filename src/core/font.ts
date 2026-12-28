import { toScale } from "./decorate.ts";
import { escape } from "./escape.ts";
import { toStrokeWidth, WEIGHTS, type IconOptions, type Weight } from "./options.ts";

export const toNamedWeight = (weight?: Weight | number): Weight => {
    const distance = (name: Weight) => Math.abs(WEIGHTS[name] - toStrokeWidth(weight));
    return (Object.keys(WEIGHTS) as Weight[]).reduce((a, b) => (distance(b) < distance(a) ? b : a));
};

/** El volumen de "3d" va dibujado dentro de la fuente, con su color: otro color necesita SVG. */
export const usesFont = ({ mode, variant, secondaryColor }: IconOptions) =>
    mode === "font" && !(variant === "3d" && secondaryColor);

/** Clase y estilo del icono como fuente. */
export const fontProps = (
    name: string,
    { size = 24, color = "currentColor", variant, weight, corners, secondaryColor, rotate, flip, animate }: IconOptions,
) => {
    let className = `yi yi-${name}`;
    if (variant) className += ` yi-${variant}`;
    if (weight) className += ` yi-${toNamedWeight(weight)}`;
    if (corners) className += ` yi-${corners}`;

    if (animate) className += ` yi-${animate}`;

    const style: Record<string, string> = {
        // Un número sin unidad, como size="24", son píxeles
        fontSize: Number.isNaN(+size) ? `${size}` : `${size}px`,
        color,
    };
    if (secondaryColor) {
        style["--yi-secondary"] = secondaryColor;
        style["--yi-secondary-opacity"] = "1";
        if (variant === "gradient") className += " yi-two-colors";
    }
    if (Number(rotate) || flip) {
        const [x, y] = toScale(flip);
        style.transform = `rotate(${Number(rotate) || 0}deg) scale(${x}, ${y})`;
    }
    return { className, style };
};

/** Un objeto de estilos como texto CSS. */
export const toCss = (style: Record<string, string>) =>
    Object.entries(style)
        .map(([key, value]) => `${key === "fontSize" ? "font-size" : key}: ${value}`)
        .join("; ");

/** Cómo lo tratan los lectores de pantalla. */
export const getLabel = (title?: string, label?: unknown) =>
    title || label
        ? { role: "img", ...(title && { title }), "aria-label": `${label || title}` }
        : { "aria-hidden": "true" as const };

/** El icono como fuente, en HTML. */
export const toFontTag = (name: string, options: IconOptions) => {
    const { className, style } = fontProps(name, options);
    const label = Object.entries(getLabel(options.title)).map(([key, value]) => ` ${key}="${escape(value)}"`).join("");
    return `<i class="${escape(className)}" style="${escape(toCss(style))}"${label}></i>`;
};

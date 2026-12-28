import { roundCorners, toPathData } from "../utils/corners.ts";
import { parsePath } from "../utils/parseSvg.ts";
import { CORNERS } from "./corners.ts";
import { isFixed, readParts } from "./drawing.ts";
import type { Role } from "./icons/types.ts";
import { escape } from "./escape.ts";
import { toStrokeWidth, WEIGHTS, type Corners, type DrawOptions } from "./options.ts";
import { ROLE_CODES } from "./roles.ts";
import { DRAWERS, type Drawing, type Node, type Shape } from "./variants.ts";

// El motor de estilos. El navegador solo lo descarga si algún icono lo necesita.

const ROLES = Object.fromEntries(Object.entries(ROLE_CODES).map(([role, code]) => [code, role as Role]));

const shapesCache = new Map<string, Shape[]>();

const getShapes = (icon: string, corners: Corners): Shape[] => {
    const radius = CORNERS[corners];
    const key = `${radius}/${icon}`;
    let shapes = shapesCache.get(key);
    if (!shapes) {
        shapes = [...readParts(icon)].map(([, code, width, d]): Shape => {
            const commands = parsePath(d);
            const shape = { role: ROLES[code], scale: width ? Number(width) / WEIGHTS.regular : 1 };
            if (!radius) return { ...shape, commands, d };
            const rounded = roundCorners(commands, radius);
            return { ...shape, commands: rounded, d: toPathData(rounded) };
        });
        shapesCache.set(key, shapes);
    }
    return shapes;
};

export const createDrawing = (
    icon: string,
    { color = "currentColor", weight, corners = "round", secondaryColor }: DrawOptions,
    id = "",
): Drawing => {
    // Un logo tiene una forma exacta: ni el grosor ni las esquinas lo cambian
    const safeCorners = !isFixed(icon) && Object.hasOwn(CORNERS, corners) ? corners : "round";
    return {
        icon,
        color,
        secondaryColor,
        shapes: getShapes(icon, safeCorners),
        width: isFixed(icon) ? WEIGHTS.regular : toStrokeWidth(weight),
        line: safeCorners === "sharp"
            ? { strokeLinecap: "square", strokeLinejoin: "miter" }
            : { strokeLinecap: "round", strokeLinejoin: "round" },
        id,
    };
};

/** Lo que va dentro del <svg>. */
export const renderIcon = (icon: string, options: DrawOptions, id: string): Node[] => {
    const { variant = "outline" } = options;
    const drawer = Object.hasOwn(DRAWERS, variant) ? DRAWERS[variant] : DRAWERS.outline;
    return drawer(createDrawing(icon, options, id));
};

const CAMEL_CASE = /^(gradientUnits|maskUnits)$/;

const toHtml = ([tag, attrs, children]: Node): string => {
    const text = Object.entries(attrs).map(([key, value]) => {
        // De los nombres de React (strokeWidth) a los de SVG (stroke-width)
        const name = CAMEL_CASE.test(key) ? key : key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
        return ` ${name}="${escape(value)}"`;
    }).join("");
    return children ? `<${tag}${text}>${children.map(toHtml).join("")}</${tag}>` : `<${tag}${text}/>`;
};

export const drawVariant = (icon: string, options: DrawOptions, id: string) =>
    renderIcon(icon, options, id).map(toHtml).join("");

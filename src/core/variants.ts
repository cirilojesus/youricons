import { distanceToSegment, findInnerPoint, isInside, toPolylines, type Point } from "../utils/geometry.ts";
import { toInk, toPixels, toSketch, type PixelArea } from "../utils/handmade.ts";
import type { Role } from "./icons/types.ts";
import type { Variant } from "./options.ts";
import type { PathCommand } from "../utils/parseSvg.ts";

/** Un elemento SVG listo para pintar, con los atributos como los usa React. */
export type Node = [tag: string, attrs: Record<string, string | number>, children?: Node[]];

export type Shape = {
    role: Role;
    commands: PathCommand[];
    d: string;
    /** Grosor de su trazo comparado con el normal. 0 es sin trazo. */
    scale: number;
};

export type Drawing = {
    /** El icono compilado, que también lo identifica. */
    icon: string;
    shapes: Shape[];
    color: string;
    secondaryColor?: string;
    width: number;
    line: { strokeLinecap: "round" | "square"; strokeLinejoin: "round" | "miter" };
    /** Para los degradados y las máscaras. Único en cada icono de la página. */
    id: string;
};

// Medidas que comparten el SVG y la fuente, para que se vean igual
/** Los reflejos: elipses inclinadas, con `offset` a lo largo de su eje desde el centro. */
export type Glare = { rx: number; ry: number; offset: number }[];
export const GLARE_ANGLE = -38;
export const GLARES: Record<"bubble" | "3d", Glare> = {
    bubble: [{ rx: 2.2, ry: 1.2, offset: 0 }, { rx: 0.65, ry: 0.65, offset: -3.4 }],
    "3d": [{ rx: 1.7, ry: 0.95, offset: 0 }],
};
export const FRAMES = {
    shadow: { scale: 0.9, shift: 0.2, depth: 2.6 },
    "3d": { scale: 0.87, shift: 0.1, depth: 3.2 },
    neon: { scale: 0.84, shift: 1.92, depth: 0 },
};
export const EXTRUDE_STEP = 0.35;
export const BUBBLE_GROWTH = 1.1;
export const SHINE_WIDTH = 0.8;
export const LINE_ONLY_WIDTH = 1.35;
/** El lápiz pasa dos veces: la segunda es la misma línea, un poco girada desde el centro y movida. */
export const SKETCH = { width: 0.5, angle: -2.4, shift: [0.22, 0.12] as Point };
/** El grosor de las líneas de "ink" y el de sus brillos. */
export const INK_WIDTHS = [0.63, 0.42];
/** El tubo y su centro. En la fuente web, el tubo es el borde del contorno y el centro lo que queda dentro. */
export const NEON_TUBE = 1.18;
export const NEON_CORE = 0.5;
export const NEON_CORE_OPACITY = 0.9;
export const NEON_HALOS = [
    { width: 5.4, opacity: 0.09 },
    { width: 4.2, opacity: 0.14 },
    { width: 3, opacity: 0.19 },
    { width: 1.8, opacity: 0.24 },
];

type Stop = [offset: number, color: string, opacity: number];
/**
 * Luz y sombra encima del color del icono: en cada punto, cuánto blanco y, sobre él, cuánto negro.
 * La sombra de la zona del reflejo es lo que lo hace visible en un icono claro.
 */
export type Shade = { line: [from: Point, to: Point]; stops: [offset: number, light: number, dark: number][] };
export const SHADES: Record<"bubble" | "3d" | "gradient", Shade> = {
    bubble: {
        line: [[9, 1], [15, 23]],
        stops: [[0, 0.66, 0.15], [0.32, 0.2, 0.17], [0.52, 0.06, 0.02], [1, 0, 0.48]],
    },
    "3d": {
        line: [[6, 2], [18, 22]],
        stops: [[0, 0.58, 0.14], [0.35, 0.14, 0.16], [0.55, 0.04, 0.02], [1, 0, 0.34]],
    },
    gradient: {
        line: [[20, 20], [4, 4]],
        stops: [[0, 0.7, 0], [0.55, 0, 0], [1, 0, 0.32]],
    },
};

/** El blanco y el negro de cada punto, juntos en un solo gris con su opacidad. */
export const toStops = ({ stops }: Shade): Stop[] => stops.flatMap(([offset, light, dark], i): Stop[] => {
    const mix = ([, white, black]: Shade["stops"][number]): [color: string, opacity: number] => {
        const opacity = 1 - (1 - white) * (1 - black);
        const level = Math.round((255 * white * (1 - black)) / (opacity || 1));
        return [`rgb(${level},${level},${level})`, Math.round(opacity * 1000) / 1000];
    };
    if (light || dark) return [[offset, ...mix(stops[i])]];
    // Transparente: por cada lado, del color que tenga al lado
    return [stops[i - 1], stops[i + 1]].filter(Boolean).map((next): Stop => [offset, mix(next)[0], 0]);
});

const AREA = { x: -4, y: -4, width: 32, height: 32 };

const join = (shapes: Shape[]) => shapes.map((shape) => shape.d).join("");
export const withRole = ({ shapes }: Drawing, ...roles: Role[]) =>
    shapes.filter((shape) => roles.includes(shape.role));

/** Las líneas del contorno normal. */
export const visible = (drawing: Drawing) => withRole(drawing, "fill", "line", "cut");

/** Las figuras que se rellenan en los estilos con relleno. */
export const bodyShapes = (drawing: Drawing) => withRole(drawing, "fill", "area", "solid");

/** En "neon" todo son tubos: de un relleno se dibuja el borde. */
export const tubes = (drawing: Drawing) =>
    withRole(drawing, "fill", "line", "cut", "solid", "hole", "inlay")
        .map((shape) => ({ ...shape, scale: shape.scale || 1 }));

/** Separa los elementos en grupos: cada uno se pinta y luego lo recorta su `eraser`. */
export const toSteps = (shapes: Shape[], erasers: Role[]) => {
    const steps: { shapes: Shape[]; eraser?: Shape }[] = [{ shapes: [] }];
    for (const shape of shapes) {
        if (erasers.includes(shape.role)) {
            steps.at(-1)!.eraser = shape;
            steps.push({ shapes: [] });
        } else {
            steps.at(-1)!.shapes.push(shape);
        }
    }
    return steps;
};

const strokes = (
    drawing: Drawing,
    shapes: Shape[],
    color: string,
    width = drawing.width,
    opacity = 1,
): Node[] =>
    [...new Set(shapes.map(({ scale }) => scale))].filter((scale) => scale > 0).map((scale) => ["path", {
        // Un solo path por grosor: donde las líneas se cruzan, la transparencia no se acumula
        d: join(shapes.filter((shape) => shape.scale === scale)),
        fill: "none",
        stroke: color,
        strokeWidth: width * scale,
        ...drawing.line,
        ...(opacity < 1 && { strokeOpacity: opacity }),
    }]);

/** Una figura rellena, con el mismo borde que el contorno normal. */
const filled = (drawing: Drawing, { d, scale }: Shape, color: string, width = drawing.width): Node =>
    ["path", {
        d: d.endsWith("Z") ? d : `${d}Z`,
        fill: color,
        ...(scale > 0 && { stroke: color, strokeWidth: width * scale, ...drawing.line }),
    }];

/** Si un detalle recorta su interior y no solo su trazo. */
export const isFilledDetail = ({ role, scale }: Shape) => role === "inlay" || scale === 0;

const details = (drawing: Drawing, shapes: Shape[], color: string): Node[] => [
    ...strokes(drawing, shapes.filter((shape) => !isFilledDetail(shape)), color),
    ...shapes.filter(isFilledDetail).map((shape) => filled(drawing, shape, color)),
];

/** El icono relleno. Los huecos se pintan en negro, así que con ellos va dentro de una máscara. */
const body = (
    drawing: Drawing,
    color: string,
    width = drawing.width,
    erasers: Role[] = ["gap"],
): Node[] => {
    // Sin nada que rellenar, por ejemplo en una flecha, el estilo se nota en el grosor
    const lineWidth = bodyShapes(drawing).length ? width : width * LINE_ONLY_WIDTH;
    return toSteps(drawing.shapes, erasers).flatMap(({ shapes, eraser }) => {
        const step = { ...drawing, shapes };
        return [
            ...bodyShapes(step).map((shape) => filled(drawing, shape, color, width)),
            ...strokes(drawing, withRole(step, "line"), color, lineWidth),
            ...(eraser ? details(drawing, [eraser], "#000") : []),
        ];
    });
};

/** El dibujo solo con lo que va relleno en los estilos de línea. */
export const solidsOf = (drawing: Drawing): Drawing => ({
    ...drawing,
    shapes: withRole(drawing, "solid", "inlay", "hole", "gap")
        .map((shape) => (shape.role === "inlay" ? { ...shape, role: "solid" } : shape)),
});

/** Los rellenos fijos, que se ven igual en los estilos de línea. */
const solids = (drawing: Drawing, color = drawing.color): Node[] => {
    const only = solidsOf(drawing);
    if (withRole(only, "solid").length === 0) return [];
    if (withRole(only, "hole", "gap").length === 0) return body(only, color);
    const id = `${drawing.id}-s`;
    return [mask(id, body(only, "#fff", drawing.width, ["hole", "gap"])), paint(color, id)];
};

const mask = (id: string, children: Node[]): Node =>
    ["mask", { id, maskUnits: "userSpaceOnUse", ...AREA }, children];

const paint = (fill: string, maskId: string, opacity = 1): Node =>
    ["rect", { ...AREA, fill, mask: `url(#${maskId})`, ...(opacity < 1 && { opacity }) }];

const gradient = (id: string, shade: Shade, stops = toStops(shade)): Node => {
    const [[x1, y1], [x2, y2]] = shade.line;
    return ["linearGradient", { id, gradientUnits: "userSpaceOnUse", x1, y1, x2, y2 },
        stops.map(([offset, stopColor, stopOpacity]): Node => ["stop", { offset, stopColor, stopOpacity }])];
};

/** Los detalles se recortan del cuerpo, así se ve el fondo de la página a través. */
const cutBody = (drawing: Drawing): Node[] => [
    ...body(drawing, "#fff", drawing.width, ["hole", "gap"]),
    ...details(drawing, withRole(drawing, "cut", "inlay"), "#000"),
    ...strokes(drawing, withRole(drawing, "shine"), "#000", drawing.width * SHINE_WIDTH),
];

/** El cuerpo de "bubble" y "3d". Sus detalles son huecos: en blanco no se verían en un icono claro. */
const openBody = (drawing: Drawing, draw: (nodes: Node[]) => Node[], width = drawing.width): Node[] => [
    ...draw(body(drawing, "#fff", width, ["hole", "gap"])),
    ...details(drawing, withRole(drawing, "cut", "inlay"), "#000"),
];

/** Copias desplazadas en diagonal que forman el grosor de un objeto. */
const extrude = (nodes: Node[], depth: number): Node[] =>
    Array.from({ length: Math.ceil(depth / EXTRUDE_STEP) + 1 }, (_, i): Node => {
        const shift = Math.round(Math.min(depth, i * EXTRUDE_STEP) * 100) / 100;
        return ["g", { transform: `translate(${shift} ${shift})` }, nodes];
    });

/** Encoge el dibujo para dejar sitio a sombras y luces, sin adelgazar las líneas. */
const shrink = (
    drawing: Drawing,
    { scale, shift }: { scale: number; shift: number },
    draw: (drawing: Drawing) => Node[],
): Node[] => [[
    "g",
    { transform: `translate(${shift} ${shift}) scale(${scale})` },
    draw({ ...drawing, width: drawing.width / scale }),
]];

const cache = new Map<string, string>();
const remember = (key: string, create: () => string) => {
    let value = cache.get(key);
    if (value === undefined) cache.set(key, (value = create()));
    return value;
};
const cacheKey = ({ width, shapes }: Drawing, variant: string) =>
    `${variant}/${width}/${shapes.map(({ role, scale, d }) => role + scale + d).join()}`;

/** Centro del reflejo: arriba a la izquierda, siempre dentro del cuerpo. */
const findGlare = (drawing: Drawing): Point | null => {
    const found = remember(cacheKey(drawing, "glare"), () => {
        const obstacles = withRole(drawing, "cut", "hole", "inlay", "gap")
            .flatMap(({ commands }) => toPolylines(commands))
            .map(({ points }) => points);
        const candidates = bodyShapes(drawing)
            .flatMap(({ commands }) => toPolylines(commands))
            .map(({ points }) => findInnerPoint(points, obstacles, 1.9))
            .filter((point) => point !== null);
        return candidates[0]?.join(" ") ?? "";
    });
    return found ? (found.split(" ").map(Number) as Point) : null;
};

/** Los reflejos que caben: uno desplazado puede caer fuera del cuerpo o encima de un detalle. */
export const placeGlares = (drawing: Drawing, glare: Glare) => {
    const center = findGlare(drawing);
    if (!center) return [];
    const angle = (GLARE_ANGLE * Math.PI) / 180;
    const toPoints = (...roles: Role[]) =>
        withRole(drawing, ...roles).flatMap(({ commands }) => toPolylines(commands)).map(({ points }) => points);
    return glare
        .map(({ rx, ry, offset }) => ({
            rx, ry, offset,
            center: [center[0] + Math.cos(angle) * offset, center[1] + Math.sin(angle) * offset] as Point,
        }))
        .filter(({ rx, offset, center: point }) => !offset || (
            toPoints("fill", "area", "solid").some((outline) => isInside(point, [outline])) &&
            toPoints("cut", "hole", "inlay", "gap").every((points) =>
                points.slice(1).every((end, i) => distanceToSegment(point, points[i], end) > drawing.width / 2 + rx))
        ));
};

const glare = (drawing: Drawing, shapes: Glare, opacity: number): Node[] =>
    placeGlares(drawing, shapes).map(({ rx, ry, center: [cx, cy] }): Node => ["ellipse", {
        cx, cy, rx, ry,
        fill: "#fff",
        fillOpacity: opacity,
        transform: `rotate(${GLARE_ANGLE} ${cx} ${cy})`,
    }]);

const commandsOf = (drawing: Drawing) => visible(drawing).map((shape) => shape.commands);

/** Los trazos de "ink" y sus brillos. */
export const drawInk = (drawing: Drawing) =>
    toInk(commandsOf(drawing), withRole(drawing, "solid", "inlay").map(({ commands }) => commands), drawing.icon);

/** Las zonas rellenas o borradas que la cuadrícula de "pixel" debe tener en cuenta. */
export const pixelAreas = (drawing: Drawing): PixelArea[] =>
    solidsOf(drawing).shapes
        .map(({ role, commands, scale }) => ({
            commands,
            isErased: role !== "solid",
            isFilled: role === "solid" || scale === 0,
            reach: (drawing.width * scale) / 2,
        }));

export const DRAWERS: Record<Variant, (drawing: Drawing) => Node[]> = {
    outline: (drawing) => [...strokes(drawing, visible(drawing), drawing.color), ...solids(drawing)],

    solid: (drawing) => {
        if (withRole(drawing, "cut", "shine", "hole", "inlay", "gap").length === 0) return body(drawing, drawing.color);
        return [mask(`${drawing.id}-m`, cutBody(drawing)), paint(drawing.color, `${drawing.id}-m`)];
    },

    duotone: (drawing) => {
        const opacity = drawing.secondaryColor ? 1 : 0.28;
        const color = drawing.secondaryColor ?? drawing.color;
        const back = {
            ...drawing,
            // Solo el interior: el borde lo ponen las líneas
            shapes: withRole(drawing, "fill", "area", "gap")
                .map((shape) => (shape.role === "gap" ? shape : { ...shape, scale: 0 })),
        };
        return [
            ...(withRole(back, "gap").length
                ? [mask(`${drawing.id}-d`, body(back, "#fff")), paint(color, `${drawing.id}-d`, opacity)]
                : [["g", { opacity }, body(back, color)] satisfies Node]),
            ...strokes(drawing, visible(drawing), drawing.color),
            ...solids(drawing),
        ];
    },

    pixel: (drawing) => [["path", {
        d: remember(cacheKey(drawing, "pixel"), () =>
            toPixels(commandsOf(drawing), drawing.width, pixelAreas(drawing))),
        fill: drawing.color,
        shapeRendering: "crispEdges",
    }]],

    sketch: (drawing) => {
        const d = remember(cacheKey(drawing, "sketch"), () => toSketch(commandsOf(drawing), drawing.icon));
        const line = {
            d,
            fill: "none",
            stroke: drawing.color,
            strokeWidth: drawing.width * SKETCH.width,
            strokeLinecap: "round",
            strokeLinejoin: "round",
        };
        const { angle, shift: [x, y] } = SKETCH;
        return [
            ...(d ? [["path", line], ["path", { ...line, transform: `translate(${x} ${y}) rotate(${angle} 12 12)` }]] satisfies Node[] : []),
            ...solids(drawing),
        ];
    },

    ink: (drawing) => [
        ...remember(cacheKey(drawing, "ink"), () => drawInk(drawing).join("/"))
            .split("/")
            .flatMap((d, i): Node[] => (d ? [["path", {
                d,
                fill: "none",
                stroke: drawing.color,
                strokeWidth: drawing.width * INK_WIDTHS[i],
                strokeLinecap: "round",
                strokeLinejoin: "round",
            }]] : [])),
        ...solids(drawing),
    ],

    bubble: (drawing) => {
        const { id, color, width } = drawing;
        return [
            ["defs", {}, [
                gradient(`${id}-g`, SHADES.bubble),
            ]],
            mask(`${id}-m`, openBody(drawing, (nodes) => nodes, width + BUBBLE_GROWTH)),
            paint(color, `${id}-m`),
            paint(`url(#${id}-g)`, `${id}-m`),
            ...glare(drawing, GLARES.bubble, 0.95),
        ];
    },

    shadow: (drawing) => shrink(drawing, FRAMES.shadow, (d) => [
        mask(`${d.id}-m`, extrude([
            ...strokes(d, visible(d), "#fff"),
            ...withRole(d, "solid", "inlay").map((shape) => filled(d, shape, "#fff")),
        ], FRAMES.shadow.depth)),
        paint(d.secondaryColor ?? d.color, `${d.id}-m`, d.secondaryColor ? 1 : 0.35),
        ...strokes(d, visible(d), d.color),
        ...solids(d),
    ]),

    "3d": (drawing) => shrink(drawing, FRAMES["3d"], (d) => [
        ["defs", {}, [
            gradient(`${d.id}-g`, SHADES["3d"]),
        ]],
        mask(`${d.id}-e`, openBody(d, (nodes) => extrude(nodes, FRAMES["3d"].depth))),
        paint(d.secondaryColor ?? d.color, `${d.id}-e`),
        ...(d.secondaryColor ? [] : [paint("#000", `${d.id}-e`, 0.45)]),
        mask(`${d.id}-m`, openBody(d, (nodes) => nodes)),
        paint(d.color, `${d.id}-m`),
        paint(`url(#${d.id}-g)`, `${d.id}-m`),
        ...glare(d, GLARES["3d"], 0.85),
    ]),

    neon: (drawing) => shrink(drawing, FRAMES.neon, (d) => [
        // El resplandor son halos superpuestos: no necesita filtros, que en móvil fallan
        ...NEON_HALOS.flatMap(({ width, opacity }) =>
            strokes(
                // La luz no tiene esquinas, y en punta se saldría del icono
                { ...d, line: { strokeLinecap: "round", strokeLinejoin: "round" } },
                tubes(d),
                d.secondaryColor ?? d.color,
                d.width + width,
                opacity,
            )),
        ...strokes(d, tubes(d), d.color, d.width * NEON_TUBE),
        ...strokes(d, tubes(d), "#fff", d.width * NEON_CORE, NEON_CORE_OPACITY),
    ]),

    gradient: (drawing) => {
        const { id, color, secondaryColor } = drawing;
        // Sin segundo color, luz y sombra sobre el color del icono: sirve hasta con currentColor
        const stops: Stop[] | undefined = secondaryColor ? [[0, secondaryColor, 1], [1, color, 1]] : undefined;
        return [
            ["defs", {}, [gradient(`${id}-g`, SHADES.gradient, stops)]],
            mask(`${id}-m`, cutBody(drawing)),
            ...(secondaryColor ? [] : [paint(color, `${id}-m`)]),
            paint(`url(#${id}-g)`, `${id}-m`),
        ];
    },
};

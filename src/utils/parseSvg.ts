import type { IconElement } from "../core/icons/types.ts";

export type PathCommand =
    | { type: "M" | "L"; x: number; y: number }
    | { type: "Q"; x1: number; y1: number; x: number; y: number }
    | { type: "C"; x1: number; y1: number; x2: number; y2: number; x: number; y: number }
    | {
        type: "A";
        rx: number;
        ry: number;
        rotation: number;
        largeArc: boolean;
        sweep: boolean;
        x: number;
        y: number;
    }
    | { type: "Z" };

export type ParsedElement =
    | { type: "path"; commands: PathCommand[] }
    | { type: "circle"; cx: number; cy: number; r: number };

const NUMBER = /[\s,]*([-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)/iy;
const FLAG = /[\s,]*([01])/y;
const COMMAND = /[\s,]*([a-z])/iy;
const END = /[\s,]*$/y;

export function parsePath(d: string): PathCommand[] {
    const commands: PathCommand[] = [];
    let index = 0;

    let x = 0;
    let y = 0;

    let startX = 0;
    let startY = 0;

    // Último punto de control, para las curvas suaves (S y T)
    let control: { type: "C" | "Q"; x: number; y: number } | null = null;

    const read = (pattern: RegExp) => {
        pattern.lastIndex = index;
        const match = pattern.exec(d);
        if (match) index = pattern.lastIndex;
        return match?.[1];
    };

    const required = (pattern: RegExp, expected: string) => {
        const value = read(pattern);
        if (value === undefined) {
            throw new Error(`Se esperaba ${expected} en la posición ${index} de "${d}"`);
        }
        return value;
    };

    const getValue = () => Number(required(NUMBER, "un número"));
    // Los flags del arco pueden ir pegados: "a7 7 0 0114 0"
    const getFlag = () => required(FLAG, "un flag (0 o 1)") === "1";

    const hasMoreValues = () => {
        NUMBER.lastIndex = index;
        return NUMBER.test(d);
    };

    const isAtEnd = () => {
        END.lastIndex = index;
        return END.test(d);
    };

    while (!isAtEnd()) {
        const command = required(COMMAND, "un comando");
        const relative = command === command.toLowerCase();
        let type = command.toUpperCase();

        if (commands.length === 0 && type !== "M") {
            throw new Error(`El path debe empezar con M: "${d}"`);
        }

        if (type === "Z") {
            x = startX;
            y = startY;
            control = null;
            commands.push({ type: "Z" });
            continue;
        }

        // Un comando puede repetirse sin escribir su letra: "m3 10 9-7 9 7"
        do {
            const baseX = relative ? x : 0;
            const baseY = relative ? y : 0;
            const previous: typeof control = control;
            control = null;

            if (type === "M" || type === "L") {
                x = baseX + getValue();
                y = baseY + getValue();
                commands.push({ type, x, y });

                if (type === "M") {
                    startX = x;
                    startY = y;
                    // Los pares que siguen a un M son líneas
                    type = "L";
                }
            } else if (type === "H") {
                x = baseX + getValue();
                commands.push({ type: "L", x, y });
            } else if (type === "V") {
                y = baseY + getValue();
                commands.push({ type: "L", x, y });
            } else if (type === "A") {
                const rx = getValue();
                const ry = getValue();
                const rotation = getValue();
                const largeArc = getFlag();
                const sweep = getFlag();
                x = baseX + getValue();
                y = baseY + getValue();
                commands.push({ type, rx, ry, rotation, largeArc, sweep, x, y });
            } else if (type === "C" || type === "S") {
                let x1 = x;
                let y1 = y;
                if (type === "C") {
                    x1 = baseX + getValue();
                    y1 = baseY + getValue();
                } else if (previous?.type === "C") {
                    x1 = 2 * x - previous.x;
                    y1 = 2 * y - previous.y;
                }
                const x2 = baseX + getValue();
                const y2 = baseY + getValue();
                x = baseX + getValue();
                y = baseY + getValue();
                control = { type: "C", x: x2, y: y2 };
                commands.push({ type: "C", x1, y1, x2, y2, x, y });
            } else if (type === "Q" || type === "T") {
                let x1 = x;
                let y1 = y;
                if (type === "Q") {
                    x1 = baseX + getValue();
                    y1 = baseY + getValue();
                } else if (previous?.type === "Q") {
                    x1 = 2 * x - previous.x;
                    y1 = 2 * y - previous.y;
                }
                x = baseX + getValue();
                y = baseY + getValue();
                control = { type: "Q", x: x1, y: y1 };
                commands.push({ type: "Q", x1, y1, x, y });
            } else {
                throw new Error(`Comando "${command}" no soportado en "${d}"`);
            }
        } while (hasMoreValues());
    }

    return commands;
}

// Atributos que entiende cada elemento. Cualquier otro (fill, transform...) da error
// para que la fuente nunca salga distinta del SVG sin avisar.
const ATTRIBUTES: Record<string, string[]> = {
    path: ["d"],
    circle: ["cx", "cy", "r"],
    ellipse: ["cx", "cy", "rx", "ry"],
    rect: ["x", "y", "width", "height", "rx", "ry"],
    line: ["x1", "y1", "x2", "y2"],
    polyline: ["points"],
    polygon: ["points"],
};

export function parseElement([tag, attrs]: IconElement): ParsedElement {
    const allowed = ATTRIBUTES[tag];
    if (!allowed) throw new Error(`Elemento <${tag}> no soportado`);

    for (const key of Object.keys(attrs)) {
        // El grosor no cambia la forma: lo aplica quien dibuja
        if (key !== "strokeWidth" && !allowed.includes(key)) {
            throw new Error(`Atributo "${key}" no soportado en <${tag}>`);
        }
    }

    const num = (key: string, fallback = 0) => {
        const value = Number(attrs[key] ?? fallback);
        if (!Number.isFinite(value)) {
            throw new Error(`"${key}" no es un número en <${tag}>: ${attrs[key]}`);
        }
        return value;
    };
    const path = (d: string): ParsedElement => ({ type: "path", commands: parsePath(d) });

    switch (tag) {
        case "path":
            return path(String(attrs.d ?? ""));

        case "circle":
            return { type: "circle", cx: num("cx"), cy: num("cy"), r: num("r") };

        case "ellipse": {
            const rx = num("rx");
            const ry = num("ry");
            const left = num("cx") - rx;
            return path(
                `M${left} ${num("cy")}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`,
            );
        }

        case "rect": {
            const [x, y, w, h] = [num("x"), num("y"), num("width"), num("height")];
            // Si falta rx o ry, vale lo mismo que el otro
            const rx = Math.min(num("rx", num("ry")), w / 2);
            const ry = Math.min(num("ry", num("rx")), h / 2);
            if (!rx || !ry) return path(`M${x} ${y}h${w}v${h}h${-w}Z`);

            const arc = `a${rx} ${ry} 0 0 1`;
            return path(
                `M${x + rx} ${y}H${x + w - rx}${arc} ${rx} ${ry}V${y + h - ry}${arc} ${-rx} ${ry}` +
                `H${x + rx}${arc} ${-rx} ${-ry}V${y + ry}${arc} ${rx} ${-ry}Z`,
            );
        }

        case "line":
            return path(`M${num("x1")} ${num("y1")}L${num("x2")} ${num("y2")}`);

        default:
            return path(`M${attrs.points}${tag === "polygon" ? "Z" : ""}`);
    }
}

export function parseIcon(elements: IconElement[]): ParsedElement[] {
    return elements.map(parseElement);
}

/** Los comandos de cualquier elemento, incluidos los círculos. */
export function toCommands(element: ParsedElement): PathCommand[] {
    if (element.type === "path") return element.commands;

    const { cx, cy, r } = element;
    const arc = { type: "A", rx: r, ry: r, rotation: 0, largeArc: false, sweep: true } as const;
    return [
        { type: "M", x: cx - r, y: cy },
        { ...arc, x: cx + r, y: cy },
        { ...arc, x: cx - r, y: cy },
        { type: "Z" },
    ];
}

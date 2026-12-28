import { angleBetween, add, arcToCubics, cross, length, mix, splitCubic, sub, unit, type Cubic, type Point } from "./geometry.ts";
import type { PathCommand } from "./parseSvg.ts";

/** Un tramo de un trazo. Una recta no tiene `cubics`. */
type Edge = {
    from: Point;
    to: Point;
    /** La curva original, mientras no se recorte. */
    command?: PathCommand;
    cubics?: Cubic[];
    /** Tenía una esquina ya redondeada. */
    wasRound?: boolean;
    /** Cuánto se puede quitar del principio y del final. */
    room?: [number, number];
};
type Subpath = { edges: Edge[]; closed: boolean };

/** Por debajo de este giro, una curva sigue de largo: no hay esquina. */
const MIN_TURN = 0.35;
/** Entre curvas se quita menos: la punta de un corazón o de una hoja es lo que lo hace reconocible. */
const CURVE_CUT = 0.55;

const round = (value: number) => Math.round(value * 1000) / 1000;
const isSame = (a: Point, b: Point) => length(sub(a, b)) < 1e-6;

const toCubics = (from: Point, command: PathCommand, to: Point): Cubic[] => {
    if (command.type === "A") return arcToCubics(from, command);
    if (command.type === "C") return [[from, [command.x1, command.y1], [command.x2, command.y2], to]];
    if (command.type !== "Q") return [];
    const control: Point = [command.x1, command.y1];
    return [[from, mix(from, control, 2 / 3), mix(to, control, 2 / 3), to]];
};

/** Muchos editores guardan las rectas como curvas. */
const isStraight = ([a, b, c, d]: Cubic) => {
    const direction = unit(sub(d, a));
    return length(sub(d, a)) > 0.01 &&
        [b, c].every((point) => Math.abs(cross(direction, sub(point, a))) < 0.04);
};

const toSubpaths = (commands: PathCommand[]): Subpath[] => {
    const subpaths: Subpath[] = [];
    let current: Subpath | undefined;
    let start: Point = [0, 0];
    let position = start;

    for (const command of commands) {
        if (command.type === "Z") {
            if (!current) continue;
            // La línea que cierra el trazo también forma esquinas
            if (!isSame(position, start)) current.edges.push({ from: position, to: start });
            current.closed = true;
            current = undefined;
            position = start;
            continue;
        }
        const to: Point = [command.x, command.y];
        if (command.type === "M") {
            start = to;
            current = undefined;
        } else {
            if (!current) subpaths.push(current = { edges: [], closed: false });
            const cubics = toCubics(position, command, to);
            const isLine = cubics.length === 0 || (cubics.length === 1 && isStraight(cubics[0]));
            current.edges.push(isLine ? { from: position, to } : { from: position, to, command, cubics });
        }
        position = to;
    }
    return subpaths;
};

const startOf = ({ from, to, cubics }: Edge): Point => {
    if (!cubics) return unit(sub(to, from));
    const [a, b, c] = cubics[0];
    return unit(sub(isSame(a, b) ? c : b, a));
};
const endOf = ({ from, to, cubics }: Edge): Point => {
    if (!cubics) return unit(sub(to, from));
    const [, b, c, d] = cubics.at(-1)!;
    return unit(sub(d, isSame(c, d) ? b : c));
};

/** Una esquina ya redondeada, entre dos rectas, con menos radio del que se pide: vuelve a ser una esquina. */
const sharpenCorners = ({ edges, closed }: Subpath, radius: number) => {
    for (let i = closed ? 0 : 1; i < edges.length - (closed ? 0 : 1) && edges.length > 2; i++) {
        const edge = edges[i];
        const before = edges.at(i - 1)!;
        const after = edges[(i + 1) % edges.length];
        if (!edge.cubics || before.cubics || after.cubics) continue;

        const dirIn = endOf(before);
        const dirOut = startOf(after);
        const turn = Math.abs(angleBetween(dirIn, dirOut));
        const isTangent = Math.abs(angleBetween(dirIn, startOf(edge))) < 0.15 &&
            Math.abs(angleBetween(endOf(edge), dirOut)) < 0.15;
        if (!isTangent || turn < MIN_TURN || turn > 2.4) continue;

        const chord = sub(edge.to, edge.from);
        const reach = cross(chord, dirOut) / cross(dirIn, dirOut);
        if (reach <= 0 || length(chord) / (2 * Math.sin(turn / 2)) >= radius) continue;
        const corner = add(edge.from, dirIn, reach);
        before.to = after.from = corner;
        before.wasRound = after.wasRound = true;
        edges.splice(i--, 1);
    }
};

const lengthOf = ([a, b, c, d]: Cubic) => (length(sub(b, a)) + length(sub(c, b)) + length(sub(d, c)) + length(sub(d, a))) / 2;

/** Cuánto se puede quitar de un extremo sin pisar la esquina del otro. */
const roomOf = ({ from, to, cubics, wasRound }: Edge, end: 0 | -1) => {
    if (cubics) return lengthOf(cubics.at(end)!) / (cubics.length > 1 ? 1.1 : 2);
    // Un cuadrado pequeño ya redondeado no debe acabar en círculo
    return length(sub(to, from)) * (wasRound ? 0.34 : 0.5);
};

/** Corta la esquina entre dos tramos y la une con una curva. */
const cutCorner = (before: Edge, after: Edge, radius: number): PathCommand | undefined => {
    const isCurved = Boolean(before.cubics || after.cubics);
    const angle = angleBetween(endOf(before), startOf(after));
    const turn = Math.abs(angle);
    if (turn < (isCurved ? MIN_TURN : 0.01) || turn > Math.PI - 0.01) return;

    const wanted = radius * Math.tan(turn / 2);
    const cut = Math.min(isCurved ? Math.min(wanted, radius * CURVE_CUT) : wanted, before.room![1], after.room![0]);
    if (cut < 0.01) return;

    shorten(before, cut, -1);
    shorten(after, cut, 0);
    const [x, y] = after.from;
    if (!isCurved) {
        const size = cut / Math.tan(turn / 2);
        return { type: "A", rx: size, ry: size, rotation: 0, largeArc: false, sweep: angle > 0, x, y };
    }
    const handle = (4 / 3) * Math.tan(turn / 4) * (cut / Math.tan(turn / 2));
    const [x1, y1] = add(before.to, endOf(before), handle);
    const [x2, y2] = add(after.from, startOf(after), -handle);
    return { type: "C", x1, y1, x2, y2, x, y };
};

/** Quita `cut` del principio (0) o del final (-1) de un tramo. */
const shorten = (edge: Edge, cut: number, end: 0 | -1) => {
    if (edge.cubics) {
        const cubic = edge.cubics.at(end)!;
        const t = cut / lengthOf(cubic);
        const kept = splitCubic(cubic, end ? 1 - t : t)[end ? 0 : 1];
        edge.cubics = end ? [...edge.cubics.slice(0, -1), kept] : [kept, ...edge.cubics.slice(1)];
        edge.command = undefined;
        if (end) edge.to = kept[3];
        else edge.from = kept[0];
    } else if (end) {
        edge.to = add(edge.to, endOf(edge), -cut);
    } else {
        edge.from = add(edge.from, startOf(edge), cut);
    }
};

/** Redondea las esquinas, también las que forman las curvas o las que ya venían un poco redondeadas. */
export const roundCorners = (commands: PathCommand[], radius: number): PathCommand[] =>
    toSubpaths(commands).flatMap((subpath) => {
        const { edges, closed } = subpath;
        sharpenCorners(subpath, radius);
        // Se mide antes de cortar, para que las dos esquinas de un tramo tengan el mismo sitio
        for (const edge of edges) edge.room = [roomOf(edge, 0), roomOf(edge, -1)];
        const joins = edges.map((edge, i) => {
            const next = edges[i + 1] ?? (closed ? edges[0] : undefined);
            return next && next !== edge ? cutCorner(edge, next, radius) : undefined;
        });

        const [x, y] = edges[0].from;
        const result: PathCommand[] = [{ type: "M", x, y }];
        edges.forEach(({ to, command, cubics }, i) => {
            if (command) result.push(command);
            else if (cubics) result.push(...cubics.map(([, b, c, d]): PathCommand =>
                ({ type: "C", x1: b[0], y1: b[1], x2: c[0], y2: c[1], x: d[0], y: d[1] })));
            else result.push({ type: "L", x: to[0], y: to[1] });
            if (joins[i]) result.push(joins[i]);
        });
        if (closed) result.push({ type: "Z" });
        return result;
    });

export const toPathData = (commands: PathCommand[]): string =>
    commands.map((c) => {
        if (c.type === "Z") return "Z";
        const values =
            c.type === "C" ? [c.x1, c.y1, c.x2, c.y2]
            : c.type === "Q" ? [c.x1, c.y1]
            : c.type === "A" ? [c.rx, c.ry, c.rotation, +c.largeArc, +c.sweep]
            : [];
        return c.type + [...values, c.x, c.y].map(round).join(" ");
    }).join("");

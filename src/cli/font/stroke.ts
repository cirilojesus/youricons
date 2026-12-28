import {
    add,
    angleBetween,
    arcToCubics,
    cross,
    dot,
    length,
    mix,
    splitCubic,
    sub,
    unit,
    type Cubic,
    type Point,
} from "../../utils/geometry.ts";
import { toCommands, type ParsedElement, type PathCommand } from "../../utils/parseSvg.ts";

/**
 * Convierte trazos en contornos rellenos.
 *
 * Cada trazo se recorre por un lado y se vuelve por el otro. Todos los contornos giran
 * en el mismo sentido, así que donde se enciman siguen rellenos con la regla "nonzero"
 * de las fuentes y no hace falta unirlos.
 */

/** Una recta [fin] o una curva cuadrática [control, fin]. */
type Segment = [Point] | [Point, Point];
export type Contour = { start: Point; segments: Segment[] };

/** Tramo simple del trazo, con su dirección al entrar y al salir. */
type Piece = { from: Point; to: Point; dirIn: Point; dirOut: Point; curved: boolean };

// Error máximo, en unidades de la cuadrícula de 24
const TOLERANCE = 0.004;
const MAX_DEPTH = 12;

const normal = (dir: Point): Point => [dir[1], -dir[0]];

/** Punto de control de una curva que sale de `a` y llega a `b` con esas direcciones. */
const controlPoint = (a: Point, dirA: Point, b: Point, dirB: Point): Point | null => {
    const det = cross(dirA, dirB);
    if (Math.abs(det) < 1e-9) return null;
    const delta = sub(b, a);
    const fromA = cross(delta, dirB) / det;
    const toB = cross(dirA, delta) / det;
    return fromA > 0 && toB > 0 ? add(a, dirA, fromA) : null;
};

/** Dirección al empezar la curva, aunque sus primeros puntos coincidan. */
const startDirection = ([a, ...rest]: Cubic): Point => {
    for (const point of rest) {
        const delta = sub(point, a);
        if (length(delta) > 1e-6) return unit(delta);
    }
    return [1, 0];
};

const endDirection = ([a, b, c, d]: Cubic): Point => {
    const [x, y] = startDirection([d, c, b, a]);
    return [-x, -y];
};

const line = (from: Point, to: Point): Piece[] => {
    const delta = sub(to, from);
    if (length(delta) < 1e-9) return [];
    const dir = unit(delta);
    return [{ from, to, dirIn: dir, dirOut: dir, curved: false }];
};

/** Divide la curva hasta que cada tramo, y sus dos bordes, sean curvas cuadráticas. */
const flattenCubic = (cubic: Cubic, half: number, depth = 0): Piece[] => {
    const [left, right] = splitCubic(cubic, 0.5);
    const quarters = [...splitCubic(left, 0.5), ...splitCubic(right, 0.5)];
    const lengths = quarters.map((q) => length(sub(q[3], q[0])));
    const dirs = [startDirection(cubic), ...quarters.map(endDirection)];
    const turns = lengths.map((_, i) => angleBetween(dirs[i], dirs[i + 1]));
    const totalLength = lengths.reduce((a, b) => a + b, 0);
    const totalTurn = turns.reduce((a, b) => a + Math.abs(b), 0);

    const from = cubic[0];
    const to = cubic[3];
    if (depth >= MAX_DEPTH || (totalLength * totalTurn) / 8 < TOLERANCE) return line(from, to);

    const dirIn = dirs[0];
    const dirOut = dirs[4];
    const isSmooth =
        totalTurn < 0.5 &&
        (turns.every((turn) => turn > 0) || turns.every((turn) => turn < 0)) &&
        // Más cerrada que el grosor: el borde interior se doblaría sobre sí mismo
        turns.every((turn, i) => Math.abs(turn) * half < 0.9 * lengths[i]) &&
        [0, half, -half].every((offset) => {
            const a = add(from, normal(dirIn), offset);
            const b = add(to, normal(dirOut), offset);
            const control = controlPoint(a, dirIn, b, dirOut);
            if (!control) return false;
            const expected = add(left[3], normal(dirs[2]), offset);
            const actual = mix(mix(a, control, 0.5), mix(control, b, 0.5), 0.5);
            return Math.abs(dot(sub(actual, expected), normal(dirs[2]))) < TOLERANCE;
        });

    if (isSmooth) return [{ from, to, dirIn, dirOut, curved: true }];
    return [...flattenCubic(left, half, depth + 1), ...flattenCubic(right, half, depth + 1)];
};

type Subpath = { start: Point; pieces: Piece[]; closed: boolean };

const toSubpaths = (commands: PathCommand[], half: number): Subpath[] => {
    const subpaths: Subpath[] = [];
    let current: Subpath | null = null;
    let position: Point = [0, 0];
    let justMoved = false;

    for (const command of commands) {
        if (command.type === "Z") {
            // "M18 18z" también es un punto
            if (!current && justMoved) subpaths.push({ start: position, pieces: [], closed: true });
            justMoved = false;
            if (!current) continue;
            current.pieces.push(...line(position, current.start));
            current.closed = true;
            position = current.start;
            current = null;
            continue;
        }

        const end: Point = [command.x, command.y];
        if (command.type === "M") {
            position = end;
            current = null;
            justMoved = true;
            continue;
        }

        justMoved = false;
        if (!current) {
            current = { start: position, pieces: [], closed: false };
            subpaths.push(current);
        }

        if (command.type === "A") {
            for (const cubic of arcToCubics(position, command)) {
                current.pieces.push(...flattenCubic(cubic, half));
            }
        } else if (command.type === "C") {
            const { x1, y1, x2, y2 } = command;
            current.pieces.push(...flattenCubic([position, [x1, y1], [x2, y2], end], half));
        } else if (command.type === "Q") {
            const control: Point = [command.x1, command.y1];
            const cubic: Cubic = [position, mix(position, control, 2 / 3), mix(end, control, 2 / 3), end];
            current.pieces.push(...flattenCubic(cubic, half));
        } else {
            current.pieces.push(...line(position, end));
        }
        position = end;
    }
    return subpaths;
};

/** Arco de círculo alrededor de `center`, empezando en `center + radius`. */
const roundArc = (center: Point, radius: Point, sweep: number): Segment[] => {
    const count = Math.ceil(Math.abs(sweep) / (Math.PI / 4));
    const step = sweep / count;
    const rotate = ([x, y]: Point, angle: number): Point => [
        x * Math.cos(angle) - y * Math.sin(angle),
        x * Math.sin(angle) + y * Math.cos(angle),
    ];
    return Array.from({ length: count }, (_, i): Segment => [
        add(center, rotate(radius, step * (i + 0.5)), 1 / Math.cos(step / 2)),
        add(center, rotate(radius, step * (i + 1))),
    ]);
};

export type LineStyle = "round" | "sharp";

/** A partir de esta proporción SVG corta la punta de una esquina muy cerrada. */
const MITER_LIMIT = 4;

/** El lado de afuera de una esquina, de `center + from` a `center + to`. */
const outerCorner = (center: Point, from: Point, to: Point, turn: number, style: LineStyle): Segment[] => {
    if (style === "round") return roundArc(center, from, turn);
    const ratio = 1 / Math.cos(turn / 2);
    if (ratio > MITER_LIMIT) return [[add(center, to)]];
    const direction = unit(add(from, to));
    return [[add(center, direction, length(from) * ratio)], [add(center, to)]];
};

/** Remata la punta de un trazo, de un lado al otro, avanzando hacia `dir`. */
const cap = (end: Point, dir: Point, half: number, style: LineStyle): Segment[] => {
    const side = add([0, 0], normal(dir), half);
    if (style === "round") return roundArc(end, side, Math.PI);
    const tip = add(end, dir, half);
    return [[add(tip, side)], [add(tip, side, -1)], [add(end, side, -1)]];
};

const reverse = ({ start, segments }: Contour): Contour => {
    const ends = [start, ...segments.map((segment) => segment.at(-1)!)];
    return {
        start: ends.at(-1)!,
        segments: segments
            .map((segment, i): Segment => (segment.length === 2 ? [segment[0], ends[i]] : [ends[i]]))
            .reverse(),
    };
};

/** Recorre un lado del trazo: `offset` positivo es la izquierda y negativo la derecha. */
const traceSide = (pieces: Piece[], closed: boolean, offset: number, style: LineStyle): Contour => {
    const segments: Segment[] = [];
    const edge = (point: Point, dir: Point) => add(point, normal(dir), offset);

    pieces.forEach((piece, i) => {
        const a = edge(piece.from, piece.dirIn);
        const b = edge(piece.to, piece.dirOut);
        const control = piece.curved ? controlPoint(a, piece.dirIn, b, piece.dirOut) : null;
        segments.push(control ? [control, b] : [b]);

        const next = pieces[i + 1] ?? (closed ? pieces[0] : null);
        if (!next) return;
        const turn = angleBetween(piece.dirOut, next.dirIn);
        const nextStart = edge(next.from, next.dirIn);
        if (Math.abs(turn) < 0.01) {
            segments.push([nextStart]);
        } else if (turn > 0 === offset > 0) {
            segments.push(
                ...outerCorner(piece.to, sub(b, piece.to), sub(nextStart, piece.to), turn, style),
            );
        } else {
            // Por dentro de la esquina se pasa por el centro para no dejar huecos
            segments.push([piece.to], [nextStart]);
        }
    });

    return { start: edge(pieces[0].from, pieces[0].dirIn), segments };
};

const strokeSubpath = ({ start, pieces, closed }: Subpath, half: number, style: LineStyle): Contour[] => {
    // Un trazo sin longitud se dibuja como un punto
    if (pieces.length === 0) {
        if (style === "sharp") {
            const [x, y] = start;
            return [{
                start: [x - half, y - half],
                segments: [[[x + half, y - half]], [[x + half, y + half]], [[x - half, y + half]]],
            }];
        }
        const radius: Point = [half, 0];
        return [{ start: add(start, radius), segments: roundArc(start, radius, 2 * Math.PI) }];
    }

    const left = traceSide(pieces, closed, half, style);
    const right = reverse(traceSide(pieces, closed, -half, style));
    if (closed) return [left, right];

    const first = pieces[0];
    const last = pieces.at(-1)!;
    return [{
        start: left.start,
        segments: [
            ...left.segments,
            ...cap(last.to, last.dirOut, half, style),
            ...right.segments,
            ...cap(first.from, [-first.dirIn[0], -first.dirIn[1]], half, style),
        ],
    }];
};

export const strokeElement = (
    element: ParsedElement,
    strokeWidth: number,
    style: LineStyle = "round",
): Contour[] => {
    const half = strokeWidth / 2;
    const commands = toCommands(element);
    return toSubpaths(commands, half).flatMap((subpath) => strokeSubpath(subpath, half, style));
};

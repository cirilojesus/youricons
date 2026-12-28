import type { PathCommand } from "./parseSvg.ts";

export type Point = [number, number];
export type Cubic = [Point, Point, Point, Point];

export const add = (a: Point, b: Point, k = 1): Point => [a[0] + b[0] * k, a[1] + b[1] * k];
export const sub = (a: Point, b: Point): Point => [a[0] - b[0], a[1] - b[1]];
export const mix = (a: Point, b: Point, t: number): Point => add(a, sub(b, a), t);
export const cross = (a: Point, b: Point) => a[0] * b[1] - a[1] * b[0];
export const dot = (a: Point, b: Point) => a[0] * b[0] + a[1] * b[1];
export const length = (a: Point) => Math.hypot(a[0], a[1]);
export const unit = (a: Point): Point => {
    // Un tramo sin longitud no tiene dirección
    const size = length(a) || 1;
    return [a[0] / size, a[1] / size];
};
export const angleBetween = (a: Point, b: Point) => Math.atan2(cross(a, b), dot(a, b));

export const splitCubic = ([a, b, c, d]: Cubic, t: number): [Cubic, Cubic] => {
    const ab = mix(a, b, t);
    const bc = mix(b, c, t);
    const cd = mix(c, d, t);
    const abc = mix(ab, bc, t);
    const bcd = mix(bc, cd, t);
    const middle = mix(abc, bcd, t);
    return [[a, ab, abc, middle], [middle, bcd, cd, d]];
};

/** Arco de SVG a curvas cúbicas (fórmulas del apéndice de implementación de SVG). */
export const arcToCubics = (from: Point, arc: Extract<PathCommand, { type: "A" }>): Cubic[] => {
    const to: Point = [arc.x, arc.y];
    let rx = Math.abs(arc.rx);
    let ry = Math.abs(arc.ry);
    if (length(sub(to, from)) < 1e-9) return [];
    if (!rx || !ry) return [[from, mix(from, to, 1 / 3), mix(from, to, 2 / 3), to]];

    const phi = (arc.rotation * Math.PI) / 180;
    const cos = Math.cos(phi);
    const sin = Math.sin(phi);
    const half = [(from[0] - to[0]) / 2, (from[1] - to[1]) / 2];
    const px = cos * half[0] + sin * half[1];
    const py = -sin * half[0] + cos * half[1];

    // Si los radios no alcanzan para llegar al final, SVG los agranda
    const grow = Math.sqrt(Math.max(1, (px / rx) ** 2 + (py / ry) ** 2));
    rx *= grow;
    ry *= grow;

    const distance = (px / rx) ** 2 + (py / ry) ** 2;
    const factor =
        Math.sqrt(Math.max(0, 1 / distance - 1)) * (arc.largeArc === arc.sweep ? -1 : 1);
    const cx = (factor * rx * py) / ry;
    const cy = (-factor * ry * px) / rx;

    const startAngle = Math.atan2((py - cy) / ry, (px - cx) / rx);
    let sweep = Math.atan2((-py - cy) / ry, (-px - cx) / rx) - startAngle;
    if (arc.sweep && sweep < 0) sweep += 2 * Math.PI;
    if (!arc.sweep && sweep > 0) sweep -= 2 * Math.PI;

    const toUser = (x: number, y: number): Point => [
        cos * (cx + rx * x) - sin * (cy + ry * y) + (from[0] + to[0]) / 2,
        sin * (cx + rx * x) + cos * (cy + ry * y) + (from[1] + to[1]) / 2,
    ];

    const count = Math.ceil(Math.abs(sweep) / (Math.PI / 4));
    const step = sweep / count;
    const handle = (4 / 3) * Math.tan(step / 4);
    return Array.from({ length: count }, (_, i): Cubic => {
        const a = startAngle + step * i;
        const b = a + step;
        return [
            i === 0 ? from : toUser(Math.cos(a), Math.sin(a)),
            toUser(Math.cos(a) - handle * Math.sin(a), Math.sin(a) + handle * Math.cos(a)),
            toUser(Math.cos(b) + handle * Math.sin(b), Math.sin(b) - handle * Math.cos(b)),
            i === count - 1 ? to : toUser(Math.cos(b), Math.sin(b)),
        ];
    });
};

const cubicPoint = ([a, b, c, d]: Cubic, t: number): Point => {
    const s = 1 - t;
    const at = (i: 0 | 1) =>
        s * s * s * a[i] + 3 * s * s * t * b[i] + 3 * s * t * t * c[i] + t * t * t * d[i];
    return [at(0), at(1)];
};

export const distanceToSegment = (point: Point, a: Point, b: Point) => {
    const direction = sub(b, a);
    const size = dot(direction, direction);
    const t = size ? Math.min(1, Math.max(0, dot(sub(point, a), direction) / size)) : 0;
    return length(sub(point, add(a, direction, t)));
};

/** Si el punto cae dentro de la figura, con la misma regla que usa SVG ("nonzero"). */
export const isInside = ([x, y]: Point, outlines: Point[][]) => {
    let turns = 0;
    for (const points of outlines) {
        points.forEach((a, i) => {
            const b = points[(i + 1) % points.length];
            if (a[1] <= y === b[1] <= y) return;
            if (a[0] + ((y - a[1]) / (b[1] - a[1])) * (b[0] - a[0]) > x) turns += b[1] > a[1] ? 1 : -1;
        });
    }
    return turns !== 0;
};

/** Un trazo como puntos. `corners` son los índices donde cambia de dirección de golpe. */
export type Polyline = { points: Point[]; corners: Set<number>; closed: boolean };

/** Convierte un path en puntos: uno por vértice en las rectas y varios en las curvas. */
export const toPolylines = (commands: PathCommand[], step = 0.8): Polyline[] => {
    const lines: Polyline[] = [];
    let current: Polyline | null = null;
    let position: Point = [0, 0];

    const begin = () => {
        current = { points: [position], corners: new Set(), closed: false };
        lines.push(current);
        return current;
    };

    for (const command of commands) {
        if (command.type === "Z") {
            if (!current) continue;
            const { points } = current as Polyline;
            if (length(sub(points[0], position)) > 1e-6) points.push(points[0]);
            (current as Polyline).closed = true;
            position = points[0];
            current = null;
            continue;
        }

        const end: Point = [command.x, command.y];
        if (command.type === "M") {
            position = end;
            current = null;
            continue;
        }

        const line: Polyline = current ?? begin();
        if (command.type === "L") {
            line.points.push(end);
        } else {
            let cubics: Cubic[];
            if (command.type === "A") {
                cubics = arcToCubics(position, command);
            } else if (command.type === "C") {
                cubics = [[position, [command.x1, command.y1], [command.x2, command.y2], end]];
            } else {
                const control: Point = "x1" in command ? [command.x1, command.y1] : end;
                cubics = [[position, mix(position, control, 2 / 3), mix(end, control, 2 / 3), end]];
            }
            for (const cubic of cubics) {
                const size = length(sub(cubic[1], cubic[0])) + length(sub(cubic[2], cubic[1])) +
                    length(sub(cubic[3], cubic[2]));
                const count = Math.max(2, Math.ceil(size / step));
                for (let i = 1; i <= count; i++) line.points.push(cubicPoint(cubic, i / count));
            }
        }
        position = end;
    }

    for (const { points, corners, closed } of lines) {
        const last = points.length - 1;
        for (let i = closed ? 0 : 1; i < last; i++) {
            const before = points[i === 0 ? last - 1 : i - 1];
            const turn = angleBetween(sub(points[i], before), sub(points[i + 1], points[i]));
            if (Math.abs(turn) > 0.6) corners.add(i);
        }
    }
    return lines;
};

/** El punto de la figura más arriba a la izquierda, lejos del borde y de los detalles. */
export const findInnerPoint = (outline: Point[], details: Point[][], margin: number): Point | null => {
    const edges = outline.map((point, i) => [point, outline[(i + 1) % outline.length]] as const);
    let best: Point | null = null;

    for (let x = 0; x <= 24; x += 0.5) {
        for (let y = 0; y <= 24; y += 0.5) {
            if (best && x + y * 1.3 >= best[0] + best[1] * 1.3) continue;
            let inside = false;
            let distance = Infinity;
            for (const [a, b] of edges) {
                if (a[1] > y !== b[1] > y && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]) {
                    inside = !inside;
                }
                distance = Math.min(distance, distanceToSegment([x, y], a, b));
            }
            const isClear = details.every((points) =>
                points.slice(1).every((b, i) => distanceToSegment([x, y], points[i], b) >= margin + 0.8));
            if (inside && isClear && distance >= margin) best = [x, y];
        }
    }
    return best;
};

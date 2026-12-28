import { add, distanceToSegment, isInside, length, sub, toPolylines, unit, type Point } from "./geometry.ts";
import type { PathCommand } from "./parseSvg.ts";

const round = (value: number) => Math.round(value * 100) / 100;
const format = ([x, y]: Point) => `${round(x)} ${round(y)}`;

/** Números al azar pero siempre iguales para el mismo icono. */
const createRandom = (seed: string) => {
    let state = 2166136261;
    for (const char of seed) state = Math.imul(state ^ char.charCodeAt(0), 16777619);
    /** Entre -1 y 1 */
    return () => {
        state = (state + 0x6d2b79f5) | 0;
        let t = Math.imul(state ^ (state >>> 15), 1 | state);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 2147483648 - 1;
    };
};

/** Una zona que se rellena o se borra; `reach` es cuánto sobresale de su línea. */
export type PixelArea = {
    commands: PathCommand[];
    isErased: boolean;
    isFilled: boolean;
    reach: number;
};

/** Pixel art: qué celdas de 1×1 toca el trazo, unidas en un solo path. */
export const toPixels = (shapes: PathCommand[][], strokeWidth: number, areas: PixelArea[] = []) => {
    const pixels = Math.min(3, Math.max(1, Math.round(strokeWidth)));
    // Con los vértices en la cuadrícula, las rectas salen parejas y simétricas
    const offset = pixels % 2 ? 0.5 : 0;
    // Primero sin decimales sobrantes: 15.4999999 tiene que caer en la misma celda que 15.5
    const snap = (value: number) => Math.round(Math.round(value * 1000) / 1000 - offset) + offset;
    const segments = shapes.flatMap((commands) =>
        toPolylines(
            commands.map((c) => (c.type === "Z" ? c : { ...c, x: snap(c.x), y: snap(c.y) })),
        ).flatMap(({ points }) => points.slice(1).map((point, i) => [points[i], point] as const)),
    );

    const limit = pixels / 2 - 0.01;
    const zones = areas.map((area) => ({ ...area, lines: toPolylines(area.commands).map((line) => line.points) }));
    const isPainted = (point: Point) =>
        zones.reduce((painted, { lines, isErased, isFilled, reach }) => {
            const isHit = (isFilled && isInside(point, lines)) || (reach > 0 && lines.some((points) =>
                points.slice(1).some((b, i) => distanceToSegment(point, points[i], b) < reach)));
            return isHit ? !isErased : painted;
        }, false);
    const isOn = (x: number, y: number) =>
        segments.some(([a, b]) => distanceToSegment([x, y], a, b) < limit) || isPainted([x, y]);

    let d = "";
    for (let y = 0; y < 24; y++) {
        for (let x = 0; x < 24; x++) {
            if (!isOn(x + 0.5, y + 0.5)) continue;
            const from = x;
            while (x < 23 && isOn(x + 1.5, y + 0.5)) x++;
            d += `M${from} ${y}h${x + 1 - from}v1h${from - x - 1}z`;
        }
    }
    return d;
};

/** Pasa una curva suave por los puntos. */
const smooth = (points: Point[]) => {
    let d = `M${format(points[0])}`;
    for (let i = 1; i < points.length - 1; i++) {
        const next = points[i + 1];
        const end: Point = i === points.length - 2
            ? next
            : [(points[i][0] + next[0]) / 2, (points[i][1] + next[1]) / 2];
        d += `Q${format(points[i])} ${format(end)}`;
    }
    return points.length === 2 ? `${d}L${format(points[1])}` : d;
};

/** Puntos repartidos a distancias iguales. */
const resample = (points: Point[], count: number): Point[] => {
    const lengths = points.slice(1).map((point, i) => length(sub(point, points[i])));
    const total = lengths.reduce((a, b) => a + b, 0);
    let index = 0;
    let passed = 0;
    return Array.from({ length: count + 1 }, (_, i) => {
        const target = (total * i) / count;
        while (index < lengths.length - 1 && passed + lengths[index] < target) passed += lengths[index++];
        const t = lengths[index] ? (target - passed) / lengths[index] : 0;
        return add(points[index], sub(points[index + 1], points[index]), t);
    });
};

/** Dibujo a mano: cada tramo se traza por separado, tiembla un poco y se pasa de la esquina. */
export const toSketch = (shapes: PathCommand[][], seed: string) => {
    const random = createRandom(seed);
    return shapes.flatMap((commands) => toPolylines(commands)).map(({ points, corners, closed }) => {
        // Una figura cerrada empieza en una esquina, para no cortar un lado por la mitad
        const first = closed && corners.size ? Math.min(...corners) : 0;
        const ring = first ? [...points.slice(first), ...points.slice(1, first + 1)] : points;
        const last = points.length - 1;
        const cuts = [...corners].map((i) => (i - first + last) % last).filter((i) => i > 0);
        const limits = [0, ...cuts.sort((a, b) => a - b), ring.length - 1];

        return limits.slice(1).map((to, i) => {
            let part = ring.slice(limits[i], to + 1);
            const size = part.slice(1).reduce((sum, p, j) => sum + length(sub(p, part[j])), 0);
            if (size < 1) return `M${format(part[0])}L${format(part.at(-1)!)}`;

            // Un círculo no tiene esquinas: la línea da la vuelta y se monta sobre el inicio
            if (closed && corners.size === 0) part = [...part, ...part.slice(1, Math.ceil(part.length / 9))];

            // Un círculo necesita más puntos para seguir siendo redondo
            const count = Math.max(closed && !corners.size ? 7 : 2, Math.round(size / 4.2));
            const wobble = Math.min(0.45, size / 24);
            const path = resample(part, count).map((point, j, all): Point => {
                const isEnd = j === 0 || j === count;
                const dir = unit(sub(all[Math.min(j + 1, count)], all[Math.max(j - 1, 0)]));
                const along = isEnd ? (j ? 0.35 : -0.35) * (1 + random()) : 0;
                const across = random() * wobble;
                return [
                    point[0] + dir[0] * along - dir[1] * across,
                    point[1] + dir[1] * along + dir[0] * across,
                ];
            });
            return smooth(path);
        }).join("");
    }).join("");
};

const sizeOf = (points: Point[]) => points.slice(1).reduce((sum, point, i) => sum + length(sub(point, points[i])), 0);

/** Lo que mide un hueco de tinta. Con los extremos redondos del trazo se ve bastante menos. */
const INK_GAP = 2.3;

/**
 * A pluma: líneas seguras con un poco de pulso, que a veces se quedan sin tinta un momento.
 * Devuelve los trazos y, aparte, los brillos de las figuras cerradas, que no pisan los rellenos (`solids`).
 */
export const toInk = (shapes: PathCommand[][], solids: PathCommand[][], seed: string): [lines: string, glints: string] => {
    const random = createRandom(seed);
    const lines = shapes.flatMap((commands) => toPolylines(commands));

    const strokes = lines.map(({ points, corners, closed }) => {
        const total = sizeOf(points);
        if (total < 1) return `M${format(points[0])}L${format(points.at(-1)!)}`;

        // Entre esquina y esquina, pocos puntos; junto a ellas uno más, para que la curva no se las coma
        const limits = [0, ...[...corners].filter((i) => i > 0).sort((a, b) => a - b), points.length - 1];
        const path: { point: Point; isCorner: boolean }[] = [{ point: points[0], isCorner: closed && corners.has(0) }];
        limits.slice(1).forEach((to, i) => {
            const part = points.slice(limits[i], to + 1);
            const size = sizeOf(part);
            // Al redondear mucho, dos esquinas pueden acabar en el mismo punto
            if (size < 0.01) return;
            const near = Math.min(0.5, size / 4) / size;
            const count = Math.max(corners.size ? 1 : 6, Math.round(size / 3.2));
            const fine = resample(part, 40);
            const at = (t: number) => fine[Math.round(t * 40)];
            const steps = [near, ...Array.from({ length: count - 1 }, (_, j) => (j + 1) / count), 1 - near]
                .filter((step, j, all) => !j || step - all[j - 1] > 0.02);
            path.push(...steps.map((step) => ({ point: at(step), isCorner: false })), { point: part.at(-1)!, isCorner: true });
        });
        const wobble = Math.min(0.16, total / 60);
        const drawn = path.map(({ point, isCorner }, j): Point => {
            if (isCorner) return point;
            const dir = unit(sub(path[Math.min(j + 1, path.length - 1)].point, path[Math.max(j - 1, 0)].point));
            const across = random() * wobble;
            return [point[0] - dir[1] * across, point[1] + dir[0] * across];
        });
        if (closed) drawn[drawn.length - 1] = drawn[0];

        // Los huecos, en líneas largas y lejos de las esquinas, para que el icono se siga leyendo
        const middle = resample(drawn, Math.ceil(total * 4));
        const bends = [...corners].map((i) => points[i]);
        const gap = total > 11 && random() < (closed ? 0.6 : -0.1)
            ? Array.from({ length: 8 }, () => 0.5 + random() * 0.27).find((t) =>
                bends.every((bend) => length(sub(middle[Math.round(t * (middle.length - 1))], bend)) > INK_GAP * 0.8))
            : undefined;
        if (gap === undefined) return smooth(drawn);

        const cut = (from: number, to: number) => {
            const part = middle.slice(Math.round(from * (middle.length - 1)), Math.round(to * (middle.length - 1)) + 1);
            return resample(part, Math.max(2, Math.round(sizeOf(part) / 1.6)));
        };
        const half = INK_GAP / 2 / total;
        // Una figura cerrada solo se abre por el hueco
        return closed
            ? smooth([...cut(gap + half, 1), ...cut(0, gap - half).slice(1)])
            : smooth(cut(0, gap - half)) + smooth(cut(gap + half, 1));
    }).join("");

    const fills = solids.flatMap((commands) => toPolylines(commands));
    const glints = lines.filter(({ closed }) => closed).map(({ points }) => {
        const [xs, ys] = [0, 1].map((axis) => points.map((point) => point[axis]));
        const [left, top, right, bottom] = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
        if (right - left < 7 || bottom - top < 6) return "";
        const arc = Array.from({ length: 5 }, (_, i): Point => {
            const angle = 3.5 + i * 0.24;
            return [
                (left + right) / 2 + Math.cos(angle) * (right - left) * 0.31,
                (top + bottom) / 2 + Math.sin(angle) * (bottom - top) * 0.31,
            ];
        });
        const isClear = arc.every((point) => isInside(point, [points]) &&
            !fills.some((fill) => isInside(point, [fill.points])) && [...lines, ...fills].every((line) =>
            line.points.slice(1).every((end, i) => distanceToSegment(point, line.points[i], end) > 1.7)));
        return isClear ? smooth(arc) : "";
    }).join("");
    return [strokes, glints];
};

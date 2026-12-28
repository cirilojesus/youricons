import { angleBetween, distanceToSegment, dot, length, mix, sub, type Point } from "../../utils/geometry.ts";

/*
 * Al unir y recortar figuras, las curvas se vuelven cientos de rectas muy cortas. Aquí se
 * recuperan: cada tramo suave se cambia por las pocas curvas cuadráticas que pasan por él.
 * Todo va en unidades de la fuente.
 */

/** Un giro mayor es una esquina, y se respeta. */
const CORNER = 0.35;
/** Las curvas se aplanan en rectas más cortas: una más larga ya era recta en el dibujo. */
const STRAIGHT = 25;
/** Puntos más juntos que esto son ruido del recorte. */
const NOISE = 0.4;
/** Distancia máxima entre dos puntos que se comprueban. */
const SAMPLE = 5;
const MAX_CONTROLS = 5;

/** Quita los puntos repetidos y los que ya están en la recta entre sus vecinos. */
const clean = (ring: Point[]): Point[] => {
    const apart = ring.filter((point, i) => i === 0 || length(sub(point, ring[i - 1])) > NOISE);
    while (apart.length > 1 && length(sub(apart.at(-1)!, apart[0])) <= NOISE) apart.pop();
    const kept = apart.slice(0, 1);
    let skipped: Point[] = [];
    apart.slice(1).forEach((point, i) => {
        const after = apart[(i + 2) % apart.length];
        // También los que ya se quitaron: en una curva suave, cada uno por separado parece sobrar
        skipped.push(point);
        if (skipped.every((other) => distanceToSegment(other, kept.at(-1)!, after) <= 0.03)) return;
        kept.push(point);
        skipped = [];
    });
    return kept;
};

/** Resuelve un sistema pequeño de ecuaciones; cada fila termina con su x y su y. */
const solve = (rows: number[][]): Point[] | undefined => {
    const size = rows.length;
    for (let i = 0; i < size; i++) {
        const pivot = rows[i][i];
        if (Math.abs(pivot) < 1e-9) return undefined;
        for (let j = 0; j < size; j++) {
            if (j === i) continue;
            const factor = rows[j][i] / pivot;
            if (factor) for (let k = i; k < size + 2; k++) rows[j][k] -= factor * rows[i][k];
        }
    }
    return rows.map((row, i) => [row[size] / row[i], row[size + 1] / row[i]]);
};

/** Los puntos de control de `count` curvas seguidas; entre dos, la unión queda justo en medio. */
const fitControls = (points: Point[], count: number, tolerance: number): Point[] | undefined => {
    const [first, last] = [points[0], points.at(-1)!];
    const times = [0];
    for (let i = 1; i < points.length; i++) times.push(times[i - 1] + length(sub(points[i], points[i - 1])));
    const total = times.at(-1)!;
    times.forEach((time, i) => { times[i] = (time / total) * count; });

    for (let round = 0; round < 4; round++) {
        const rows = Array.from({ length: count }, () => Array<number>(count + 2).fill(0));
        for (let i = 1; i < points.length - 1; i++) {
            const at = Math.min(count - 1, Math.floor(times[i]));
            const s = times[i] - at;
            const [start, end] = [(1 - s) ** 2, s ** 2];
            const weights: [index: number, weight: number][] = [[at, 2 * s * (1 - s)]];
            let [x, y] = points[i];
            if (at === 0) { x -= start * first[0]; y -= start * first[1]; }
            else { weights[0][1] += start / 2; weights.push([at - 1, start / 2]); }
            if (at === count - 1) { x -= end * last[0]; y -= end * last[1]; }
            else { weights[0][1] += end / 2; weights.push([at + 1, end / 2]); }
            for (const [row, a] of weights) {
                for (const [column, b] of weights) rows[row][column] += a * b;
                rows[row][count] += a * x;
                rows[row][count + 1] += a * y;
            }
        }
        const controls = solve(rows);
        if (!controls) return undefined;

        // Mide el error y acerca cada punto a su sitio en la curva para la vuelta siguiente
        let worst = 0;
        for (let i = 1; i < points.length - 1; i++) {
            const at = Math.min(count - 1, Math.floor(times[i]));
            const s = times[i] - at;
            const control = controls[at];
            const from = at === 0 ? first : mix(controls[at - 1], control, 0.5);
            const to = at === count - 1 ? last : mix(control, controls[at + 1], 0.5);
            const [a, b] = [mix(from, control, s), mix(control, to, s)];
            const delta = sub(points[i], mix(a, b, s));
            const speed: Point = [2 * (b[0] - a[0]), 2 * (b[1] - a[1])];
            const slide = dot(delta, speed) / (dot(speed, speed) || 1);
            // Lejos de su sitio, esta medida engaña: hace falta otra vuelta
            const error = length(Math.abs(slide) < 0.1 ? sub(delta, [speed[0] * slide, speed[1] * slide]) : delta);
            worst = Math.max(worst, error);
            times[i] = Math.min(count, Math.max(0, times[i] + slide));
        }
        if (worst <= tolerance) return controls;
        // Ya no va a llegar
        if (worst > tolerance * (round ? 3 : 20)) return undefined;
    }
    return undefined;
};

const format = ([x, y]: Point) => `${Math.round(x)} ${Math.round(y)}`;

const fitSpan = (points: Point[], tolerance: number): string => {
    const [first, last] = [points[0], points.at(-1)!];
    if (points.every((point) => distanceToSegment(point, first, last) <= tolerance / 2)) return `L${format(last)}`;

    for (let count = 1; count <= Math.min(MAX_CONTROLS, points.length - 2); count++) {
        const controls = fitControls(points, count, tolerance);
        if (!controls) continue;
        return controls.map((control, i) =>
            `Q${format(control)} ${format(i === count - 1 ? last : mix(control, controls[i + 1], 0.5))}`).join("");
    }
    const middle = Math.floor(points.length / 2);
    return fitSpan(points.slice(0, middle + 1), tolerance) + fitSpan(points.slice(middle), tolerance);
};

/** Añade puntos en las rectas para que la curva tampoco se separe entre dos vértices. */
const subdivide = (points: Point[]): Point[] =>
    points.flatMap((point, i) => {
        if (i === 0) return [point];
        const from = points[i - 1];
        const count = Math.ceil(length(sub(point, from)) / SAMPLE);
        return Array.from({ length: count }, (_, j) => (j === count - 1 ? point : mix(from, point, (j + 1) / count)));
    });

/** Un contorno cerrado, con las curvas y rectas que hagan falta para no separarse más que eso del dibujo. */
export const fitRing = (ring: Point[], tolerance: number): string => {
    const points = clean(ring);
    const size = points.length;
    if (size < 3) return "";
    const next = (i: number) => points[(i + 1) % size];
    const isStraight = points.map((point, i) => length(sub(next(i), point)) > STRAIGHT);
    const breaks = points.flatMap((point, i) => {
        const before = (i - 1 + size) % size;
        const turn = angleBetween(sub(point, points[before]), sub(next(i), point));
        return Math.abs(turn) > CORNER || isStraight[i] || isStraight[before] ? [i] : [];
    });
    // Un círculo no tiene dónde empezar
    if (breaks.length === 0) breaks.push(0);
    if (breaks.length === 1) breaks.push((breaks[0] + Math.floor(size / 2)) % size);
    breaks.sort((a, b) => a - b);

    return `M${format(points[breaks[0]])}${breaks.map((from, i) => {
        const to = breaks[i + 1] ?? breaks[0] + size;
        if (to === from + 1) return `L${format(points[to % size])}`;
        const span = Array.from({ length: to - from + 1 }, (_, j) => points[(from + j) % size]);
        return fitSpan(subdivide(span), tolerance);
    }).join("")}Z`;
};


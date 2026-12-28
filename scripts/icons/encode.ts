import { ROLE_CODES } from "../../src/core/roles.ts";
import type { IconElement } from "../../src/core/icons/types.ts";
import { parseElement, toCommands, type PathCommand } from "../../src/utils/parseSvg.ts";

// Con dos decimales, algunos arcos casi rectos se notaban distintos
const round = (value: number) => Math.round(value * 1000) / 1000;
const format = (value: number) => String(round(value) || 0).replace(/^(-?)0\./, "$1.");

/** Une los números con los mínimos separadores: "9 -7" es "9-7" y "1.5 .5" es "1.5.5". */
const joinNumbers = (numbers: string[]) =>
    numbers.reduce((text, number, i) => {
        const isGlued = i === 0 || number[0] === "-" || (number[0] === "." && numbers[i - 1].includes("."));
        return text + (isGlued ? "" : " ") + number;
    }, "");

/** El path más corto que dibuja lo mismo. Siempre empieza por "M", para poder encadenarlos. */
export const toShortPath = (commands: PathCommand[]): string => {
    let d = "";
    let letter = "";
    let numbers: string[] = [];
    let [x, y, startX, startY] = [0, 0, 0, 0];
    let control: { x: number; y: number } | undefined;

    const flush = () => {
        d += letter + joinNumbers(numbers);
        numbers = [];
    };
    const write = (next: string, values: string[]) => {
        // Un comando repetido no necesita su letra
        if (next !== letter || next === "M") {
            flush();
            letter = next;
        }
        numbers.push(...values);
    };
    /** Escribe el comando con coordenadas absolutas o relativas, lo que ocupe menos. */
    const shortest = (type: string, points: number[], isVertical = false, before: string[] = []) => {
        const origin = (i: number) => (isVertical || i % 2 ? y : x);
        const absolute = [...before, ...points.map((value) => format(value))];
        const relative = [...before, ...points.map((value, i) => format(value - origin(i)))];
        const cost = (values: string[], name: string) => joinNumbers(values).length + (name === letter ? 0 : 1);
        const lower = type.toLowerCase();
        if (cost(absolute, type) < cost(relative, lower)) write(type, absolute);
        else write(lower, relative);
    };

    for (const command of commands) {
        const previous = control;
        control = undefined;
        if (command.type === "Z") {
            flush();
            letter = "Z";
            [x, y] = [startX, startY];
            continue;
        }
        const end = { x: round(command.x), y: round(command.y) };
        switch (command.type) {
            case "M":
                write("M", [format(end.x), format(end.y)]);
                [startX, startY] = [end.x, end.y];
                break;
            case "L":
                if (end.y === y && end.x !== x) shortest("H", [end.x]);
                else if (end.x === x && end.y !== y) shortest("V", [end.y], true);
                else shortest("L", [end.x, end.y]);
                break;
            case "A":
                shortest("A", [end.x, end.y], false, [
                    format(command.rx), format(command.ry), format(command.rotation),
                    command.largeArc ? "1" : "0", command.sweep ? "1" : "0",
                ]);
                break;
            case "Q":
                shortest("Q", [round(command.x1), round(command.y1), end.x, end.y]);
                break;
            case "C": {
                const [x1, y1, x2, y2] = [command.x1, command.y1, command.x2, command.y2].map(round);
                const isSmooth = previous && round(2 * x - previous.x) === x1 && round(2 * y - previous.y) === y1;
                if (isSmooth) shortest("S", [x2, y2, end.x, end.y]);
                else shortest("C", [x1, y1, x2, y2, end.x, end.y]);
                control = { x: x2, y: y2 };
                break;
            }
        }
        [x, y] = [end.x, end.y];
    }
    flush();
    return d;
};

/** Un icono en una sola línea: por cada trazo, su papel, su grosor si no es el normal y su path. */
export const encodeIcon = (elements: IconElement[], isFixed: boolean): string =>
    (isFixed ? "!" : "") + elements.map((element) => {
        const role = ROLE_CODES[element[2] ?? "line"];
        const width = element[1].strokeWidth;
        return role + (width === undefined || Number(width) === 2 ? "" : width) +
            toShortPath(toCommands(parseElement(element)));
    }).join("");

import { defineIcons } from "./types.ts";

export const time = defineIcons({
    "alarm-clock": [
        ["circle", { cx: 12, cy: 13, r: 7.5 }, "fill"],
        ["path", { d: "M12 9.5V13l2 1.5" }, "cut"],
        ["path", { d: "M3 5.5 5.5 3" }],
        ["path", { d: "M21 5.5 18.5 3" }],
        ["path", { d: "M6.5 19 5 21" }],
        ["path", { d: "M17.5 19l1.5 2" }],
    ],

    hourglass: [
        ["path", { d: "M5.5 2.5h13" }],
        ["path", { d: "M5.5 21.5h13" }],
        ["path", { d: "M7 2.5V6l5 6-5 6v3.5" }],
        ["path", { d: "M17 2.5V6l-5 6 5 6v3.5" }],
    ],

    timer: [
        ["circle", { cx: 12, cy: 13.5, r: 8 }, "fill"],
        ["path", { d: "M12 13.5V9.5" }, "cut"],
        ["path", { d: "M10 2.5h4" }],
        ["path", { d: "M18.5 6 20 7.5" }],
    ],

    history: [
        ["path", { d: "M3 12a9 9 0 1 0 2.6-6.4L3 8" }],
        ["path", { d: "M3 3v5h5" }],
        ["path", { d: "M12 7.5V12l3 2" }],
    ],

    "calendar-check": [
        ["rect", { x: 3, y: 5, width: 18, height: 16, rx: 2 }, "fill"],
        ["path", { d: "M3 10h18" }, "cut"],
        ["path", { d: "M8 3v4" }, "cut"],
        ["path", { d: "M16 3v4" }, "cut"],
        ["path", { d: "M9 15.5l2 2 4-4" }, "cut"],
    ],

    "calendar-plus": [
        ["rect", { x: 3, y: 5, width: 18, height: 16, rx: 2 }, "fill"],
        ["path", { d: "M3 10h18" }, "cut"],
        ["path", { d: "M8 3v4" }, "cut"],
        ["path", { d: "M16 3v4" }, "cut"],
        ["path", { d: "M12 13v6" }, "cut"],
        ["path", { d: "M9 16h6" }, "cut"],
    ],

    "calendar-x": [
        ["rect", { x: 3, y: 5, width: 18, height: 16, rx: 2 }, "fill"],
        ["path", { d: "M3 10h18" }, "cut"],
        ["path", { d: "M8 3v4" }, "cut"],
        ["path", { d: "M16 3v4" }, "cut"],
        ["path", { d: "M9.5 13.5l5 5" }, "cut"],
        ["path", { d: "M14.5 13.5l-5 5" }, "cut"],
    ],

    "calendar-arrow-right": [
        ["rect", { x: 3, y: 5, width: 18, height: 16, rx: 2 }, "fill"],
        ["path", { d: "M3 10h18" }, "cut"],
        ["path", { d: "M8 3v4" }, "cut"],
        ["path", { d: "M16 3v4" }, "cut"],
        ["path", { d: "M7.5 15.5h8" }, "cut"],
        ["path", { d: "M12.5 12.5l3 3-3 3" }, "cut"],
    ],

    "calendar-pen": [
        ["path", { d: "M10.5 21H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3" }],
        ["path", { d: "M3 10h18" }],
        ["path", { d: "M8 3v4" }],
        ["path", { d: "M16 3v4" }],
        ["path", { d: "M18.4 13.6a1.7 1.7 0 0 1 2.4 2.4L15 21.8l-3.2.8.8-3.2z" }, "fill"],
    ],

    "clock-progress": [
        ["path", { d: "M12 3a9 9 0 1 1-9 9" }],
        ["path", { d: "M3.7 8.6h.01", strokeWidth: 2.2 }],
        ["path", { d: "M5.6 5.6h.01", strokeWidth: 2.2 }],
        ["path", { d: "M8.6 3.7h.01", strokeWidth: 2.2 }],
        ["path", { d: "M12 7.5V12l3 2" }],
    ],

    "calendar-days": [
        ["rect", { x: 3, y: 5, width: 18, height: 16, rx: 2 }, "fill"],
        ["path", { d: "M3 10h18" }, "cut"],
        ["path", { d: "M8 3v4" }, "cut"],
        ["path", { d: "M16 3v4" }, "cut"],
        ["path", { d: "M8 14h.01", strokeWidth: 2.2 }, "cut"],
        ["path", { d: "M12 14h.01", strokeWidth: 2.2 }, "cut"],
        ["path", { d: "M16 14h.01", strokeWidth: 2.2 }, "cut"],
        ["path", { d: "M8 17.5h.01", strokeWidth: 2.2 }, "cut"],
        ["path", { d: "M12 17.5h.01", strokeWidth: 2.2 }, "cut"],
        ["path", { d: "M16 17.5h.01", strokeWidth: 2.2 }, "cut"],
    ],

    sundial: [
        ["path", { d: "M21.5 16A9.5 4.5 0 1 1 2.5 16A9.5 4.5 0 1 1 21.5 16Z" }, "fill"],
        ["path", { d: "M12 16V5.5l6 8z" }, "fill"],
        ["path", { d: "M12 16h.01", strokeWidth: 2.4 }],
        ["path", { d: "M4 5.5 5.5 7" }],
        ["path", { d: "M8 2.5l.5 2" }],
    ],

    "calendar-week": [
        ["rect", { x: 3, y: 5, width: 18, height: 16, rx: 2 }, "fill"],
        ["path", { d: "M3 10h18" }, "cut"],
        ["path", { d: "M8 3v4" }, "cut"],
        ["path", { d: "M16 3v4" }, "cut"],
        ["rect", { x: 6.5, y: 13, width: 11, height: 4, rx: 0.8 }, "cut"],
    ],

    "calendar-month": [
        ["rect", { x: 3, y: 5, width: 18, height: 16, rx: 2 }, "fill"],
        ["path", { d: "M3 10h18" }, "cut"],
        ["path", { d: "M8 3v4" }, "cut"],
        ["path", { d: "M16 3v4" }, "cut"],
        ["path", { d: "M7.5 13.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M12 13.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M16.5 13.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M7.5 17.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M12 17.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M16.5 17.5h.01", strokeWidth: 2.4 }, "cut"],
    ],

    "calendar-range": [
        ["rect", { x: 3, y: 5, width: 18, height: 16, rx: 2 }, "fill"],
        ["path", { d: "M3 10h18" }, "cut"],
        ["path", { d: "M8 3v4" }, "cut"],
        ["path", { d: "M16 3v4" }, "cut"],
        ["path", { d: "M6.5 13.5h5" }, "cut"],
        ["path", { d: "M12.5 17.5h5" }, "cut"],
    ],

    "clock-24": [
        ["path", { d: "M20.5 8.5A9.3 9.3 0 1 0 21.3 12" }],
        ["path", { d: "M21 4v4.5h-4.5" }],
        ["path", { d: "M7 10.5c.3-1.7 3.5-1.7 3.5.300 0 1.5-2.5 2.2-3.5 4.2h3.5" }],
        ["path", { d: "M15 9l-2 4.2h4" }],
        ["path", { d: "M16 12v3" }],
    ],

    "time-zone": [
        ["path", { d: "M11 20.9A9 9 0 1 1 20.9 11" }],
        ["path", { d: "M3 12h7.5" }],
        ["path", { d: "M12 3a13 13 0 0 1 3.3 6" }],
        ["path", { d: "M12 3a13 13 0 0 0 0 18" }],
        ["circle", { cx: 17.5, cy: 17.5, r: 4.5 }, "fill"],
        ["path", { d: "M17.5 15.3v2.3l1.5 1" }, "cut"],
    ],

    "hourglass-half": [
        ["path", { d: "M5 2.5h14" }],
        ["path", { d: "M5 21.5h14" }],
        ["path", { d: "M7 2.5V7l5 5 5-5V2.5" }, "fill"],
        ["path", { d: "M7 21.5V17l5-5 5 5v4.5z" }, "fill"],
        ["path", { d: "M9 6.5h6" }, "cut"],
        ["path", { d: "M9.5 18.5h5" }, "cut"],
    ],

    "calendar-minus": [
        ["rect", { x: 3, y: 5, width: 18, height: 16, rx: 2 }, "fill"],
        ["path", { d: "M3 10h18" }, "cut"],
        ["path", { d: "M8 3v4" }, "cut"],
        ["path", { d: "M16 3v4" }, "cut"],
        ["path", { d: "M9.45 15.5h5.1" }, "cut"],
    ],

    "calendar-heart": [
        ["rect", { x: 3, y: 5, width: 18, height: 16, rx: 2 }, "fill"],
        ["path", { d: "M3 10h18" }, "cut"],
        ["path", { d: "M8 3v4" }, "cut"],
        ["path", { d: "M16 3v4" }, "cut"],
        ["path", { d: "M12 18.22c-1.87-1.36-2.975-2.465-2.975-3.74A1.573 1.573 0 0 1 12 13.715a1.573 1.573 0 0 1 2.975.765c0 1.275-1.105 2.38-2.975 3.74Z" }, "cut"],
    ],

    "calendar-star": [
        ["rect", { x: 3, y: 5, width: 18, height: 16, rx: 2 }, "fill"],
        ["path", { d: "M3 10h18" }, "cut"],
        ["path", { d: "M8 3v4" }, "cut"],
        ["path", { d: "M16 3v4" }, "cut"],
        ["path", { d: "M12 12.355l.849 1.976 2.142.197-1.617 1.418.475 2.098L12 16.945l-1.849 1.099.475-2.098-1.617-1.418 2.142-.197Z" }, "cut"],
    ],

    "calendar-user": [
        ["rect", { x: 3, y: 5, width: 18, height: 16, rx: 2 }, "fill"],
        ["path", { d: "M3 10h18" }, "cut"],
        ["path", { d: "M8 3v4" }, "cut"],
        ["path", { d: "M16 3v4" }, "cut"],
        ["circle", { cx: 12, cy: 13.885, r: 1.445 }, "cut"],
        ["path", { d: "M9.28 18.39a2.72 2.72 0 0 1 5.44 0" }, "cut"],
    ],

    "calendar-clock": [
        ["rect", { x: 3, y: 5, width: 18, height: 16, rx: 2 }, "area"],
        ["path", { d: "M12.5 21L5 21C4.79 20.997 4.582 20.964 4.382 20.902C4.183 20.835 3.996 20.739 3.824 20.618C3.656 20.493 3.507 20.344 3.382 20.176C3.261 20.004 3.165 19.817 3.098 19.618C3.036 19.418 3.003 19.21 3 19L3 7C3.003 6.79 3.036 6.582 3.098 6.382C3.165 6.183 3.261 5.996 3.382 5.824C3.507 5.656 3.656 5.507 3.824 5.382C3.996 5.261 4.183 5.165 4.382 5.098C4.582 5.036 4.79 5.003 5 5L19 5C19.21 5.003 19.418 5.036 19.618 5.098C19.817 5.165 20.004 5.261 20.176 5.382C20.344 5.507 20.493 5.656 20.618 5.824C20.739 5.996 20.835 6.183 20.902 6.382C20.964 6.582 20.997 6.79 21 7L21 11.7" }],
        ["path", { d: "M3 10h18" }, "cut"],
        ["path", { d: "M8 3v4" }, "cut"],
        ["path", { d: "M16 3v4" }, "cut"],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["circle", { cx: 18, cy: 17.5, r: 3.7 }, "fill"],
        ["path", { d: "M18 15.8v1.8l1.3.8" }, "cut"],
    ],

    "calendar-search": [
        ["rect", { x: 3, y: 5, width: 18, height: 16, rx: 2 }, "area"],
        ["path", { d: "M12.5 21L5 21C4.79 20.997 4.582 20.964 4.382 20.902C4.183 20.835 3.996 20.739 3.824 20.618C3.656 20.493 3.507 20.344 3.382 20.176C3.261 20.004 3.165 19.817 3.098 19.618C3.036 19.418 3.003 19.21 3 19L3 7C3.003 6.79 3.036 6.582 3.098 6.382C3.165 6.183 3.261 5.996 3.382 5.824C3.507 5.656 3.656 5.507 3.824 5.382C3.996 5.261 4.183 5.165 4.382 5.098C4.582 5.036 4.79 5.003 5 5L19 5C19.21 5.003 19.418 5.036 19.618 5.098C19.817 5.165 20.004 5.261 20.176 5.382C20.344 5.507 20.493 5.656 20.618 5.824C20.739 5.996 20.835 6.183 20.902 6.382C20.964 6.582 20.997 6.79 21 7L21 11.7" }],
        ["path", { d: "M3 10h18" }, "cut"],
        ["path", { d: "M8 3v4" }, "cut"],
        ["path", { d: "M16 3v4" }, "cut"],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["circle", { cx: 17.4, cy: 16.9, r: 2.8 }, "fill"],
        ["path", { d: "M19.6 19.1l2 2" }],
    ],
});

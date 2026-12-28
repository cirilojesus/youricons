import { defineIcons } from "./types.ts";

export const business = defineIcons({
    "briefcase-plus": [
        ["rect", { x: 2.5, y: 6, width: 19, height: 12.5, rx: 2 }, "area"],
        ["path", { d: "M12.621 18.5L4.5 18.5C3.97 18.5 3.461 18.289 3.086 17.914C2.711 17.539 2.5 17.03 2.5 16.5L2.5 8C2.5 7.47 2.711 6.961 3.086 6.586C3.461 6.211 3.97 6 4.5 6L19.5 6C20.03 6 20.539 6.211 20.914 6.586C21.289 6.961 21.5 7.47 21.5 8L21.5 12.92" }],
        ["path", { d: "M16 6V4.5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2V6" }],
        ["path", { d: "M2.5 12h19" }, "cut"],
        ["circle", { cx: 18.5, cy: 18, r: 5, strokeWidth: 0 }, "gap"],
        ["path", { d: "M18.5 15v6" }],
        ["path", { d: "M15.5 18h6" }],
    ],

    "briefcase-check": [
        ["rect", { x: 2.5, y: 6, width: 19, height: 12.5, rx: 2 }, "area"],
        ["path", { d: "M12.621 18.5L4.5 18.5C3.97 18.5 3.461 18.289 3.086 17.914C2.711 17.539 2.5 17.03 2.5 16.5L2.5 8C2.5 7.47 2.711 6.961 3.086 6.586C3.461 6.211 3.97 6 4.5 6L19.5 6C20.03 6 20.539 6.211 20.914 6.586C21.289 6.961 21.5 7.47 21.5 8L21.5 12.92" }],
        ["path", { d: "M16 6V4.5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2V6" }],
        ["path", { d: "M2.5 12h19" }, "cut"],
        ["circle", { cx: 18.5, cy: 18, r: 5, strokeWidth: 0 }, "gap"],
        ["path", { d: "M15.5 18l2 2 3.5-4" }],
    ],

    "briefcase-search": [
        ["rect", { x: 2.5, y: 6, width: 19, height: 12.5, rx: 2 }, "area"],
        ["path", { d: "M13.526 18.5L4.5 18.5C3.97 18.5 3.461 18.289 3.086 17.914C2.711 17.539 2.5 17.03 2.5 16.5L2.5 8C2.5 7.47 2.711 6.961 3.086 6.586C3.461 6.211 3.97 6 4.5 6L19.5 6C20.03 6 20.539 6.211 20.914 6.586C21.289 6.961 21.5 7.47 21.5 8L21.5 14" }],
        ["path", { d: "M16 6V4.5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2V6" }],
        ["path", { d: "M2.5 12h19" }, "cut"],
        ["circle", { cx: 18.5, cy: 18, r: 5, strokeWidth: 0 }, "gap"],
        ["circle", { cx: 17.5, cy: 17.5, r: 2.75 }, "fill"],
        ["path", { d: "M19.5 19.5l2 2" }],
    ],

    "briefcase-dollar": [
        ["rect", { x: 2.5, y: 7, width: 19, height: 13.5, rx: 2 }, "fill"],
        ["path", { d: "M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" }],
        ["path", { d: "M12 9.45v8.6" }, "cut"],
        ["path", { d: "M14.4 10.95h-2.4a1.4 1.4 0 0 0 0 2.8h0a1.4 1.4 0 0 1 0 2.8h-2.4" }, "cut"],
    ],

    "org-chart": [
        ["circle", { cx: 12, cy: 5, r: 2.5 }, "fill"],
        ["path", { d: "M12 7.5v7" }],
        ["path", { d: "M5 14.5V13a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v1.5" }],
        ["circle", { cx: 5, cy: 18.5, r: 2.5 }, "fill"],
        ["circle", { cx: 12, cy: 18.5, r: 2.5 }, "fill"],
        ["circle", { cx: 19, cy: 18.5, r: 2.5 }, "fill"],
    ],

    contract: [
        ["path", { d: "M14 2.5H6a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.5z" }, "fill"],
        ["path", { d: "M14 2.5v6h6" }, "cut"],
        ["path", { d: "M8 9h3" }, "cut"],
        ["path", { d: "M8 12.5h8" }, "cut"],
        ["path", { d: "M8 17.5c1-1.5 2-1.6 2.3-.3s1 1.4 2 .2 1.4-1.2 2.2-.4h1.5" }, "cut"],
    ],

    signature: [
        ["path", { d: "M3 20.5h18" }],
        ["path", { d: "M3.5 15.5c3-1 4.5-5 4.5-8S6.5 4.5 6 7.5s.5 8 3 8 3-4 4-4-.2 3.5 1 3.5 2-2 3-2 1 2 2 2h1.5" }],
    ],

    resume: [
        ["path", { d: "M14 2.5H6a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.5z" }, "fill"],
        ["path", { d: "M14 2.5v6h6" }, "cut"],
        ["circle", { cx: 12, cy: 13, r: 2 }, "cut"],
        ["path", { d: "M8.5 19a3.5 3.5 0 0 1 7 0" }, "cut"],
    ],

    "id-badge": [
        ["rect", { x: 5, y: 3.5, width: 14, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M10 7h4" }, "cut"],
        ["circle", { cx: 12, cy: 11.5, r: 2.25 }, "cut"],
        ["path", { d: "M8.5 17.5a3.5 3.5 0 0 1 7 0" }, "cut"],
    ],

    meeting: [
        ["path", { d: "M2.5 15.5h19" }],
        ["path", { d: "M5 15.5v5.5" }],
        ["path", { d: "M19 15.5v5.5" }],
        ["circle", { cx: 5.25, cy: 7.5, r: 1.9 }, "fill"],
        ["circle", { cx: 12, cy: 5.5, r: 1.9 }, "fill"],
        ["circle", { cx: 18.75, cy: 7.5, r: 1.9 }, "fill"],
        ["path", { d: "M2.5 13a2.75 2.75 0 0 1 5.5 0" }],
        ["path", { d: "M9.5 11a2.5 2.5 0 0 1 5 0" }],
        ["path", { d: "M16 13a2.75 2.75 0 0 1 5.5 0" }],
    ],

    lectern: [
        ["path", { d: "M4.5 7.5h15l-2 4h-11z" }, "fill"],
        ["path", { d: "M9 11.5l1 10" }],
        ["path", { d: "M15 11.5l-1 10" }],
        ["path", { d: "M7 21.5h10" }],
    ],

    stamp: [
        ["circle", { cx: 12, cy: 5, r: 2.5 }, "fill"],
        ["path", { d: "M10.25 7.5 9.5 12h5l-.75-4.5" }, "cut"],
        ["rect", { x: 4, y: 12, width: 16, height: 5, rx: 1.5 }, "fill"],
        ["path", { d: "M5 21h14" }],
    ],

    stapler: [
        ["path", { d: "M4 14l13-4.8a2.5 2.5 0 0 1 3.5 2.3V14z" }, "fill"],
        ["path", { d: "M4 14v3" }, "cut"],
        ["rect", { x: 2.5, y: 17, width: 19, height: 3.5, rx: 1.75 }, "fill"],
    ],

    thumbtack: [
        ["path", { d: "M8.5 2.5h7L14 4v4.5l3 4.5H7l3-4.5V4z" }, "fill"],
        ["path", { d: "M12 13v8.5" }],
    ],

    binder: [
        ["rect", { x: 5, y: 2.5, width: 15, height: 19, rx: 2 }, "fill"],
        ["path", { d: "M9 2.5v19" }, "cut"],
        ["path", { d: "M3 7h4" }, "cut"],
        ["path", { d: "M3 12h4" }, "cut"],
        ["path", { d: "M3 17h4" }, "cut"],
        ["rect", { x: 12, y: 6.5, width: 5, height: 4, rx: 1 }, "cut"],
    ],

    whiteboard: [
        ["rect", { x: 3, y: 3, width: 18, height: 12, rx: 1.5 }, "fill"],
        ["path", { d: "M7 15l-2 6.5" }],
        ["path", { d: "M17 15l2 6.5" }],
        ["path", { d: "M6.5 10c1.5-2.5 3-3 4-1.5s2.5 1.5 4-1" }, "cut"],
    ],

    desk: [
        ["rect", { x: 5.5, y: 2.5, width: 7.5, height: 5.5, rx: 1 }, "fill"],
        ["path", { d: "M9.25 8v3" }],
        ["path", { d: "M2 11h20" }],
        ["path", { d: "M4 11v10" }],
        ["path", { d: "M20 11v10" }],
        ["path", { d: "M13.5 11v6h6.5" }],
        ["path", { d: "M15.75 14h2" }],
    ],

    "office-chair": [
        ["rect", { x: 7, y: 2.5, width: 10, height: 7.5, rx: 3 }, "fill"],
        ["path", { d: "M12 10v2.5" }, "cut"],
        ["rect", { x: 5, y: 12.5, width: 14, height: 3, rx: 1.5 }, "fill"],
        ["path", { d: "M12 15.5V19" }],
        ["path", { d: "M7 21.5 12 19l5 2.5" }],
    ],

    "file-cabinet": [
        ["rect", { x: 5, y: 2.5, width: 14, height: 19, rx: 2 }, "fill"],
        ["path", { d: "M5 9h14" }, "cut"],
        ["path", { d: "M5 15h14" }, "cut"],
        ["path", { d: "M10.5 5.75h3" }, "cut"],
        ["path", { d: "M10.5 12h3" }, "cut"],
        ["path", { d: "M10.5 18.25h3" }, "cut"],
    ],

    "paper-shredder": [
        ["path", { d: "M7 9V3h10v6" }],
        ["rect", { x: 3, y: 9, width: 18, height: 6, rx: 2 }, "fill"],
        ["path", { d: "M6.5 15v6" }],
        ["path", { d: "M10 15v5" }],
        ["path", { d: "M14 15v6" }],
        ["path", { d: "M17.5 15v5" }],
    ],

    "fountain-pen": [
        ["path", { d: "M12 21.5 7 12.5l2.5-6.5h5l2.5 6.5z" }, "fill"],
        ["path", { d: "M9.5 6V2.5h5V6" }],
        ["path", { d: "M12 13.25h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M12 15.5v6" }, "cut"],
    ],

    handshake: [
        ["path", { d: "M2 7l4-1.5 5 1 2-1 4.5.5L22 7.5" }],
        ["path", { d: "M2 15l2.5.5 6 5c1 .8 2 .5 2.5-.5" }],
        ["path", { d: "M11 6.5 8.5 10c1 1.5 3 1 4.5-.5l6 5.5c1 1.5-.5 3-2 2" }],
        ["path", { d: "M17 17c1 1.5-1 3-2.5 1.5" }],
        ["path", { d: "M13 20c1 .8 3-.5 1.5-2" }],
        ["path", { d: "M22 15.5l-3-.5" }],
    ],

    "name-tag": [
        ["rect", { x: 3, y: 6, width: 18, height: 15, rx: 2 }, "fill"],
        ["path", { d: "M3 11h18" }, "cut"],
        ["path", { d: "M8 16h8" }, "cut"],
        ["path", { d: "M10 6V3h4v3" }],
    ],

    strategy: [
        ["circle", { cx: 5.5, cy: 18, r: 2.5 }],
        ["path", { d: "M16 4l4 4" }],
        ["path", { d: "M20 4l-4 4" }],
        ["path", { d: "M8 17c5-1 1-7 5.5-8.5" }],
        ["path", { d: "M4 4l3.5 3.5" }],
        ["path", { d: "M7.5 4 4 7.5" }],
    ],

    "conveyor-belt": [
        ["rect", { x: 1.5, y: 14.5, width: 21, height: 6, rx: 3 }, "fill"],
        ["path", { d: "M5 17.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M12 17.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M19 17.5h.01", strokeWidth: 2.4 }, "cut"],
        ["rect", { x: 4, y: 6, width: 6, height: 6, rx: 0.8 }, "fill"],
        ["rect", { x: 13.5, y: 4, width: 7, height: 8, rx: 0.8 }, "fill"],
    ],

    timecard: [
        ["rect", { x: 5, y: 2.5, width: 14, height: 19, rx: 1.5 }, "fill"],
        ["circle", { cx: 12, cy: 8, r: 2.8 }, "cut"],
        ["path", { d: "M12 6.8V8.2l1 .6", strokeWidth: 1.5 }, "cut"],
        ["path", { d: "M8 14h8" }, "cut"],
        ["path", { d: "M8 17.5h8" }, "cut"],
    ],

    "hole-punch": [
        ["path", { d: "M3 14h18v5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 19z" }, "fill"],
        ["path", { d: "M4.5 8.5 20 5v4.5L6 14" }, "fill"],
        ["path", { d: "M8 17.3h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M16 17.3h.01", strokeWidth: 2.4 }, "cut"],
    ],

    "tape-dispenser": [
        ["path", { d: "M2.5 19.5V13a7 7 0 0 1 14 0c0 2 1.5 3 5 3v3.5z" }, "fill"],
        ["circle", { cx: 9.5, cy: 13, r: 2.8 }, "cut"],
        ["path", { d: "M21.5 13.5V16" }],
    ],

    "pencil-cup": [
        ["path", { d: "M5 10.5h14l-1.5 11h-11z" }, "fill"],
        ["path", { d: "M8.5 10.5V5l1.5-2.5L11.5 5v5.5" }],
        ["path", { d: "M15 10.5l1.5-7" }],
        ["path", { d: "M6 15h12" }, "cut"],
    ],

    glue: [
        ["path", { d: "M6 11h12v8.5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z" }, "fill"],
        ["path", { d: "M8 11l2.5-5h3L16 11z" }, "fill"],
        ["path", { d: "M12 6V2.5" }],
        ["path", { d: "M6 15h12" }, "cut"],
    ],

    "salary-envelope": [
        ["path", { d: "M3 9h18v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 20z" }, "fill"],
        ["path", { d: "M3 10l9 6 9-6" }, "cut"],
        ["path", { d: "M6.5 9V3h11v6" }, "fill"],
        ["path", { d: "M12 6h.01", strokeWidth: 2.4 }, "cut"],
    ],
});

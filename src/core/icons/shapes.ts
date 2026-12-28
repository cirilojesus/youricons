import { defineIcons } from "./types.ts";

export const shapes = defineIcons({
    shapes: [
        ["path", { d: "M12 2.5l4.5 7.5h-9z" }, "fill"],
        ["circle", { cx: 6.75, cy: 17, r: 4.25 }, "fill"],
        ["rect", { x: 13, y: 12.75, width: 8.5, height: 8.5, rx: 1.5 }, "fill"],
    ],

    parallelogram: [
        ["path", { d: "M7.5 5h14L16.5 19h-14z" }, "fill"],
    ],

    trapezoid: [
        ["path", { d: "M7.5 5h9l5 14h-19z" }, "fill"],
    ],

    "right-triangle": [
        ["path", { d: "M4 3.5V20h16.5z" }, "fill"],
        ["path", { d: "M4 15h5v5" }, "cut"],
    ],

    semicircle: [
        ["path", { d: "M2.5 16.75a9.5 9.5 0 0 1 19 0z" }, "fill"],
    ],

    "star-6": [
        ["path", { d: "M12 2L14.885 7.003L20.66 7L17.77 12L20.66 17L14.885 16.997L12 22L9.115 16.997L3.34 17L6.23 12L3.34 7L9.115 7.003Z" }, "fill"],
    ],

    heptagon: [
        ["path", { d: "M12 2.8L19.506 6.414L21.359 14.536L16.165 21.049L7.835 21.049L2.641 14.536L4.494 6.414Z" }, "fill"],
    ],

    squircle: [
        ["path", { d: "M12 3c7.2 0 9 1.8 9 9s-1.8 9-9 9-9-1.8-9-9 1.8-9 9-9z" }, "fill"],
    ],

    blob: [
        ["path", { d: "M14 3c4.2 0 7.5 2.5 7.5 6.5 0 2.5-1.5 3.5-1.5 5.5 0 3.5-3 6-7 6-5.5 0-10.5-2.5-10.5-7 0-3.5 3-4.5 4.5-7S10.5 3 14 3z" }, "fill"],
    ],

    "circle-half": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M12 3a9 9 0 0 1 0 18z", strokeWidth: 0 }, "inlay"],
    ],

    spiral: [
        ["path", { d: "M9.5 13.25a2.5 2.5 0 0 1 5 0a5 5 0 0 1-10 0a7.5 7.5 0 0 1 15 0" }],
    ],

    pyramid: [
        ["path", { d: "M12 2.5 3 17.5l9 4 9-4z" }, "fill"],
        ["path", { d: "M12 2.5v19" }, "cut"],
    ],

    "shape-union": [
        ["path", { d: "M3 5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-3H5a2 2 0 0 1-2-2z" }, "fill"],
    ],

    "shape-subtract": [
        ["path", { d: "M3 5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v2.5H9.5a2 2 0 0 0-2 2V16H5a2 2 0 0 1-2-2z" }, "fill"],
        ["rect", { x: 10.5, y: 10.5, width: 10.5, height: 10.5, rx: 2 }, "fill"],
    ],

    "shape-intersect": [
        ["path", { d: "M8 16H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v3" }],
        ["path", { d: "M16 8h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-3" }],
        ["rect", { x: 9, y: 9, width: 6, height: 6 }, "solid"],
    ],

    "vector-polygon": [
        ["rect", { x: 11.25, y: 3.25, width: 1.5, height: 1.5 }, "solid"],
        ["rect", { x: 19.25, y: 9.25, width: 1.5, height: 1.5 }, "solid"],
        ["rect", { x: 16.25, y: 18.75, width: 1.5, height: 1.5 }, "solid"],
        ["rect", { x: 6.25, y: 18.75, width: 1.5, height: 1.5 }, "solid"],
        ["rect", { x: 3.25, y: 9.25, width: 1.5, height: 1.5 }, "solid"],
        ["path", { d: "M12 4 20 10l-3 9.5H7L4 10 12 4" }],
    ],

    bezier: [
        ["path", { d: "M7 19.5C7 11 17 13 17 4.5" }],
        ["rect", { x: 3, y: 17.5, width: 4, height: 4, rx: 1 }, "fill"],
        ["rect", { x: 17, y: 2.5, width: 4, height: 4, rx: 1 }, "fill"],
        ["path", { d: "M5 17.5V10" }],
        ["path", { d: "M5 10h.01", strokeWidth: 3 }],
        ["path", { d: "M19 6.5V14" }],
        ["path", { d: "M19 14h.01", strokeWidth: 3 }],
    ],

    hexagon: [
        ["path", { d: "M12 2.5L20.227 7.25L20.227 16.75L12 21.5L3.773 16.75L3.773 7.25Z" }, "fill"],
    ],

    pentagon: [
        ["path", { d: "M12 3L21.035 9.564L17.584 20.186L6.416 20.186L2.965 9.564Z" }, "fill"],
    ],

    octagon: [
        ["path", { d: "M15.635 3.223L20.777 8.365L20.777 15.635L15.635 20.777L8.365 20.777L3.223 15.635L3.223 8.365L8.365 3.223Z" }, "fill"],
    ],

    rhombus: [
        ["path", { d: "M12 2.5 21.5 12 12 21.5 2.5 12z" }, "fill"],
    ],

    oval: [
        ["path", { d: "M21.5 12A9.5 6.5 0 1 1 2.5 12A9.5 6.5 0 1 1 21.5 12Z" }, "fill"],
    ],

    "star-4": [
        ["path", { d: "M12 2L14.263 9.737L22 12L14.263 14.263L12 22L9.737 14.263L2 12L9.737 9.737Z" }, "fill"],
    ],

    cube: [
        ["path", { d: "M12 2.5 20.5 7v10L12 21.5 3.5 17V7z" }, "fill"],
        ["path", { d: "M3.5 7 12 11.5 20.5 7" }, "cut"],
        ["path", { d: "M12 11.5v10" }, "cut"],
    ],

    cylinder: [
        ["path", { d: "M19.5 5.5A7.5 3 0 1 1 4.5 5.5A7.5 3 0 1 1 19.5 5.5Z" }, "fill"],
        ["path", { d: "M4.5 5.5v13c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-13" }],
    ],

    sphere: [
        ["circle", { cx: 12, cy: 12, r: 9.5 }, "fill"],
        ["path", { d: "M2.5 12c0 1.9 4.3 3.5 9.5 3.5s9.5-1.6 9.5-3.5" }, "cut"],
    ],

    cone: [
        ["path", { d: "M12 2.5 4.5 18" }],
        ["path", { d: "M12 2.5 19.5 18" }],
        ["path", { d: "M4.5 18c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3-3.4-3-7.5-3-7.5 1.3-7.5 3z" }, "fill"],
    ],
});

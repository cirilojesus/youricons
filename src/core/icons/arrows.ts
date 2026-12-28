import { defineIcons } from "./types.ts";

export const arrows = defineIcons({
    "arrow-up": [
        ["path", { d: "M12 20V4" }],
        ["path", { d: "M5 11l7-7 7 7" }],
    ],

    "arrow-down": [
        ["path", { d: "M12 4v16" }],
        ["path", { d: "M5 13l7 7 7-7" }],
    ],

    "arrow-left": [
        ["path", { d: "M20 12H4" }],
        ["path", { d: "M11 5l-7 7 7 7" }],
    ],

    "arrow-right": [
        ["path", { d: "M4 12h16" }],
        ["path", { d: "M13 5l7 7-7 7" }],
    ],

    "arrow-up-right": [
        ["path", { d: "M6 18 18 6" }],
        ["path", { d: "M8 6h10v10" }],
    ],

    "arrow-up-left": [
        ["path", { d: "M18 18 6 6" }],
        ["path", { d: "M16 6H6v10" }],
    ],

    "arrow-down-right": [
        ["path", { d: "M6 6l12 12" }],
        ["path", { d: "M18 8v10H8" }],
    ],

    "arrow-down-left": [
        ["path", { d: "M18 6 6 18" }],
        ["path", { d: "M6 8v10h10" }],
    ],

    "chevron-up": [
        ["path", { d: "M6 15l6-6 6 6" }],
    ],

    "chevron-down": [
        ["path", { d: "M6 9l6 6 6-6" }],
    ],

    "chevron-left": [
        ["path", { d: "M15 6l-6 6 6 6" }],
    ],

    "chevron-right": [
        ["path", { d: "M9 6l6 6-6 6" }],
    ],

    "chevrons-up": [
        ["path", { d: "M7 11.5l5-5 5 5" }],
        ["path", { d: "M7 17.5l5-5 5 5" }],
    ],

    "chevrons-down": [
        ["path", { d: "M7 6.5l5 5 5-5" }],
        ["path", { d: "M7 12.5l5 5 5-5" }],
    ],

    "chevrons-left": [
        ["path", { d: "M11.5 7l-5 5 5 5" }],
        ["path", { d: "M17.5 7l-5 5 5 5" }],
    ],

    "chevrons-right": [
        ["path", { d: "M6.5 7l5 5-5 5" }],
        ["path", { d: "M12.5 7l5 5-5 5" }],
    ],

    "caret-up": [
        ["path", { d: "M12 8L18 15L6 15Z" }, "solid"],
    ],

    "caret-down": [
        ["path", { d: "M6 9L18 9L12 16Z" }, "solid"],
    ],

    "caret-left": [
        ["path", { d: "M15 6L15 18L8 12Z" }, "solid"],
    ],

    "caret-right": [
        ["path", { d: "M9 6L16 12L9 18Z" }, "solid"],
    ],

    "arrow-up-circle": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M12 16.5v-9" }, "cut"],
        ["path", { d: "M8 11.5l4-4 4 4" }, "cut"],
    ],

    "arrow-down-circle": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M12 7.5v9" }, "cut"],
        ["path", { d: "M8 12.5l4 4 4-4" }, "cut"],
    ],

    "arrow-left-circle": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M16.5 12h-9" }, "cut"],
        ["path", { d: "M11.5 8l-4 4 4 4" }, "cut"],
    ],

    "arrow-right-circle": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M7.5 12h9" }, "cut"],
        ["path", { d: "M12.5 8l4 4-4 4" }, "cut"],
    ],

    undo: [
        ["path", { d: "M9 14 4 9l5-5" }],
        ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 0 11H11" }],
    ],

    redo: [
        ["path", { d: "M15 14l5-5-5-5" }],
        ["path", { d: "M20 9H9.5a5.5 5.5 0 0 0 0 11H13" }],
    ],

    "rotate-cw": [
        ["path", { d: "M20 12a8 8 0 1 1-2.4-5.7L20 8.5" }],
        ["path", { d: "M20 3.5v5h-5" }],
    ],

    "rotate-ccw": [
        ["path", { d: "M4 12a8 8 0 1 0 2.4-5.7L4 8.5" }],
        ["path", { d: "M4 3.5v5h5" }],
    ],

    refresh: [
        ["path", { d: "M19.5 10A8 8 0 0 0 5 8" }],
        ["path", { d: "M4.5 3.5V8H9" }],
        ["path", { d: "M4.5 14A8 8 0 0 0 19 16" }],
        ["path", { d: "M19.5 20.5V16H15" }],
    ],

    repeat: [
        ["path", { d: "M17 2.5 20.5 6 17 9.5" }],
        ["path", { d: "M3.5 11.5V10a4 4 0 0 1 4-4h13" }],
        ["path", { d: "M7 21.5 3.5 18 7 14.5" }],
        ["path", { d: "M20.5 12.5V14a4 4 0 0 1-4 4h-13" }],
    ],

    shuffle: [
        ["path", { d: "M16.5 3H21v4.5" }],
        ["path", { d: "M4 20 21 3" }],
        ["path", { d: "M21 16.5V21h-4.5" }],
        ["path", { d: "M15 15l6 6" }],
        ["path", { d: "M4 4l5 5" }],
    ],

    "arrows-left-right": [
        ["path", { d: "M7.5 4 4 7.5 7.5 11" }],
        ["path", { d: "M4 7.5h16" }],
        ["path", { d: "M16.5 13l3.5 3.5-3.5 3.5" }],
        ["path", { d: "M20 16.5H4" }],
    ],

    "arrows-up-down": [
        ["path", { d: "M4 7.5 7.5 4 11 7.5" }],
        ["path", { d: "M7.5 4v16" }],
        ["path", { d: "M13 16.5l3.5 3.5 3.5-3.5" }],
        ["path", { d: "M16.5 20V4" }],
    ],

    move: [
        ["path", { d: "M12 2.5v19" }],
        ["path", { d: "M2.5 12h19" }],
        ["path", { d: "M9 5.5l3-3 3 3" }],
        ["path", { d: "M9 18.5l3 3 3-3" }],
        ["path", { d: "M5.5 9l-3 3 3 3" }],
        ["path", { d: "M18.5 9l3 3-3 3" }],
    ],

    maximize: [
        ["path", { d: "M3 8.5V4a1 1 0 0 1 1-1h4.5" }],
        ["path", { d: "M15.5 3H20a1 1 0 0 1 1 1v4.5" }],
        ["path", { d: "M21 15.5V20a1 1 0 0 1-1 1h-4.5" }],
        ["path", { d: "M8.5 21H4a1 1 0 0 1-1-1v-4.5" }],
    ],

    minimize: [
        ["path", { d: "M8.5 3v4.5a1 1 0 0 1-1 1H3" }],
        ["path", { d: "M21 8.5h-4.5a1 1 0 0 1-1-1V3" }],
        ["path", { d: "M15.5 21v-4.5a1 1 0 0 1 1-1H21" }],
        ["path", { d: "M3 15.5h4.5a1 1 0 0 1 1 1V21" }],
    ],

    expand: [
        ["path", { d: "M14.5 3H21v6.5" }],
        ["path", { d: "M21 3l-7 7" }],
        ["path", { d: "M9.5 21H3v-6.5" }],
        ["path", { d: "M3 21l7-7" }],
    ],

    "trending-up": [
        ["path", { d: "M2.5 17.5l6.5-6.5 4 4 8.5-8.5" }],
        ["path", { d: "M15.5 6.5h6v6" }],
    ],

    "trending-down": [
        ["path", { d: "M2.5 6.5 9 13l4-4 8.5 8.5" }],
        ["path", { d: "M15.5 17.5h6v-6" }],
    ],

    "corner-down-left": [
        ["path", { d: "M9 10l-5 5 5 5" }],
        ["path", { d: "M20 4v7a4 4 0 0 1-4 4H4" }],
    ],

    "corner-up-right": [
        ["path", { d: "M15 14l5-5-5-5" }],
        ["path", { d: "M4 20v-7a4 4 0 0 1 4-4h12" }],
    ],

    "arrow-big-up": [
        ["path", { d: "M12 3l8.5 9h-5v8.5h-7V12h-5z" }, "fill"],
    ],

    "arrow-big-down": [
        ["path", { d: "M12 21l8.5-9h-5V3.5h-7V12h-5z" }, "fill"],
    ],

    "arrow-big-left": [
        ["path", { d: "M3 12l9-8.5v5h8.5v7H12v5z" }, "fill"],
    ],

    "arrow-big-right": [
        ["path", { d: "M21 12l-9-8.5v5H3.5v7H12v5z" }, "fill"],
    ],

    "arrow-up-to-line": [
        ["path", { d: "M5 3.5h14" }],
        ["path", { d: "M12 21V8.5" }],
        ["path", { d: "M6.5 14 12 8.5l5.5 5.5" }],
    ],

    "arrow-down-to-line": [
        ["path", { d: "M5 20.5h14" }],
        ["path", { d: "M12 3v12.5" }],
        ["path", { d: "M6.5 10 12 15.5l5.5-5.5" }],
    ],

    "arrow-left-to-line": [
        ["path", { d: "M3.5 5v14" }],
        ["path", { d: "M21 12H8.5" }],
        ["path", { d: "M14 6.5 8.5 12l5.5 5.5" }],
    ],

    "arrow-right-to-line": [
        ["path", { d: "M20.5 5v14" }],
        ["path", { d: "M3 12h12.5" }],
        ["path", { d: "M10 6.5l5.5 5.5-5.5 5.5" }],
    ],

    "arrow-up-from-line": [
        ["path", { d: "M5 20.5h14" }],
        ["path", { d: "M12 16V3.5" }],
        ["path", { d: "M6.5 9 12 3.5 17.5 9" }],
    ],

    "arrow-down-from-line": [
        ["path", { d: "M5 3.5h14" }],
        ["path", { d: "M12 8v12.5" }],
        ["path", { d: "M6.5 15l5.5 5.5 5.5-5.5" }],
    ],

    "chevron-up-circle": [
        ["circle", { cx: 12, cy: 12, r: 9.5 }, "fill"],
        ["path", { d: "M8 13.75l4-4 4 4" }, "cut"],
    ],

    "chevron-down-circle": [
        ["circle", { cx: 12, cy: 12, r: 9.5 }, "fill"],
        ["path", { d: "M8 10.25l4 4 4-4" }, "cut"],
    ],

    "chevron-left-circle": [
        ["circle", { cx: 12, cy: 12, r: 9.5 }, "fill"],
        ["path", { d: "M13.75 8l-4 4 4 4" }, "cut"],
    ],

    "chevron-right-circle": [
        ["circle", { cx: 12, cy: 12, r: 9.5 }, "fill"],
        ["path", { d: "M10.25 8l4 4-4 4" }, "cut"],
    ],

    "arrow-up-square": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 3 }, "fill"],
        ["path", { d: "M12 16.5v-9" }, "cut"],
        ["path", { d: "M8 11.5l4-4 4 4" }, "cut"],
    ],

    "arrow-down-square": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 3 }, "fill"],
        ["path", { d: "M12 7.5v9" }, "cut"],
        ["path", { d: "M8 12.5l4 4 4-4" }, "cut"],
    ],

    "arrow-left-square": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 3 }, "fill"],
        ["path", { d: "M16.5 12h-9" }, "cut"],
        ["path", { d: "M11.5 8l-4 4 4 4" }, "cut"],
    ],

    "arrow-right-square": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 3 }, "fill"],
        ["path", { d: "M7.5 12h9" }, "cut"],
        ["path", { d: "M12.5 8l4 4-4 4" }, "cut"],
    ],

    "corner-up-left": [
        ["path", { d: "M9 14 4 9l5-5" }],
        ["path", { d: "M20 20v-7a4 4 0 0 0-4-4H4" }],
    ],

    "corner-down-right": [
        ["path", { d: "M15 10l5 5-5 5" }],
        ["path", { d: "M4 4v7a4 4 0 0 0 4 4h12" }],
    ],

    "corner-left-up": [
        ["path", { d: "M14 9 9 4 4 9" }],
        ["path", { d: "M20 20h-7a4 4 0 0 1-4-4V4" }],
    ],

    "corner-right-up": [
        ["path", { d: "M10 9l5-5 5 5" }],
        ["path", { d: "M4 20h7a4 4 0 0 0 4-4V4" }],
    ],

    "corner-left-down": [
        ["path", { d: "M14 15l-5 5-5-5" }],
        ["path", { d: "M20 4h-7a4 4 0 0 0-4 4v12" }],
    ],

    "corner-right-down": [
        ["path", { d: "M10 15l5 5 5-5" }],
        ["path", { d: "M4 4h7a4 4 0 0 1 4 4v12" }],
    ],

    "u-turn-left": [
        ["path", { d: "M17.5 21V9.5a5.25 5.25 0 0 0-10.5 0v11" }],
        ["path", { d: "M3 16.5l4 4 4-4" }],
    ],

    "u-turn-right": [
        ["path", { d: "M6.5 21V9.5a5.25 5.25 0 0 1 10.5 0v11" }],
        ["path", { d: "M13 16.5l4 4 4-4" }],
    ],

    "arrow-arc-right": [
        ["path", { d: "M3.5 17.5a7.5 7.5 0 0 1 15 0" }],
        ["path", { d: "M15 14l3.5 3.5L22 14" }],
    ],

    "arrow-arc-left": [
        ["path", { d: "M20.5 17.5a7.5 7.5 0 0 0-15 0" }],
        ["path", { d: "M2 14l3.5 3.5L9 14" }],
    ],

    "arrow-loop": [
        ["path", { d: "M2.5 16.5c5 0 8.5-2 8.5-6.5a3.25 3.25 0 0 0-6.5 0c0 4.5 4 6.5 14 6.5" }],
        ["path", { d: "M16 13l3.5 3.5L16 20" }],
    ],

    "rotate-ccw-square": [
        ["rect", { x: 3, y: 11, width: 10, height: 10, rx: 2 }, "fill"],
        ["path", { d: "M21 15a8 8 0 0 0-8-8H8" }],
        ["path", { d: "M10.5 4 7.5 7l3 3" }],
    ],

    "rotate-cw-square": [
        ["rect", { x: 11, y: 11, width: 10, height: 10, rx: 2 }, "fill"],
        ["path", { d: "M3 15a8 8 0 0 1 8-8h5" }],
        ["path", { d: "M13.5 4l3 3-3 3" }],
    ],

    "arrow-merge": [
        ["path", { d: "M6 21v-4l6-6" }],
        ["path", { d: "M18 21v-4l-6-6V3" }],
        ["path", { d: "M8 7l4-4 4 4" }],
    ],

    "arrow-split": [
        ["path", { d: "M12 21v-8.5L5 5.5" }],
        ["path", { d: "M12 12.5l7-7" }],
        ["path", { d: "M5 10V5h5" }],
        ["path", { d: "M14 5h5v5" }],
    ],

    "chevrons-up-down": [
        ["path", { d: "M7 9l5-5 5 5" }],
        ["path", { d: "M7 15l5 5 5-5" }],
    ],

    "chevrons-down-up": [
        ["path", { d: "M7 4l5 5 5-5" }],
        ["path", { d: "M7 20l5-5 5 5" }],
    ],

    "chevrons-left-right": [
        ["path", { d: "M9 7l-5 5 5 5" }],
        ["path", { d: "M15 7l5 5-5 5" }],
    ],

    "chevrons-right-left": [
        ["path", { d: "M4 7l5 5-5 5" }],
        ["path", { d: "M20 7l-5 5 5 5" }],
    ],

    "chevron-first": [
        ["path", { d: "M17 6l-6 6 6 6" }],
        ["path", { d: "M7 6v12" }],
    ],

    "chevron-last": [
        ["path", { d: "M7 6l6 6-6 6" }],
        ["path", { d: "M17 6v12" }],
    ],

    "fold-vertical": [
        ["path", { d: "M3 12h18" }],
        ["path", { d: "M12 2.5V9" }],
        ["path", { d: "M9 6l3 3 3-3" }],
        ["path", { d: "M12 21.5V15" }],
        ["path", { d: "M9 18l3-3 3 3" }],
    ],

    "unfold-vertical": [
        ["path", { d: "M3 12h18" }],
        ["path", { d: "M12 9V2.5" }],
        ["path", { d: "M9 5.5l3-3 3 3" }],
        ["path", { d: "M12 15v6.5" }],
        ["path", { d: "M9 18.5l3 3 3-3" }],
    ],

    "fold-horizontal": [
        ["path", { d: "M12 3v18" }],
        ["path", { d: "M2.5 12H9" }],
        ["path", { d: "M6 9l3 3-3 3" }],
        ["path", { d: "M21.5 12H15" }],
        ["path", { d: "M18 9l-3 3 3 3" }],
    ],

    "unfold-horizontal": [
        ["path", { d: "M12 3v18" }],
        ["path", { d: "M9 12H2.5" }],
        ["path", { d: "M5.5 9l-3 3 3 3" }],
        ["path", { d: "M15 12h6.5" }],
        ["path", { d: "M18.5 9l3 3-3 3" }],
    ],

    shrink: [
        ["path", { d: "M14 10l7-7" }],
        ["path", { d: "M14 4.5V10h5.5" }],
        ["path", { d: "M10 14l-7 7" }],
        ["path", { d: "M10 19.5V14H4.5" }],
    ],

    "arrows-maximize": [
        ["path", { d: "M3 3l6 6" }],
        ["path", { d: "M3 8V3h5" }],
        ["path", { d: "M21 3l-6 6" }],
        ["path", { d: "M16 3h5v5" }],
        ["path", { d: "M3 21l6-6" }],
        ["path", { d: "M3 16v5h5" }],
        ["path", { d: "M21 21l-6-6" }],
        ["path", { d: "M16 21h5v-5" }],
    ],

    "arrows-minimize": [
        ["path", { d: "M3 3l6 6" }],
        ["path", { d: "M4 9h5V4" }],
        ["path", { d: "M21 3l-6 6" }],
        ["path", { d: "M15 4v5h5" }],
        ["path", { d: "M3 21l6-6" }],
        ["path", { d: "M4 15h5v5" }],
        ["path", { d: "M21 21l-6-6" }],
        ["path", { d: "M15 20v-5h5" }],
    ],

    "move-horizontal": [
        ["path", { d: "M3 12h18" }],
        ["path", { d: "M6.5 8.5 3 12l3.5 3.5" }],
        ["path", { d: "M17.5 8.5 21 12l-3.5 3.5" }],
    ],

    "move-vertical": [
        ["path", { d: "M12 3v18" }],
        ["path", { d: "M8.5 6.5 12 3l3.5 3.5" }],
        ["path", { d: "M8.5 17.5 12 21l3.5-3.5" }],
    ],

    "move-diagonal": [
        ["path", { d: "M4.5 19.5l15-15" }],
        ["path", { d: "M4.5 13v6.5H11" }],
        ["path", { d: "M13 4.5h6.5V11" }],
    ],

    "sort-alpha": [
        ["path", { d: "M6 4v16" }],
        ["path", { d: "M2.5 16.5 6 20l3.5-3.5" }],
        ["path", { d: "M13.5 11 16.5 3.5l3 7.5" }],
        ["path", { d: "M14.5 8.5h4" }],
        ["path", { d: "M13.5 14h6l-6 6.5h6" }],
    ],

    "flip-horizontal": [
        ["path", { d: "M9 5.5 3 18.5h6z" }, "fill"],
        ["path", { d: "M15 5.5l6 13h-6z" }, "fill"],
        ["path", { d: "M12 3.5h.01" }],
        ["path", { d: "M12 8.5h.01" }],
        ["path", { d: "M12 13.5h.01" }],
        ["path", { d: "M12 18.5h.01" }],
    ],

    "flip-vertical": [
        ["path", { d: "M5.5 9 18.5 3v6z" }, "fill"],
        ["path", { d: "M5.5 15l13 6v-6z" }, "fill"],
        ["path", { d: "M3.5 12h.01" }],
        ["path", { d: "M8.5 12h.01" }],
        ["path", { d: "M13.5 12h.01" }],
        ["path", { d: "M18.5 12h.01" }],
    ],

    "arrow-zigzag": [
        ["path", { d: "M3 6h12L7 13h13.5" }],
        ["path", { d: "M17 9.5l3.5 3.5-3.5 3.5" }],
    ],

    "arrow-wave": [
        ["path", { d: "M2.5 12c2-5 4.5-5 6.5 0s4.5 5 6.5 0h6" }],
        ["path", { d: "M18.5 9l3 3-3 3" }],
    ],

    "arrow-bounce": [
        ["path", { d: "M2.5 8c3.5 0 5 4 5.5 11 1-8 5-13 13-13" }],
        ["path", { d: "M18 3l3.5 3L18 9" }],
    ],

    "arrow-up-dashed": [
        ["path", { d: "M12 3v5" }],
        ["path", { d: "M5.5 9.5 12 3l6.5 6.5" }],
        ["path", { d: "M12 12v2" }],
        ["path", { d: "M12 18v3" }],
    ],

    "arrow-down-dashed": [
        ["path", { d: "M12 21v-5" }],
        ["path", { d: "M5.5 14.5 12 21l6.5-6.5" }],
        ["path", { d: "M12 12v-2" }],
        ["path", { d: "M12 6V3" }],
    ],

    "arrow-left-dashed": [
        ["path", { d: "M3 12h5" }],
        ["path", { d: "M9.5 5.5 3 12l6.5 6.5" }],
        ["path", { d: "M12 12h2" }],
        ["path", { d: "M18 12h3" }],
    ],

    "arrow-right-dashed": [
        ["path", { d: "M21 12h-5" }],
        ["path", { d: "M14.5 5.5 21 12l-6.5 6.5" }],
        ["path", { d: "M12 12h-2" }],
        ["path", { d: "M6 12H3" }],
    ],

    "arrows-circle": [
        ["path", { d: "M20.5 10A8.7 8.7 0 0 0 5 7" }],
        ["path", { d: "M4.5 3v4.5H9" }],
        ["path", { d: "M3.5 14A8.7 8.7 0 0 0 19 17" }],
        ["path", { d: "M19.5 21v-4.5H15" }],
    ],

    "arrows-join": [
        ["path", { d: "M3 5h4l5 7h9" }],
        ["path", { d: "M3 19h4l5-7" }],
        ["path", { d: "M17.5 8.5 21 12l-3.5 3.5" }],
    ],

    "arrows-fork": [
        ["path", { d: "M3 12h6l5-6.5h7" }],
        ["path", { d: "M9 12l5 6.5h7" }],
        ["path", { d: "M18.5 3 21 5.5 18.5 8" }],
        ["path", { d: "M18.5 16l2.5 2.5-2.5 2.5" }],
    ],

    "arrows-swap-diagonal": [
        ["path", { d: "M4 14V4h10" }],
        ["path", { d: "M4 4l7 7" }],
        ["path", { d: "M20 10v10H10" }],
        ["path", { d: "M20 20l-7-7" }],
    ],

    "arrow-width": [
        ["path", { d: "M3 4v16" }],
        ["path", { d: "M21 4v16" }],
        ["path", { d: "M7 12h10" }],
        ["path", { d: "M9.5 9 6.5 12l3 3" }],
        ["path", { d: "M14.5 9l3 3-3 3" }],
    ],

    "arrow-height": [
        ["path", { d: "M4 3h16" }],
        ["path", { d: "M4 21h16" }],
        ["path", { d: "M12 7v10" }],
        ["path", { d: "M9 9.5l3-3 3 3" }],
        ["path", { d: "M9 14.5l3 3 3-3" }],
    ],
});

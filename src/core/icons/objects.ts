import { defineIcons } from "./types.ts";

export const objects = defineIcons({
    award: [
        ["circle", { cx: 12, cy: 9, r: 6 }, "fill"],
        ["path", { d: "M8.5 13.9 7 22l5-3 5 3-1.5-8.1" }],
    ],

    trophy: [
        ["path", { d: "M7 3h10v6a5 5 0 0 1-10 0z" }, "fill"],
        ["path", { d: "M7 5H4.5a.5.5 0 0 0-.5.5V7a4 4 0 0 0 3.3 3.9" }],
        ["path", { d: "M17 5h2.5a.5.5 0 0 1 .5.5V7a4 4 0 0 1-3.3 3.9" }],
        ["path", { d: "M12 14v3.5" }],
        ["path", { d: "M8 21h8" }],
        ["path", { d: "M9.5 21v-1a2.5 2.5 0 0 1 5 0v1" }],
    ],

    crown: [
        ["path", { d: "M3 7l4.5 4.5L12 4l4.5 7.5L21 7l-2 11H5z" }, "fill"],
        ["path", { d: "M5 21h14" }],
    ],

    diamond: [
        ["path", { d: "M6.5 3.5h11L22 9l-10 12L2 9z" }, "fill"],
        ["path", { d: "M2 9h20" }, "cut"],
        ["path", { d: "M9.5 3.5 8 9l4 12 4-12-1.5-5.5" }, "cut"],
    ],

    target: [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["circle", { cx: 12, cy: 12, r: 5 }, "cut"],
        ["path", { d: "M12 12h.01", strokeWidth: 3 }, "cut"],
    ],

    compass: [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M15.5 8.5 14 14l-5.5 1.5L10 10z" }, "cut"],
    ],

    anchor: [
        ["circle", { cx: 12, cy: 5, r: 2.5 }, "fill"],
        ["path", { d: "M12 7.5V21" }],
        ["path", { d: "M5 12H2a10 10 0 0 0 20 0h-3" }],
        ["path", { d: "M8.5 11h7" }],
    ],

    briefcase: [
        ["rect", { x: 2.5, y: 7, width: 19, height: 13.5, rx: 2 }, "fill"],
        ["path", { d: "M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" }],
        ["path", { d: "M2.5 13h19" }, "cut"],
    ],

    building: [
        ["rect", { x: 4, y: 2.5, width: 16, height: 19, rx: 1.5 }, "fill"],
        ["path", { d: "M9.5 21.5v-4h5v4" }, "cut"],
        ["path", { d: "M8.5 7h.01", strokeWidth: 2.2 }, "cut"],
        ["path", { d: "M12 7h.01", strokeWidth: 2.2 }, "cut"],
        ["path", { d: "M15.5 7h.01", strokeWidth: 2.2 }, "cut"],
        ["path", { d: "M8.5 11h.01", strokeWidth: 2.2 }, "cut"],
        ["path", { d: "M12 11h.01", strokeWidth: 2.2 }, "cut"],
        ["path", { d: "M15.5 11h.01", strokeWidth: 2.2 }, "cut"],
    ],

    car: [
        ["path", { d: "M5 10h14l1.3.7a2 2 0 0 1 1.2 1.8V16a1 1 0 0 1-1 1h-17a1 1 0 0 1-1-1v-3.5a2 2 0 0 1 1.2-1.8z" }, "area"],
        ["path", { d: "M5 17H3.5a1 1 0 0 1-1-1v-3.5a2 2 0 0 1 1.2-1.8L5 10l2-4.3A2 2 0 0 1 8.8 4.5h6.4a2 2 0 0 1 1.8 1.2L19 10l1.3.7a2 2 0 0 1 1.2 1.8V16a1 1 0 0 1-1 1H19" }],
        ["path", { d: "M5 10h14" }],
        ["path", { d: "M9.5 17h5" }],
        ["circle", { cx: 7, cy: 17, r: 2 }, "fill"],
        ["circle", { cx: 17, cy: 17, r: 2 }, "fill"],
    ],

    plane: [
        ["path", { d: "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" }, "fill"],
    ],

    rocket: [
        ["path", { d: "M12 2.5c3.5 2 5 5.5 5 9.5v4.5H7V12c0-4 1.5-7.5 5-9.5z" }, "fill"],
        ["circle", { cx: 12, cy: 9.5, r: 1.75 }, "cut"],
        ["path", { d: "M7 13 4 15.5v3.5l3-2.5" }],
        ["path", { d: "M17 13l3 2.5v3.5l-3-2.5" }],
        ["path", { d: "M10 19.5v2" }],
        ["path", { d: "M14 19.5v2" }],
    ],

    coffee: [
        ["path", { d: "M4 8h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" }, "fill"],
        ["path", { d: "M17 9h1.5a3 3 0 0 1 0 6H17" }],
        ["path", { d: "M8 2v2.5" }],
        ["path", { d: "M12 2v2.5" }],
    ],

    lightbulb: [
        ["path", { d: "M9 18h6v-1.6c0-1 .5-1.8 1.2-2.5A6.5 6.5 0 1 0 7.8 13.9c.7.7 1.2 1.5 1.2 2.5z" }, "fill"],
        ["path", { d: "M9.5 21.5h5" }],
    ],

    palette: [
        ["path", { d: "M12 21.5a9.5 9.5 0 1 1 9.5-9.5c0 2.5-2 4-4.5 4H15a2 2 0 0 0-1.5 3.3c.5.6.3 2.2-1.5 2.2z" }, "fill"],
        ["path", { d: "M7.5 11h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M10 7h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M14.5 7h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M17 10.5h.01", strokeWidth: 2.5 }, "cut"],
    ],

    brush: [
        ["path", { d: "M18.4 2.6a2 2 0 0 1 3 3L13 14l-3-3z" }, "fill"],
        ["path", { d: "M9.6 13.4a3 3 0 0 0-4.2 0C4 14.8 4.5 17 2.5 18.5c2 2 6.5 2.5 8.6-.6a3 3 0 0 0-.1-4.1z" }, "fill"],
    ],

    scissors: [
        ["circle", { cx: 6, cy: 6, r: 3 }, "fill"],
        ["circle", { cx: 6, cy: 18, r: 3 }, "fill"],
        ["path", { d: "M20 4 8.1 15.9" }],
        ["path", { d: "M14.5 14.5 20 20" }],
        ["path", { d: "M8.1 8.1 12 12" }],
    ],

    wrench: [
        ["path", { d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z" }, "fill"],
    ],

    hammer: [
        ["path", { d: "M14 12 5 21a2.1 2.1 0 0 1-3-3l9-9" }],
        ["path", { d: "M17.6 15 22 10.6l-6.5-6.5a5 5 0 0 0-5.5-1L9 3.5l3 3V9l6 6z" }, "fill"],
    ],

    sparkles: [
        ["path", { d: "M10 3.5l1.6 4.4a2 2 0 0 0 1.2 1.2l4.4 1.6-4.4 1.6a2 2 0 0 0-1.2 1.2L10 17.9l-1.6-4.4a2 2 0 0 0-1.2-1.2L2.8 10.7l4.4-1.6a2 2 0 0 0 1.2-1.2z" }, "fill"],
        ["path", { d: "M19 2.5v4" }],
        ["path", { d: "M17 4.5h4" }],
        ["path", { d: "M19 16.5v4" }],
        ["path", { d: "M17 18.5h4" }],
    ],

    medal: [
        ["circle", { cx: 12, cy: 15, r: 5.5 }, "fill"],
        ["path", { d: "M8.5 10.7 5 2.5h4l3 6" }],
        ["path", { d: "M15.5 10.7 19 2.5h-4l-1.5 3" }],
    ],

    "star-badge": [
        ["circle", { cx: 12, cy: 12, r: 9.5 }, "fill"],
        ["path", { d: "M12 7.5L13.352 10.639L16.755 10.955L14.187 13.211L14.939 16.545L12 14.8L9.061 16.545L9.813 13.211L7.245 10.955L10.648 10.639Z" }, "cut"],
    ],

    glasses: [
        ["circle", { cx: 6, cy: 15, r: 3.5 }, "fill"],
        ["circle", { cx: 18, cy: 15, r: 3.5 }, "fill"],
        ["path", { d: "M9.5 15a2.5 2.5 0 0 1 5 0" }],
        ["path", { d: "M2.5 15 4.5 6" }],
        ["path", { d: "M21.5 15l-2-9" }],
    ],

    ticket: [
        ["path", { d: "M2.5 9V7a1.5 1.5 0 0 1 1.5-1.5h16A1.5 1.5 0 0 1 21.5 7v2a3 3 0 0 0 0 6v2a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 17v-2a3 3 0 0 0 0-6z" }, "fill"],
        ["path", { d: "M14 5.5v2" }, "cut"],
        ["path", { d: "M14 11v2" }, "cut"],
        ["path", { d: "M14 16.5v2" }, "cut"],
    ],

    "key-ring": [
        ["circle", { cx: 8, cy: 8, r: 5 }],
        ["path", { d: "M11 12.5l-1.5 9h3l.5-3" }],
        ["path", { d: "M13 11l8 4-1.5 2.5-2.5-1" }],
    ],

    "gift-bag": [
        ["path", { d: "M4 8.5h16l1 13H3z" }, "fill"],
        ["path", { d: "M8.5 8.5V6A2.5 2.5 0 0 1 11 3.5" }],
        ["path", { d: "M15.5 8.5V6A2.5 2.5 0 0 0 13 3.5" }],
        ["path", { d: "M12 18.2c-2.2-1.6-3.5-2.9-3.5-4.4a1.85 1.85 0 0 1 3.5-.9 1.85 1.85 0 0 1 3.5.9c0 1.5-1.3 2.8-3.5 4.4Z" }, "cut"],
    ],

    matches: [
        ["path", { d: "M6 21.5V9" }],
        ["path", { d: "M12 21.5V9" }],
        ["path", { d: "M18 21.5V13" }],
        ["path", { d: "M6 2.5c2 2.5 2 4 2 5a2 2 0 0 1-4 0c0-1 0-2.5 2-5z" }, "fill"],
        ["path", { d: "M12 7h.01", strokeWidth: 2.4 }],
        ["path", { d: "M18 11h.01", strokeWidth: 2.4 }],
    ],

    lighter: [
        ["rect", { x: 6, y: 11, width: 11, height: 10.5, rx: 2 }, "fill"],
        ["rect", { x: 8, y: 7.5, width: 5.5, height: 3.5, rx: 0.5 }, "fill"],
        ["path", { d: "M10.7 1.5c2 2 1.8 3 1.8 3.5a1.8 1.8 0 0 1-3.6 0c0-.5-.2-1.5 1.8-3.5z" }, "fill"],
        ["path", { d: "M13.5 9H16.5v2" }],
        ["path", { d: "M6 14.5h11" }, "cut"],
    ],

    "umbrella-closed": [
        ["path", { d: "M12 4.5 16 16H8z" }, "fill"],
        ["path", { d: "M12 4.5V2.5" }],
        ["path", { d: "M12 16v3a2.5 2.5 0 0 0 5 0" }],
    ],

    "safety-pin": [
        ["path", { d: "M5.5 16.5 17.5 4.5a2.8 2.8 0 0 1 4 4L10 20" }],
        ["circle", { cx: 6.5, cy: 18.5, r: 3 }],
        ["path", { d: "M10 20l-1.5.5" }],
    ],

    "paper-bag": [
        ["path", { d: "M5 3l2 1.5L9.5 3 12 4.5 14.5 3 17 4.5 19 3v18.5H5z" }, "fill"],
        ["path", { d: "M8.5 12h7" }, "cut"],
        ["path", { d: "M8.5 16h4" }, "cut"],
    ],
});

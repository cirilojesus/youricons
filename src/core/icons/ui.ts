import { defineIcons } from "./types.ts";

export const ui = defineIcons({
    "zoom-in": [
        ["circle", { cx: 10.5, cy: 10.5, r: 6.5 }, "fill"],
        ["path", { d: "M15.5 15.5 21 21" }],
        ["path", { d: "M10.5 8v5" }, "cut"],
        ["path", { d: "M8 10.5h5" }, "cut"],
    ],

    "zoom-out": [
        ["circle", { cx: 10.5, cy: 10.5, r: 6.5 }, "fill"],
        ["path", { d: "M15.5 15.5 21 21" }],
        ["path", { d: "M8 10.5h5" }, "cut"],
    ],

    menu: [
        ["path", { d: "M4 6h16" }],
        ["path", { d: "M4 12h16" }],
        ["path", { d: "M4 18h16" }],
    ],

    x: [
        ["path", { d: "M6 6l12 12" }],
        ["path", { d: "M18 6 6 18" }],
    ],

    plus: [
        ["path", { d: "M12 5v14" }],
        ["path", { d: "M5 12h14" }],
    ],

    minus: [
        ["path", { d: "M5 12h14" }],
    ],

    check: [
        ["path", { d: "M5 12.5l4.5 4.5L19 7.5" }],
    ],

    "check-double": [
        ["path", { d: "M2 12.5l4.5 4.5L16 7.5" }],
        ["path", { d: "M12 15.5l1.5 1.5L22 8.5" }],
    ],

    settings: [
        ["path", { d: "M9.997 5.293L10.75 2.583L13.25 2.583L14.003 5.293L15.326 5.841L17.775 4.457L19.543 6.225L18.159 8.674L18.707 9.997L21.417 10.75L21.417 13.25L18.707 14.003L18.159 15.326L19.543 17.775L17.775 19.543L15.326 18.159L14.003 18.707L13.25 21.417L10.75 21.417L9.997 18.707L8.674 18.159L6.225 19.543L4.457 17.775L5.841 15.326L5.293 14.003L2.583 13.25L2.583 10.75L5.293 9.997L5.841 8.674L4.457 6.225L6.225 4.457L8.674 5.841Z" }, "fill"],
        ["circle", { cx: 12, cy: 12, r: 3 }, "cut"],
    ],

    sliders: [
        ["path", { d: "M3 6h9" }],
        ["path", { d: "M18 6h3" }],
        ["circle", { cx: 15, cy: 6, r: 2.5 }, "fill"],
        ["path", { d: "M3 12h3" }],
        ["path", { d: "M12 12h9" }],
        ["circle", { cx: 9, cy: 12, r: 2.5 }, "fill"],
        ["path", { d: "M3 18h11" }],
        ["path", { d: "M20 18h1" }],
        ["circle", { cx: 17, cy: 18, r: 2.5 }, "fill"],
    ],

    "user-plus": [
        ["circle", { cx: 10, cy: 8, r: 4 }, "fill"],
        ["path", { d: "M2 21a8 8 0 0 1 16 0" }, "fill"],
        ["path", { d: "M19 8v6" }],
        ["path", { d: "M16 11h6" }],
    ],

    users: [
        ["circle", { cx: 9, cy: 8, r: 3.5 }, "fill"],
        ["path", { d: "M2.5 20a6.5 6.5 0 0 1 13 0" }, "fill"],
        ["path", { d: "M15.5 4.7a3.5 3.5 0 0 1 0 6.6" }],
        ["path", { d: "M18 13.8a6.5 6.5 0 0 1 3.5 6.2" }],
    ],

    star: [
        ["path", { d: "M12 3.1L14.469 9.202L21.035 9.664L15.994 13.898L17.584 20.286L12 16.8L6.416 20.286L8.006 13.898L2.965 9.664L9.531 9.202Z" }, "fill"],
    ],

    bell: [
        ["path", { d: "M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z" }, "fill"],
        ["path", { d: "M10 21h4" }],
    ],

    "bell-off": [
        ["path", { d: "M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z" }, "area"],
        ["path", { d: "M13.192 18L4.5 18L6 16.5L6 11C6 10.937 6.001 10.874 6.003 10.811M10.113 5.305C10.716 5.105 11.353 5 12 5C13.591 5 15.117 5.632 16.243 6.757C17.368 7.883 18 9.409 18 11L18 13.192" }],
        ["path", { d: "M10 21h4" }],
        ["path", { d: "M3 3l18 18", strokeWidth: 5 }, "gap"],
        ["path", { d: "M3 3l18 18" }],
    ],

    bookmark: [
        ["path", { d: "M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z" }, "fill"],
    ],

    filter: [
        ["path", { d: "M3.5 4h17l-6.5 8v6.5l-4 2V12z" }, "fill"],
    ],

    grid: [
        ["rect", { x: 4, y: 4, width: 6, height: 6, rx: 1 }, "fill"],
        ["rect", { x: 14, y: 4, width: 6, height: 6, rx: 1 }, "fill"],
        ["rect", { x: 4, y: 14, width: 6, height: 6, rx: 1 }, "fill"],
        ["rect", { x: 14, y: 14, width: 6, height: 6, rx: 1 }, "fill"],
    ],

    list: [
        ["path", { d: "M9 6h11" }],
        ["path", { d: "M9 12h11" }],
        ["path", { d: "M9 18h11" }],
        ["path", { d: "M4.5 6h.01", strokeWidth: 2.5 }],
        ["path", { d: "M4.5 12h.01", strokeWidth: 2.5 }],
        ["path", { d: "M4.5 18h.01", strokeWidth: 2.5 }],
    ],

    "more-horizontal": [
        ["path", { d: "M5 12h.01", strokeWidth: 3.5 }],
        ["path", { d: "M12 12h.01", strokeWidth: 3.5 }],
        ["path", { d: "M19 12h.01", strokeWidth: 3.5 }],
    ],

    "more-vertical": [
        ["path", { d: "M12 5h.01", strokeWidth: 3.5 }],
        ["path", { d: "M12 12h.01", strokeWidth: 3.5 }],
        ["path", { d: "M12 19h.01", strokeWidth: 3.5 }],
    ],

    eye: [
        ["path", { d: "M2 12C4.5 7.3 8 5 12 5s7.5 2.3 10 7c-2.5 4.7-6 7-10 7S4.5 16.7 2 12z" }, "fill"],
        ["circle", { cx: 12, cy: 12, r: 3 }, "cut"],
    ],

    "eye-off": [
        ["path", { d: "M2 12C4.5 7.3 8 5 12 5s7.5 2.3 10 7c-2.5 4.7-6 7-10 7S4.5 16.7 2 12z" }, "area"],
        ["path", { d: "M13.992 18.801C13.344 18.934 12.679 19 12 19C8 19 4.5 16.7 2 12C2.633 10.81 3.33 9.774 4.082 8.891M10.008 5.199C10.656 5.066 11.321 5 12 5C16 5 19.5 7.3 22 12C21.367 13.19 20.67 14.226 19.918 15.109" }],
        ["path", { d: "M3 3l18 18", strokeWidth: 5 }, "gap"],
        ["path", { d: "M3 3l18 18" }],
    ],

    lock: [
        ["rect", { x: 4.5, y: 11, width: 15, height: 10, rx: 2 }, "fill"],
        ["path", { d: "M8 11V7a4 4 0 0 1 8 0v4" }],
        ["path", { d: "M12 15v2" }, "cut"],
    ],

    unlock: [
        ["rect", { x: 4.5, y: 11, width: 15, height: 10, rx: 2 }, "fill"],
        ["path", { d: "M8 11V7a4 4 0 0 1 7.8-1.3" }],
        ["path", { d: "M12 15v2" }, "cut"],
    ],

    key: [
        ["circle", { cx: 7.5, cy: 16.5, r: 4.5 }, "fill"],
        ["path", { d: "M10.7 13.3 20 4" }],
        ["path", { d: "M16.5 7.5l3 3" }],
        ["path", { d: "M14 10l2 2" }],
    ],

    trash: [
        ["path", { d: "M4 6h16" }],
        ["path", { d: "M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" }],
        ["path", { d: "M6 6l1 14a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-14" }],
        ["path", { d: "M10 11v5.5" }],
        ["path", { d: "M14 11v5.5" }],
    ],

    edit: [
        ["path", { d: "M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4z" }, "fill"],
        ["path", { d: "M14.5 5.5l3 3" }, "cut"],
    ],

    copy: [
        ["rect", { x: 9, y: 9, width: 12, height: 12, rx: 2 }, "fill"],
        ["path", { d: "M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" }],
    ],

    link: [
        ["path", { d: "M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7" }],
        ["path", { d: "M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7" }],
    ],

    "external-link": [
        ["path", { d: "M18 13.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5.5" }],
        ["path", { d: "M15 3h6v6" }],
        ["path", { d: "M10 14 21 3" }],
    ],

    share: [
        ["circle", { cx: 18, cy: 5, r: 2.75 }, "fill"],
        ["circle", { cx: 6, cy: 12, r: 2.75 }, "fill"],
        ["circle", { cx: 18, cy: 19, r: 2.75 }, "fill"],
        ["path", { d: "M8.5 10.6l7-4.1" }],
        ["path", { d: "M8.5 13.4l7 4.1" }],
    ],

    download: [
        ["path", { d: "M12 3v12" }],
        ["path", { d: "M7 10l5 5 5-5" }],
        ["path", { d: "M4 16v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4" }],
    ],

    upload: [
        ["path", { d: "M12 15V3" }],
        ["path", { d: "M7 8l5-5 5 5" }],
        ["path", { d: "M4 16v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4" }],
    ],

    "log-out": [
        ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" }],
        ["path", { d: "M16 17l5-5-5-5" }],
        ["path", { d: "M21 12H9" }],
    ],

    "log-in": [
        ["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" }],
        ["path", { d: "M10 17l5-5-5-5" }],
        ["path", { d: "M15 12H3" }],
    ],

    info: [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M12 11v5.5" }, "cut"],
        ["path", { d: "M12 7.75h.01", strokeWidth: 2.5 }, "cut"],
    ],

    "alert-circle": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M12 7.5v5" }, "cut"],
        ["path", { d: "M12 16.25h.01", strokeWidth: 2.5 }, "cut"],
    ],

    "help-circle": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M9.2 9.3a3 3 0 0 1 5.8 1c0 2-3 2.4-3 4" }, "cut"],
        ["path", { d: "M12 17.25h.01", strokeWidth: 2.5 }, "cut"],
    ],

    "check-circle": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M8 12.2l2.8 2.8L16 9.5" }, "cut"],
    ],

    "x-circle": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M9 9l6 6" }, "cut"],
        ["path", { d: "M15 9l-6 6" }, "cut"],
    ],

    "plus-circle": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M12 8v8" }, "cut"],
        ["path", { d: "M8 12h8" }, "cut"],
    ],

    "minus-circle": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M8 12h8" }, "cut"],
    ],

    "toggle-off": [
        ["rect", { x: 2, y: 6, width: 20, height: 12, rx: 6 }, "fill"],
        ["circle", { cx: 8, cy: 12, r: 2.5 }, "cut"],
    ],

    "toggle-on": [
        ["rect", { x: 2, y: 6, width: 20, height: 12, rx: 6 }, "fill"],
        ["circle", { cx: 16, cy: 12, r: 2.5 }, "inlay"],
    ],

    calendar: [
        ["rect", { x: 3, y: 5, width: 18, height: 16, rx: 2 }, "fill"],
        ["path", { d: "M3 10h18" }, "cut"],
        ["path", { d: "M8 3v4" }, "cut"],
        ["path", { d: "M16 3v4" }, "cut"],
    ],

    clock: [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M12 7v5l3 2" }, "cut"],
    ],

    "map-pin": [
        ["path", { d: "M12 21.5s-7-6-7-11.5a7 7 0 0 1 14 0c0 5.5-7 11.5-7 11.5z" }, "fill"],
        ["circle", { cx: 12, cy: 10, r: 2.5 }, "cut"],
    ],

    globe: [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M3 12h18" }, "cut"],
        ["path", { d: "M12 3a13 13 0 0 1 0 18" }, "cut"],
        ["path", { d: "M12 3a13 13 0 0 0 0 18" }, "cut"],
    ],

    flag: [
        ["path", { d: "M5 21.5V3" }],
        ["path", { d: "M5 4h13.5l-3 4.5 3 4.5H5z" }, "fill"],
    ],

    tag: [
        ["path", { d: "M3 4a1 1 0 0 1 1-1h7l10 10-8 8L3 11z" }, "fill"],
        ["path", { d: "M7.5 7.5h.01", strokeWidth: 3 }, "cut"],
    ],

    zap: [
        ["path", { d: "M13 2 4 14h7l-1 8 9-12h-7z" }, "fill"],
    ],

    shield: [
        ["path", { d: "M12 2.5 4.5 5.5v6c0 4.6 3.2 8.2 7.5 10 4.3-1.8 7.5-5.4 7.5-10v-6z" }, "fill"],
    ],

    "shield-check": [
        ["path", { d: "M12 2.5 4.5 5.5v6c0 4.6 3.2 8.2 7.5 10 4.3-1.8 7.5-5.4 7.5-10v-6z" }, "fill"],
        ["path", { d: "M8.5 12l2.5 2.5 4.5-5" }, "cut"],
    ],

    "thumbs-up": [
        ["path", { d: "M7 10v11" }, "cut"],
        ["path", { d: "M7 10l4-7.5a2 2 0 0 1 3 2V9h5a2 2 0 0 1 2 2.3l-1.4 8A2 2 0 0 1 17.6 21H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1z" }, "fill"],
    ],

    "thumbs-down": [
        ["path", { d: "M17 14V3" }, "cut"],
        ["path", { d: "M17 14l-4 7.5a2 2 0 0 1-3-2V15H5a2 2 0 0 1-2-2.3l1.4-8A2 2 0 0 1 6.4 3H20a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1z" }, "fill"],
    ],

    smile: [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M8.5 14.5a4.5 4.5 0 0 0 7 0" }, "cut"],
        ["path", { d: "M9 9.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M15 9.5h.01", strokeWidth: 2.5 }, "cut"],
    ],

    frown: [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M8.5 16.5a4.5 4.5 0 0 1 7 0" }, "cut"],
        ["path", { d: "M9 9.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M15 9.5h.01", strokeWidth: 2.5 }, "cut"],
    ],

    circle: [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
    ],

    square: [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
    ],

    "square-check": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M7.5 12l3 3 6-6" }, "cut"],
    ],

    triangle: [
        ["path", { d: "M12 3.5L21 19.5L3 19.5Z" }, "fill"],
    ],

    loader: [
        ["path", { d: "M12 2.5v4" }],
        ["path", { d: "M12 17.5v4" }],
        ["path", { d: "M2.5 12h4" }],
        ["path", { d: "M17.5 12h4" }],
        ["path", { d: "M5.3 5.3l2.8 2.8" }],
        ["path", { d: "M15.9 15.9l2.8 2.8" }],
        ["path", { d: "M5.3 18.7l2.8-2.8" }],
        ["path", { d: "M15.9 8.1l2.8-2.8" }],
    ],

    "star-half": [
        ["path", { d: "M12 3.1l2.5 5.5 6 .7-4.5 4.1 1.3 5.9L12 16.3l-5.3 3 1.3-5.9L3.5 9.3l6-.7z" }, "fill"],
        ["path", { d: "M12 3.1v13.2l-5.3 3 1.3-5.9L3.5 9.3l6-.7z", strokeWidth: 0 }, "inlay"],
    ],

    "bell-ring": [
        ["path", { d: "M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z" }, "fill"],
        ["path", { d: "M10 21h4" }],
        ["path", { d: "M2.5 9.5A9.5 9.5 0 0 1 4.8 4" }],
        ["path", { d: "M21.5 9.5A9.5 9.5 0 0 0 19.2 4" }],
    ],

    "bell-dot": [
        ["path", { d: "M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z" }, "area"],
        ["path", { d: "M17.826 9.566C17.941 10.031 18 10.513 18 11L18 16.5L19.5 18L4.5 18L6 16.5L6 11C6 9.409 6.632 7.883 7.757 6.757C8.883 5.632 10.409 5 12 5C12.638 5 13.266 5.102 13.862 5.296" }],
        ["path", { d: "M10 21h4" }],
        ["circle", { cx: 19, cy: 4.5, r: 4.3, strokeWidth: 0 }, "gap"],
        ["circle", { cx: 19, cy: 4.5, r: 1.75 }, "solid"],
    ],

    "bell-plus": [
        ["path", { d: "M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z" }, "area"],
        ["path", { d: "M17.826 9.566C17.941 10.031 18 10.513 18 11L18 16.5L19.5 18L4.5 18L6 16.5L6 11C6 9.409 6.632 7.883 7.757 6.757C8.883 5.632 10.409 5 12 5C12.638 5 13.266 5.102 13.862 5.296" }],
        ["path", { d: "M10 21h4" }],
        ["circle", { cx: 19, cy: 4.5, r: 4.3, strokeWidth: 0 }, "gap"],
        ["path", { d: "M19 2v5" }],
        ["path", { d: "M16.5 4.5h5" }],
    ],

    "bell-minus": [
        ["path", { d: "M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z" }, "area"],
        ["path", { d: "M17.826 9.566C17.941 10.031 18 10.513 18 11L18 16.5L19.5 18L4.5 18L6 16.5L6 11C6 9.409 6.632 7.883 7.757 6.757C8.883 5.632 10.409 5 12 5C12.638 5 13.266 5.102 13.862 5.296" }],
        ["path", { d: "M10 21h4" }],
        ["circle", { cx: 19, cy: 4.5, r: 4.3, strokeWidth: 0 }, "gap"],
        ["path", { d: "M16.5 4.5h5" }],
    ],

    "bell-check": [
        ["path", { d: "M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z" }, "area"],
        ["path", { d: "M17.826 9.566C17.941 10.031 18 10.513 18 11L18 16.5L19.5 18L4.5 18L6 16.5L6 11C6 9.409 6.632 7.883 7.757 6.757C8.883 5.632 10.409 5 12 5C12.638 5 13.266 5.102 13.862 5.296" }],
        ["path", { d: "M10 21h4" }],
        ["circle", { cx: 19, cy: 4.5, r: 4.3, strokeWidth: 0 }, "gap"],
        ["path", { d: "M16.5 4.6l1.8 1.8 3-3.4" }],
    ],

    "bell-snooze": [
        ["path", { d: "M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z" }, "fill"],
        ["path", { d: "M10 21h4" }],
        ["path", { d: "M9.75 9.5h4.5l-4.5 4.5h4.5" }, "cut"],
    ],

    "app-badge": [
        ["path", { d: "M12 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6" }],
        ["circle", { cx: 18.5, cy: 5.5, r: 3 }, "fill"],
    ],

    toast: [
        ["path", { d: "M4 11V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6" }],
        ["rect", { x: 3, y: 14, width: 18, height: 6, rx: 1.5 }, "solid"],
        ["path", { d: "M6 17h8" }, "hole"],
        ["path", { d: "M17.5 17h.5" }, "hole"],
    ],

    dialog: [
        ["rect", { x: 2.5, y: 3.5, width: 19, height: 17, rx: 2 }, "fill"],
        ["path", { d: "M6.5 8h11" }, "cut"],
        ["path", { d: "M6.5 11.5h7" }, "cut"],
        ["rect", { x: 13, y: 15.5, width: 4, height: 1, rx: 0.5 }, "inlay"],
    ],

    "square-x": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M9 9l6 6" }, "cut"],
        ["path", { d: "M15 9l-6 6" }, "cut"],
    ],

    "window-minimize": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M8 15.5h8" }, "cut"],
    ],

    "window-maximize": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["rect", { x: 8, y: 8, width: 8, height: 8, rx: 1 }, "cut"],
    ],

    "window-restore": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["rect", { x: 7, y: 10, width: 7, height: 7, rx: 1 }, "cut"],
        ["path", { d: "M10 10V8a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-2" }, "cut"],
    ],

    focus: [
        ["path", { d: "M3 8V4a1 1 0 0 1 1-1h4" }],
        ["path", { d: "M16 3h4a1 1 0 0 1 1 1v4" }],
        ["path", { d: "M21 16v4a1 1 0 0 1-1 1h-4" }],
        ["path", { d: "M8 21H4a1 1 0 0 1-1-1v-4" }],
        ["circle", { cx: 12, cy: 12, r: 3.5 }, "fill"],
    ],

    "aspect-ratio": [
        ["rect", { x: 2, y: 5, width: 20, height: 14, rx: 2 }, "fill"],
        ["path", { d: "M6 12.5V9h3.5" }, "cut"],
        ["path", { d: "M18 11.5V15h-3.5" }, "cut"],
    ],

    "text-input": [
        ["rect", { x: 2, y: 7, width: 20, height: 10, rx: 2 }, "fill"],
        ["path", { d: "M6.5 9.5v5" }, "cut"],
    ],

    "search-field": [
        ["rect", { x: 2, y: 6.5, width: 20, height: 11, rx: 5.5 }, "fill"],
        ["circle", { cx: 8, cy: 11.5, r: 2.25 }, "cut"],
        ["path", { d: "M9.8 13.3l1.7 1.7" }, "cut"],
    ],

    textarea: [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M7 8h10" }, "cut"],
        ["path", { d: "M7 12h7" }, "cut"],
        ["path", { d: "M17.5 15.5l-2 2" }, "cut"],
    ],

    dropdown: [
        ["rect", { x: 2, y: 7, width: 20, height: 10, rx: 2 }, "fill"],
        ["path", { d: "M6 12h6" }, "cut"],
        ["path", { d: "M15.5 11l2 2 2-2" }, "cut"],
    ],

    slider: [
        ["path", { d: "M3 12h4" }],
        ["path", { d: "M15 12h6" }],
        ["circle", { cx: 10.5, cy: 12, r: 2.5 }, "solid"],
    ],

    stepper: [
        ["rect", { x: 2, y: 7, width: 20, height: 10, rx: 5 }, "fill"],
        ["path", { d: "M12 7v10" }, "cut"],
        ["path", { d: "M5.5 12h3" }, "cut"],
        ["path", { d: "M15.5 12h3" }, "cut"],
        ["path", { d: "M17 10.5v3" }, "cut"],
    ],

    "segmented-control": [
        ["rect", { x: 2, y: 7, width: 20, height: 10, rx: 5 }, "fill"],
        ["rect", { x: 5.5, y: 10.5, width: 6, height: 3, rx: 1.5 }, "inlay"],
    ],

    form: [
        ["rect", { x: 3, y: 3, width: 18, height: 5, rx: 1.5 }, "fill"],
        ["rect", { x: 3, y: 10, width: 18, height: 5, rx: 1.5 }, "fill"],
        ["rect", { x: 4, y: 18.5, width: 7, height: 2, rx: 0.5 }, "solid"],
    ],

    chip: [
        ["rect", { x: 2, y: 7, width: 20, height: 10, rx: 5 }, "fill"],
        ["path", { d: "M6.5 12h5" }, "cut"],
        ["path", { d: "M15 10.5l3 3" }, "cut"],
        ["path", { d: "M18 10.5l-3 3" }, "cut"],
    ],

    asterisk: [
        ["path", { d: "M12 5v14" }],
        ["path", { d: "M5.9 8.5l12.2 7" }],
        ["path", { d: "M5.9 15.5l12.2-7" }],
    ],

    "circle-dot": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["circle", { cx: 12, cy: 12, r: 3 }, "inlay"],
    ],

    "circle-dashed": [
        ["path", { d: "M13.408 3.111A9 9 0 0 1 17.29 4.719" }],
        ["path", { d: "M19.281 6.71A9 9 0 0 1 20.889 10.592" }],
        ["path", { d: "M20.889 13.408A9 9 0 0 1 19.281 17.29" }],
        ["path", { d: "M17.29 19.281A9 9 0 0 1 13.408 20.889" }],
        ["path", { d: "M10.592 20.889A9 9 0 0 1 6.71 19.281" }],
        ["path", { d: "M4.719 17.29A9 9 0 0 1 3.111 13.408" }],
        ["path", { d: "M3.111 10.592A9 9 0 0 1 4.719 6.71" }],
        ["path", { d: "M6.71 4.719A9 9 0 0 1 10.592 3.111" }],
    ],

    "square-dashed": [
        ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2" }],
        ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2" }],
        ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2" }],
        ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2" }],
        ["path", { d: "M10.5 3h3" }],
        ["path", { d: "M21 10.5v3" }],
        ["path", { d: "M10.5 21h3" }],
        ["path", { d: "M3 10.5v3" }],
    ],

    "select-all": [
        ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2" }],
        ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2" }],
        ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2" }],
        ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2" }],
        ["path", { d: "M10.5 3h3" }],
        ["path", { d: "M21 10.5v3" }],
        ["path", { d: "M10.5 21h3" }],
        ["path", { d: "M3 10.5v3" }],
        ["path", { d: "M8 12l3 3 5-5.5" }],
    ],

    "square-plus": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M12 8v8" }, "cut"],
        ["path", { d: "M8 12h8" }, "cut"],
    ],

    "square-minus": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M8 12h8" }, "cut"],
    ],

    lasso: [
        ["path", { d: "M7 12.9C4.6 12 3 10.3 3 8.4 3 5.4 7 3 12 3s9 2.4 9 5.4-4 5.4-9 5.4c-.6 0-1.2 0-1.8-.1" }],
        ["circle", { cx: 8.3, cy: 14.6, r: 1.75 }, "fill"],
        ["path", { d: "M8 16.4c-.4 2 .6 3.6 3.5 4.6" }],
    ],

    "mouse-pointer": [
        ["path", { d: "M5 3.5l14 6.5-6 2-2.5 6z" }, "fill"],
    ],

    "pointer-click": [
        ["path", { d: "M10.5 10.5 21 14.8l-4.5 1.6-1.9 4.6z" }, "fill"],
        ["path", { d: "M6 2.5V5" }],
        ["path", { d: "M2.5 6H5" }],
        ["path", { d: "M3.3 3.3l1.7 1.7" }],
        ["path", { d: "M10.5 3.5 9 5" }],
        ["path", { d: "M3.5 10.5 5 9" }],
    ],

    crosshair: [
        ["circle", { cx: 12, cy: 12, r: 8 }, "fill"],
        ["path", { d: "M12 2v5" }, "cut"],
        ["path", { d: "M12 17v5" }, "cut"],
        ["path", { d: "M2 12h5" }, "cut"],
        ["path", { d: "M17 12h5" }, "cut"],
    ],

    "vector-square": [
        ["rect", { x: 2.5, y: 2.5, width: 5, height: 5, rx: 1 }, "fill"],
        ["rect", { x: 16.5, y: 2.5, width: 5, height: 5, rx: 1 }, "fill"],
        ["rect", { x: 2.5, y: 16.5, width: 5, height: 5, rx: 1 }, "fill"],
        ["rect", { x: 16.5, y: 16.5, width: 5, height: 5, rx: 1 }, "fill"],
        ["path", { d: "M7.5 5h9" }],
        ["path", { d: "M7.5 19h9" }],
        ["path", { d: "M5 7.5v9" }],
        ["path", { d: "M19 7.5v9" }],
    ],

    "grip-vertical": [
        ["path", { d: "M9 5h.01", strokeWidth: 3.2 }],
        ["path", { d: "M15 5h.01", strokeWidth: 3.2 }],
        ["path", { d: "M9 12h.01", strokeWidth: 3.2 }],
        ["path", { d: "M15 12h.01", strokeWidth: 3.2 }],
        ["path", { d: "M9 19h.01", strokeWidth: 3.2 }],
        ["path", { d: "M15 19h.01", strokeWidth: 3.2 }],
    ],

    "grip-horizontal": [
        ["path", { d: "M5 9h.01", strokeWidth: 3.2 }],
        ["path", { d: "M5 15h.01", strokeWidth: 3.2 }],
        ["path", { d: "M12 9h.01", strokeWidth: 3.2 }],
        ["path", { d: "M12 15h.01", strokeWidth: 3.2 }],
        ["path", { d: "M19 9h.01", strokeWidth: 3.2 }],
        ["path", { d: "M19 15h.01", strokeWidth: 3.2 }],
    ],

    "dots-grid": [
        ["path", { d: "M5 5h.01", strokeWidth: 3.2 }],
        ["path", { d: "M5 12h.01", strokeWidth: 3.2 }],
        ["path", { d: "M5 19h.01", strokeWidth: 3.2 }],
        ["path", { d: "M12 5h.01", strokeWidth: 3.2 }],
        ["path", { d: "M12 12h.01", strokeWidth: 3.2 }],
        ["path", { d: "M12 19h.01", strokeWidth: 3.2 }],
        ["path", { d: "M19 5h.01", strokeWidth: 3.2 }],
        ["path", { d: "M19 12h.01", strokeWidth: 3.2 }],
        ["path", { d: "M19 19h.01", strokeWidth: 3.2 }],
    ],

    "ellipsis-circle": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M8 12h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M12 12h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M16 12h.01", strokeWidth: 2.5 }, "cut"],
    ],

    "menu-fold": [
        ["path", { d: "M11 6h10" }],
        ["path", { d: "M11 12h10" }],
        ["path", { d: "M11 18h10" }],
        ["path", { d: "M6.5 9l-3 3 3 3" }],
    ],

    "menu-unfold": [
        ["path", { d: "M11 6h10" }],
        ["path", { d: "M11 12h10" }],
        ["path", { d: "M11 18h10" }],
        ["path", { d: "M3.5 9l3 3-3 3" }],
    ],

    "octagon-alert": [
        ["path", { d: "M15.674 3.131L20.869 8.326L20.869 15.674L15.674 20.869L8.326 20.869L3.131 15.674L3.131 8.326L8.326 3.131Z" }, "fill"],
        ["path", { d: "M12 7.5v5" }, "cut"],
        ["path", { d: "M12 16.25h.01", strokeWidth: 2.5 }, "cut"],
    ],

    "octagon-x": [
        ["path", { d: "M15.674 3.131L20.869 8.326L20.869 15.674L15.674 20.869L8.326 20.869L3.131 15.674L3.131 8.326L8.326 3.131Z" }, "fill"],
        ["path", { d: "M9 9l6 6" }, "cut"],
        ["path", { d: "M15 9l-6 6" }, "cut"],
    ],

    ban: [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M5.6 5.6l12.8 12.8" }, "cut"],
    ],

    "loader-circle": [
        ["path", { d: "M12 3A9 9 0 1 1 3 12" }],
    ],

    "progress-bar": [
        ["rect", { x: 2, y: 8.5, width: 20, height: 7, rx: 3.5 }, "fill"],
        ["path", { d: "M6 12h7" }, "cut"],
    ],

    pagination: [
        ["rect", { x: 8.5, y: 8.5, width: 7, height: 7, rx: 1.5 }, "fill"],
        ["path", { d: "M4.5 9 2 12l2.5 3" }],
        ["path", { d: "M19.5 9l2.5 3-2.5 3" }],
    ],

    carousel: [
        ["rect", { x: 6.5, y: 4, width: 11, height: 16, rx: 2 }, "fill"],
        ["path", { d: "M2.5 7v10" }],
        ["path", { d: "M21.5 7v10" }],
    ],

    "star-off": [
        ["path", { d: "M12 3.1l2.6 5.5 6 .7-4.5 4.1 1.2 5.9L12 16.3l-5.3 3 1.2-5.9-4.5-4.1 6-.7z" }, "area"],
        ["path", { d: "M10.687 5.878L12 3.1L14.6 8.6L20.6 9.3L17.203 12.395M11.675 16.484L6.7 19.3L7.9 13.4L3.4 9.3L4.378 9.186" }],
        ["path", { d: "M3 3l18 18", strokeWidth: 5 }, "gap"],
        ["path", { d: "M3 3l18 18" }],
    ],

    "heart-off": [
        ["path", { d: "M12 20C7 17 3.5 13.5 3.5 9.2A4.5 4.5 0 0 1 12 6.5a4.5 4.5 0 0 1 8.5 2.7C20.5 13.5 17 17 12 20z" }, "area"],
        ["path", { d: "M13.944 18.753C13.327 19.178 12.677 19.594 12 20C7 17 3.5 13.5 3.5 9.2C3.445 8.883 3.424 8.562 3.437 8.245M8.823 4.015C9.132 4.077 9.436 4.172 9.729 4.3C10.727 4.734 11.534 5.516 12 6.5C12.466 5.516 13.273 4.734 14.271 4.3C15.27 3.865 16.392 3.807 17.429 4.137C18.467 4.467 19.35 5.161 19.915 6.092C20.479 7.023 20.687 8.127 20.5 9.2C20.5 10.953 19.918 12.574 18.89 14.081" }],
        ["path", { d: "M3 3l18 18", strokeWidth: 5 }, "gap"],
        ["path", { d: "M3 3l18 18" }],
    ],

    "search-x": [
        ["circle", { cx: 10.5, cy: 10.5, r: 6.5 }, "fill"],
        ["path", { d: "M15.5 15.5 21 21" }],
        ["path", { d: "M8.5 8.5l4 4" }, "cut"],
        ["path", { d: "M12.5 8.5l-4 4" }, "cut"],
    ],

    "text-search": [
        ["path", { d: "M3 5h18" }],
        ["path", { d: "M3 11h6" }],
        ["path", { d: "M3 17h5" }],
        ["circle", { cx: 15.5, cy: 14, r: 4 }, "fill"],
        ["path", { d: "M18.5 17l3 3" }],
    ],

    replace: [
        ["rect", { x: 3, y: 3, width: 7, height: 7, rx: 1.5 }, "fill"],
        ["rect", { x: 14, y: 14, width: 7, height: 7, rx: 1.5 }, "fill"],
        ["path", { d: "M14 5.5h2.5A2.5 2.5 0 0 1 19 8v2.5" }],
        ["path", { d: "M16.5 8.5 19 11l2.5-2.5" }],
        ["path", { d: "M10 18.5H7.5A2.5 2.5 0 0 1 5 16v-2.5" }],
        ["path", { d: "M2.5 15.5 5 13l2.5 2.5" }],
    ],

    "filter-x": [
        ["path", { d: "M2.5 4h14l-5.5 7v6.5l-3.5 2V11z" }, "fill"],
        ["path", { d: "M15.5 14.5l5 5" }],
        ["path", { d: "M20.5 14.5l-5 5" }],
    ],

    "list-filter": [
        ["path", { d: "M3 6h18" }],
        ["path", { d: "M6.5 12h11" }],
        ["path", { d: "M10 18h4" }],
    ],

    "sort-ascending": [
        ["path", { d: "M6 4v16" }],
        ["path", { d: "M3 17l3 3 3-3" }],
        ["path", { d: "M13 6h3" }],
        ["path", { d: "M13 12h5.5" }],
        ["path", { d: "M13 18h8" }],
    ],

    "sort-descending": [
        ["path", { d: "M6 4v16" }],
        ["path", { d: "M3 17l3 3 3-3" }],
        ["path", { d: "M13 6h8" }],
        ["path", { d: "M13 12h5.5" }],
        ["path", { d: "M13 18h3" }],
    ],

    "sliders-vertical": [
        ["path", { d: "M6 3v9" }],
        ["path", { d: "M6 18v3" }],
        ["circle", { cx: 6, cy: 15, r: 2.5 }, "fill"],
        ["path", { d: "M12 3v3" }],
        ["path", { d: "M12 12v9" }],
        ["circle", { cx: 12, cy: 9, r: 2.5 }, "fill"],
        ["path", { d: "M18 3v11" }],
        ["path", { d: "M18 20v1" }],
        ["circle", { cx: 18, cy: 17, r: 2.5 }, "fill"],
    ],

    "list-details": [
        ["rect", { x: 3, y: 4, width: 6.5, height: 6.5, rx: 1.5 }, "fill"],
        ["path", { d: "M13 5.5h8" }],
        ["path", { d: "M13 9h5" }],
        ["rect", { x: 3, y: 13.5, width: 6.5, height: 6.5, rx: 1.5 }, "fill"],
        ["path", { d: "M13 15h8" }],
        ["path", { d: "M13 18.5h5" }],
    ],

    "view-gallery": [
        ["rect", { x: 3, y: 3, width: 18, height: 12, rx: 2 }, "fill"],
        ["rect", { x: 4, y: 18.5, width: 3, height: 2 }, "solid"],
        ["rect", { x: 10.5, y: 18.5, width: 3, height: 2 }, "solid"],
        ["rect", { x: 17, y: 18.5, width: 3, height: 2 }, "solid"],
    ],

    unlink: [
        ["path", { d: "M10.5 7 13 4.5a3.9 3.9 0 0 1 5.5 0l1 1a3.9 3.9 0 0 1 0 5.5L17 13.5" }],
        ["path", { d: "M13.5 17 11 19.5a3.9 3.9 0 0 1-5.5 0l-1-1a3.9 3.9 0 0 1 0-5.5L7 10.5" }],
        ["path", { d: "M3 7.5h2.5" }],
        ["path", { d: "M7.5 3v2.5" }],
        ["path", { d: "M21 16.5h-2.5" }],
        ["path", { d: "M16.5 21v-2.5" }],
    ],

    pin: [
        ["path", { d: "M8.5 3h7" }],
        ["path", { d: "M10 3.5V9l-3.5 4.5v1h11v-1L14 9V3.5" }],
        ["path", { d: "M12 14.5V21" }],
    ],

    "pin-off": [
        ["path", { d: "M8.5 3h7" }],
        ["path", { d: "M10 3.5L10 5.192M7.459 12.267L6.5 13.5L6.5 14.5L9.692 14.5M14.671 9.863L14 9L14 3.5" }],
        ["path", { d: "M12 16.808L12 21" }],
        ["path", { d: "M3 3l18 18", strokeWidth: 5 }, "gap"],
        ["path", { d: "M3 3l18 18" }],
    ],

    "bookmark-plus": [
        ["path", { d: "M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z" }, "fill"],
        ["path", { d: "M12 6.5v6" }, "cut"],
        ["path", { d: "M9 9.5h6" }, "cut"],
    ],

    "bookmark-minus": [
        ["path", { d: "M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z" }, "fill"],
        ["path", { d: "M9 9.5h6" }, "cut"],
    ],

    "bookmark-check": [
        ["path", { d: "M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z" }, "fill"],
        ["path", { d: "M9 9.5l2 2 4-4.5" }, "cut"],
    ],

    "bookmark-x": [
        ["path", { d: "M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z" }, "fill"],
        ["path", { d: "M10.045 7.845l3.91 3.91" }, "cut"],
        ["path", { d: "M13.955 7.845l-3.91 3.91" }, "cut"],
    ],

    "bookmark-star": [
        ["path", { d: "M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z" }, "fill"],
        ["path", { d: "M12 6.655l.849 1.976 2.142.197-1.617 1.418.475 2.098L12 11.245l-1.849 1.099.475-2.098-1.617-1.418 2.142-.197Z" }, "cut"],
    ],

    "bell-search": [
        ["path", { d: "M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z" }, "area"],
        ["path", { d: "M11.5 18L4.5 18L6 16.5L6 11C6.016 10.372 6.115 9.748 6.294 9.146C6.503 8.554 6.79 7.991 7.146 7.473C7.528 6.975 7.975 6.528 8.473 6.146C8.991 5.79 9.554 5.503 10.146 5.294C10.748 5.115 11.372 5.016 12 5C12.628 5.016 13.252 5.115 13.854 5.294C14.446 5.503 15.009 5.79 15.527 6.146C16.025 6.528 16.472 6.975 16.854 7.473C17.21 7.991 17.497 8.554 17.706 9.146C17.885 9.748 17.984 10.372 18 11" }],
        ["path", { d: "M10 21L12.5 21" }],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["circle", { cx: 17.4, cy: 16.9, r: 2.8 }, "fill"],
        ["path", { d: "M19.6 19.1l2 2" }],
    ],

    "bell-cog": [
        ["path", { d: "M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z" }, "area"],
        ["path", { d: "M11.5 18L4.5 18L6 16.5L6 11C6.016 10.372 6.115 9.748 6.294 9.146C6.503 8.554 6.79 7.991 7.146 7.473C7.528 6.975 7.975 6.528 8.473 6.146C8.991 5.79 9.554 5.503 10.146 5.294C10.748 5.115 11.372 5.016 12 5C12.628 5.016 13.252 5.115 13.854 5.294C14.446 5.503 15.009 5.79 15.527 6.146C16.025 6.528 16.472 6.975 16.854 7.473C17.21 7.991 17.497 8.554 17.706 9.146C17.885 9.748 17.984 10.372 18 11" }],
        ["path", { d: "M10 21L12.5 21" }],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["path", { d: "M16.776 14.652l.33-1.358h1.788l.33 1.358.631.364 1.341-.393.894 1.548-1.011.965v.728l1.011.965-.894 1.548-1.341-.393-.631.364-.33 1.358h-1.788l-.33-1.358-.631-.364-1.341.393-.894-1.548 1.011-.965v-.728l-1.011-.965.894-1.548 1.341.393Z" }, "fill"],
    ],

    "bell-pause": [
        ["path", { d: "M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z" }, "area"],
        ["path", { d: "M11.5 18L4.5 18L6 16.5L6 11C6.016 10.372 6.115 9.748 6.294 9.146C6.503 8.554 6.79 7.991 7.146 7.473C7.528 6.975 7.975 6.528 8.473 6.146C8.991 5.79 9.554 5.503 10.146 5.294C10.748 5.115 11.372 5.016 12 5C12.628 5.016 13.252 5.115 13.854 5.294C14.446 5.503 15.009 5.79 15.527 6.146C16.025 6.528 16.472 6.975 16.854 7.473C17.21 7.991 17.497 8.554 17.706 9.146C17.885 9.748 17.984 10.372 18 11" }],
        ["path", { d: "M10 21L12.5 21" }],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["path", { d: "M16.4 14.9v5.2" }],
        ["path", { d: "M19.6 14.9v5.2" }],
    ],

    "bell-heart": [
        ["path", { d: "M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z" }, "area"],
        ["path", { d: "M11.5 18L4.5 18L6 16.5L6 11C6.016 10.372 6.115 9.748 6.294 9.146C6.503 8.554 6.79 7.991 7.146 7.473C7.528 6.975 7.975 6.528 8.473 6.146C8.991 5.79 9.554 5.503 10.146 5.294C10.748 5.115 11.372 5.016 12 5C12.628 5.016 13.252 5.115 13.854 5.294C14.446 5.503 15.009 5.79 15.527 6.146C16.025 6.528 16.472 6.975 16.854 7.473C17.21 7.991 17.497 8.554 17.706 9.146C17.885 9.748 17.984 10.372 18 11" }],
        ["path", { d: "M10 21L12.5 21" }],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["path", { d: "M18 20.7c-2.2-1.6-3.5-2.9-3.5-4.4a1.85 1.85 0 0 1 3.5-.9 1.85 1.85 0 0 1 3.5.9c0 1.5-1.3 2.8-3.5 4.4Z" }, "fill"],
    ],

    "search-check": [
        ["circle", { cx: 11, cy: 11, r: 8 }, "fill"],
        ["path", { d: "M21 21l-4.35-4.35" }],
        ["path", { d: "M8.15 11.285l1.9 1.9 3.8-4.37" }, "cut"],
    ],

    "search-heart": [
        ["circle", { cx: 11, cy: 11, r: 8 }, "fill"],
        ["path", { d: "M21 21l-4.35-4.35" }],
        ["path", { d: "M11 14.04c-2.09-1.52-3.325-2.755-3.325-4.18A1.758 1.758 0 0 1 11 9.005a1.758 1.758 0 0 1 3.325.855c0 1.425-1.235 2.66-3.325 4.18Z" }, "cut"],
    ],

    "search-star": [
        ["circle", { cx: 11, cy: 11, r: 8 }, "fill"],
        ["path", { d: "M21 21l-4.35-4.35" }],
        ["path", { d: "M11 7.485l.949 2.209 2.394.22-1.807 1.585.53 2.344L11 12.615 8.934 13.843l.53-2.344-1.807-1.585 2.394-.22Z" }, "cut"],
    ],

    "search-dollar": [
        ["circle", { cx: 11, cy: 11, r: 8 }, "fill"],
        ["path", { d: "M21 21l-4.35-4.35" }],
        ["path", { d: "M12.995 9.385c-.38-.76-1.14-1.045-1.995-1.045-1.235 0-2.09.57-2.09 1.33 0 1.995 4.275.665 4.275 2.66 0 .855-.95 1.33-2.185 1.33-.95 0-1.805-.38-2.185-1.14" }, "cut"],
        ["path", { d: "M11 7.2v1.14" }, "cut"],
        ["path", { d: "M11 13.66v1.14" }, "cut"],
    ],

    "search-code": [
        ["circle", { cx: 11, cy: 11, r: 8 }, "fill"],
        ["path", { d: "M21 21l-4.35-4.35" }],
        ["path", { d: "M9.48 8.72L7.2 11l2.28 2.28" }, "cut"],
        ["path", { d: "M12.52 8.72L14.8 11l-2.28 2.28" }, "cut"],
    ],

    "search-user": [
        ["circle", { cx: 11, cy: 11, r: 8 }, "fill"],
        ["path", { d: "M21 21l-4.35-4.35" }],
        ["circle", { cx: 11, cy: 9.195, r: 1.615 }, "cut"],
        ["path", { d: "M7.96 14.23a3.04 3.04 0 0 1 6.08 0" }, "cut"],
    ],

    "circle-heart": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M12 15.52c-2.42-1.76-3.85-3.19-3.85-4.84A2.035 2.035 0 0 1 12 9.69a2.035 2.035 0 0 1 3.85.99c0 1.65-1.43 3.08-3.85 4.84Z" }, "cut"],
    ],

    "circle-star": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M12 7.93l1.099 2.558 2.772.255-2.092 1.835.614 2.714L12 13.87 9.608 15.292l.613-2.714-2.092-1.835 2.772-.255Z" }, "cut"],
    ],

    "circle-bolt": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M12.99 8.04l-3.74 4.62H12l-.99 3.3 3.74-4.62H12Z" }, "cut"],
    ],

    "circle-lock": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M9.36 11.56h5.28a1.1 1.1 0 0 1 1.1 1.1v2.86a1.1 1.1 0 0 1-1.1 1.1H9.36a1.1 1.1 0 0 1-1.1-1.1v-2.86a1.1 1.1 0 0 1 1.1-1.1Z" }, "cut"],
        ["path", { d: "M9.91 11.56v-1.43a2.09 2.09 0 0 1 4.18 0v1.43" }, "cut"],
    ],

    "circle-moon": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M15.74 12.77a3.85 3.85 0 1 1-4.51-4.51 3.08 3.08 0 0 0 4.51 4.51Z" }, "cut"],
    ],

    "circle-music": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["circle", { cx: 10.57, cy: 14.31, r: 1.54 }, "cut"],
        ["path", { d: "M12.11 14.31V8.37l2.97.99" }, "cut"],
    ],

    "square-heart": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M12 15.52c-2.42-1.76-3.85-3.19-3.85-4.84A2.035 2.035 0 0 1 12 9.69a2.035 2.035 0 0 1 3.85.99c0 1.65-1.43 3.08-3.85 4.84Z" }, "cut"],
    ],

    "square-star": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M12 7.93l1.099 2.558 2.772.255-2.092 1.835.614 2.714L12 13.87 9.608 15.292l.613-2.714-2.092-1.835 2.772-.255Z" }, "cut"],
    ],

    "square-bolt": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M12.99 8.04l-3.74 4.62H12l-.99 3.3 3.74-4.62H12Z" }, "cut"],
    ],

    "square-lock": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M9.36 11.56h5.28a1.1 1.1 0 0 1 1.1 1.1v2.86a1.1 1.1 0 0 1-1.1 1.1H9.36a1.1 1.1 0 0 1-1.1-1.1v-2.86a1.1 1.1 0 0 1 1.1-1.1Z" }, "cut"],
        ["path", { d: "M9.91 11.56v-1.43a2.09 2.09 0 0 1 4.18 0v1.43" }, "cut"],
    ],

    "square-question": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M9.91 10.46a2.09 2.09 0 1 1 2.97 1.87c-.66.33-.88.66-.88 1.1" }, "cut"],
        ["path", { d: "M12 15.96h.011", strokeWidth: 2.2 }, "cut"],
    ],

    "square-alert": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M12 8.48v4.18" }, "cut"],
        ["path", { d: "M12 15.63h.011", strokeWidth: 2.2 }, "cut"],
    ],

    "square-play": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M9.91 8.7v6.6l5.5-3.3Z" }, "cut"],
    ],

    "square-user": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["circle", { cx: 12, cy: 9.91, r: 1.87 }, "cut"],
        ["path", { d: "M8.48 15.74a3.52 3.52 0 0 1 7.04 0" }, "cut"],
    ],

    "hexagon-plus": [
        ["path", { d: "M12 2.5L20.227 7.25L20.227 16.75L12 21.5L3.773 16.75L3.773 7.25Z" }, "fill"],
        ["path", { d: "M12 9v6" }, "cut"],
        ["path", { d: "M9 12h6" }, "cut"],
    ],

    "hexagon-minus": [
        ["path", { d: "M12 2.5L20.227 7.25L20.227 16.75L12 21.5L3.773 16.75L3.773 7.25Z" }, "fill"],
        ["path", { d: "M9 12h6" }, "cut"],
    ],

    "hexagon-check": [
        ["path", { d: "M12 2.5L20.227 7.25L20.227 16.75L12 21.5L3.773 16.75L3.773 7.25Z" }, "fill"],
        ["path", { d: "M9 12.3l2 2 4-4.6" }, "cut"],
    ],

    "hexagon-x": [
        ["path", { d: "M12 2.5L20.227 7.25L20.227 16.75L12 21.5L3.773 16.75L3.773 7.25Z" }, "fill"],
        ["path", { d: "M9.7 9.7l4.6 4.6" }, "cut"],
        ["path", { d: "M14.3 9.7l-4.6 4.6" }, "cut"],
    ],

    "hexagon-alert": [
        ["path", { d: "M12 2.5L20.227 7.25L20.227 16.75L12 21.5L3.773 16.75L3.773 7.25Z" }, "fill"],
        ["path", { d: "M12 8.8v3.8" }, "cut"],
        ["path", { d: "M12 15.3h.01", strokeWidth: 2.2 }, "cut"],
    ],

    "octagon-plus": [
        ["path", { d: "M15.635 3.223L20.777 8.365L20.777 15.635L15.635 20.777L8.365 20.777L3.223 15.635L3.223 8.365L8.365 3.223Z" }, "fill"],
        ["path", { d: "M12 9v6" }, "cut"],
        ["path", { d: "M9 12h6" }, "cut"],
    ],

    "octagon-minus": [
        ["path", { d: "M15.635 3.223L20.777 8.365L20.777 15.635L15.635 20.777L8.365 20.777L3.223 15.635L3.223 8.365L8.365 3.223Z" }, "fill"],
        ["path", { d: "M9 12h6" }, "cut"],
    ],

    "octagon-check": [
        ["path", { d: "M15.635 3.223L20.777 8.365L20.777 15.635L15.635 20.777L8.365 20.777L3.223 15.635L3.223 8.365L8.365 3.223Z" }, "fill"],
        ["path", { d: "M9 12.3l2 2 4-4.6" }, "cut"],
    ],

    "badge-plus": [
        ["path", { d: "M12 2.5l2.4 1.8 3-.2.9 2.8 2.5 1.7-.9 2.9.9 2.9-2.5 1.7-.9 2.8-3-.2L12 21.5l-2.4-1.8-3 .2-.9-2.8-2.5-1.7.9-2.9-.9-2.9 2.5-1.7.9-2.8 3 .2z" }, "fill"],
        ["path", { d: "M12 9.15v5.7" }, "cut"],
        ["path", { d: "M9.15 12h5.7" }, "cut"],
    ],

    "badge-minus": [
        ["path", { d: "M12 2.5l2.4 1.8 3-.2.9 2.8 2.5 1.7-.9 2.9.9 2.9-2.5 1.7-.9 2.8-3-.2L12 21.5l-2.4-1.8-3 .2-.9-2.8-2.5-1.7.9-2.9-.9-2.9 2.5-1.7.9-2.8 3 .2z" }, "fill"],
        ["path", { d: "M9.15 12h5.7" }, "cut"],
    ],

    "badge-x": [
        ["path", { d: "M12 2.5l2.4 1.8 3-.2.9 2.8 2.5 1.7-.9 2.9.9 2.9-2.5 1.7-.9 2.8-3-.2L12 21.5l-2.4-1.8-3 .2-.9-2.8-2.5-1.7.9-2.9-.9-2.9 2.5-1.7.9-2.8 3 .2z" }, "fill"],
        ["path", { d: "M9.815 9.815l4.37 4.37" }, "cut"],
        ["path", { d: "M14.185 9.815l-4.37 4.37" }, "cut"],
    ],

    "badge-question": [
        ["path", { d: "M12 2.5l2.4 1.8 3-.2.9 2.8 2.5 1.7-.9 2.9.9 2.9-2.5 1.7-.9 2.8-3-.2L12 21.5l-2.4-1.8-3 .2-.9-2.8-2.5-1.7.9-2.9-.9-2.9 2.5-1.7.9-2.8 3 .2z" }, "fill"],
        ["path", { d: "M10.195 10.67a1.805 1.805 0 1 1 2.565 1.615c-.57.285-.76.57-.76.95" }, "cut"],
        ["path", { d: "M12 15.42h.01", strokeWidth: 2.2 }, "cut"],
    ],

    "badge-alert": [
        ["path", { d: "M12 2.5l2.4 1.8 3-.2.9 2.8 2.5 1.7-.9 2.9.9 2.9-2.5 1.7-.9 2.8-3-.2L12 21.5l-2.4-1.8-3 .2-.9-2.8-2.5-1.7.9-2.9-.9-2.9 2.5-1.7.9-2.8 3 .2z" }, "fill"],
        ["path", { d: "M12 8.96v3.61" }, "cut"],
        ["path", { d: "M12 15.135h.01", strokeWidth: 2.2 }, "cut"],
    ],

    "badge-star": [
        ["path", { d: "M12 2.5l2.4 1.8 3-.2.9 2.8 2.5 1.7-.9 2.9.9 2.9-2.5 1.7-.9 2.8-3-.2L12 21.5l-2.4-1.8-3 .2-.9-2.8-2.5-1.7.9-2.9-.9-2.9 2.5-1.7.9-2.8 3 .2z" }, "fill"],
        ["path", { d: "M12 8.485l.949 2.209 2.394.22-1.807 1.585.53 2.344L12 13.615 9.934 14.843l.53-2.344-1.807-1.585 2.394-.22Z" }, "cut"],
    ],

    "app-window-plus": [
        ["rect", { x: 2.5, y: 4, width: 19, height: 16, rx: 2 }, "fill"],
        ["path", { d: "M2.5 9h19" }, "cut"],
        ["path", { d: "M6 6.5h.01" }, "cut"],
        ["path", { d: "M9 6.5h.01" }, "cut"],
        ["path", { d: "M12 11.6V17" }, "cut"],
        ["path", { d: "M9.3 14.3h5.4" }, "cut"],
    ],

    "app-window-check": [
        ["rect", { x: 2.5, y: 4, width: 19, height: 16, rx: 2 }, "fill"],
        ["path", { d: "M2.5 9h19" }, "cut"],
        ["path", { d: "M6 6.5h.01" }, "cut"],
        ["path", { d: "M9 6.5h.01" }, "cut"],
        ["path", { d: "M9.3 14.57l1.8 1.8 3.6-4.14" }, "cut"],
    ],

    "app-window-x": [
        ["rect", { x: 2.5, y: 4, width: 19, height: 16, rx: 2 }, "fill"],
        ["path", { d: "M2.5 9h19" }, "cut"],
        ["path", { d: "M6 6.5h.01" }, "cut"],
        ["path", { d: "M9 6.5h.01" }, "cut"],
        ["path", { d: "M9.93 12.23l4.14 4.14" }, "cut"],
        ["path", { d: "M14.07 12.23l-4.14 4.14" }, "cut"],
    ],

    "app-window-code": [
        ["rect", { x: 2.5, y: 4, width: 19, height: 16, rx: 2 }, "fill"],
        ["path", { d: "M2.5 9h19" }, "cut"],
        ["path", { d: "M6 6.5h.01" }, "cut"],
        ["path", { d: "M9 6.5h.01" }, "cut"],
        ["path", { d: "M10.56 12.14L8.4 14.3l2.16 2.16" }, "cut"],
        ["path", { d: "M13.44 12.14l2.16 2.16-2.16 2.16" }, "cut"],
    ],

    "app-window-cog": [
        ["rect", { x: 2.5, y: 4, width: 19, height: 16, rx: 2 }, "area"],
        ["path", { d: "M12 20L4.5 20C4.29 19.997 4.082 19.964 3.882 19.902C3.683 19.835 3.496 19.739 3.324 19.618C3.156 19.493 3.007 19.344 2.882 19.176C2.761 19.004 2.665 18.817 2.598 18.618C2.536 18.418 2.503 18.21 2.5 18L2.5 6C2.503 5.79 2.536 5.582 2.598 5.382C2.665 5.183 2.761 4.996 2.882 4.824C3.007 4.656 3.156 4.507 3.324 4.382C3.496 4.261 3.683 4.165 3.882 4.098C4.082 4.036 4.29 4.003 4.5 4L19.5 4C19.71 4.003 19.918 4.036 20.118 4.098C20.317 4.165 20.504 4.261 20.676 4.382C20.844 4.507 20.993 4.656 21.118 4.824C21.239 4.996 21.335 5.183 21.402 5.382C21.464 5.582 21.497 5.79 21.5 6L21.5 12" }],
        ["path", { d: "M2.5 9h19" }, "cut"],
        ["path", { d: "M6 6.5h.01" }, "cut"],
        ["path", { d: "M9 6.5h.01" }, "cut"],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["path", { d: "M16.776 14.652l.33-1.358h1.788l.33 1.358.631.364 1.341-.393.894 1.548-1.011.965v.728l1.011.965-.894 1.548-1.341-.393-.631.364-.33 1.358h-1.788l-.33-1.358-.631-.364-1.341.393-.894-1.548 1.011-.965v-.728l-1.011-.965.894-1.548 1.341.393Z" }, "fill"],
    ],

    "app-window-search": [
        ["rect", { x: 2.5, y: 4, width: 19, height: 16, rx: 2 }, "area"],
        ["path", { d: "M12 20L4.5 20C4.29 19.997 4.082 19.964 3.882 19.902C3.683 19.835 3.496 19.739 3.324 19.618C3.156 19.493 3.007 19.344 2.882 19.176C2.761 19.004 2.665 18.817 2.598 18.618C2.536 18.418 2.503 18.21 2.5 18L2.5 6C2.503 5.79 2.536 5.582 2.598 5.382C2.665 5.183 2.761 4.996 2.882 4.824C3.007 4.656 3.156 4.507 3.324 4.382C3.496 4.261 3.683 4.165 3.882 4.098C4.082 4.036 4.29 4.003 4.5 4L19.5 4C19.71 4.003 19.918 4.036 20.118 4.098C20.317 4.165 20.504 4.261 20.676 4.382C20.844 4.507 20.993 4.656 21.118 4.824C21.239 4.996 21.335 5.183 21.402 5.382C21.464 5.582 21.497 5.79 21.5 6L21.5 12" }],
        ["path", { d: "M2.5 9h19" }, "cut"],
        ["path", { d: "M6 6.5h.01" }, "cut"],
        ["path", { d: "M9 6.5h.01" }, "cut"],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["circle", { cx: 17.4, cy: 16.9, r: 2.8 }, "fill"],
        ["path", { d: "M19.6 19.1l2 2" }],
    ],

    "eye-plus": [
        ["path", { d: "M2 12C4.5 7.3 8 5 12 5s7.5 2.3 10 7c-2.5 4.7-6 7-10 7S4.5 16.7 2 12z" }, "area"],
        ["path", { d: "M11.602 18.992C10.624 18.945 9.657 18.763 8.732 18.444C7.727 18.074 6.789 17.545 5.937 16.896C4.814 16.008 3.865 14.931 3.052 13.752C2.673 13.186 2.324 12.6 2 12C2.8 10.518 3.77 9.123 4.971 7.943C5.772 7.183 6.667 6.525 7.649 6.02C8.527 5.59 9.463 5.287 10.428 5.123C11.47 4.967 12.53 4.967 13.572 5.123C14.537 5.287 15.472 5.59 16.351 6.02C17.334 6.525 18.228 7.182 19.029 7.943C20.232 9.126 21.198 10.515 22 12L21.874 12.233" }],
        ["path", { d: "M12 15C11.686 14.992 11.374 14.942 11.073 14.853C10.777 14.748 10.496 14.605 10.237 14.427C9.987 14.236 9.764 14.013 9.573 13.763C9.395 13.504 9.252 13.223 9.147 12.927C9.058 12.626 9.008 12.314 9 12C9.008 11.686 9.058 11.374 9.147 11.073C9.252 10.777 9.395 10.496 9.573 10.237C9.764 9.987 9.987 9.764 10.237 9.573C10.496 9.395 10.777 9.252 11.073 9.147C11.374 9.058 11.686 9.008 12 9C12.314 9.008 12.626 9.058 12.927 9.147C13.223 9.252 13.504 9.395 13.763 9.573C14.013 9.764 14.236 9.987 14.427 10.237C14.605 10.496 14.748 10.777 14.853 11.073C14.913 11.274 14.956 11.479 14.984 11.686" }, "cut"],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["path", { d: "M18 14.5v6" }],
        ["path", { d: "M15 17.5h6" }],
    ],

    "eye-check": [
        ["path", { d: "M2 12C4.5 7.3 8 5 12 5s7.5 2.3 10 7c-2.5 4.7-6 7-10 7S4.5 16.7 2 12z" }, "area"],
        ["path", { d: "M11.602 18.992C10.624 18.945 9.657 18.763 8.732 18.444C7.727 18.074 6.789 17.545 5.937 16.896C4.814 16.008 3.865 14.931 3.052 13.752C2.673 13.186 2.324 12.6 2 12C2.8 10.518 3.77 9.123 4.971 7.943C5.772 7.183 6.667 6.525 7.649 6.02C8.527 5.59 9.463 5.287 10.428 5.123C11.47 4.967 12.53 4.967 13.572 5.123C14.537 5.287 15.472 5.59 16.351 6.02C17.334 6.525 18.228 7.182 19.029 7.943C20.232 9.126 21.198 10.515 22 12L21.874 12.233" }],
        ["path", { d: "M12 15C11.686 14.992 11.374 14.942 11.073 14.853C10.777 14.748 10.496 14.605 10.237 14.427C9.987 14.236 9.764 14.013 9.573 13.763C9.395 13.504 9.252 13.223 9.147 12.927C9.058 12.626 9.008 12.314 9 12C9.008 11.686 9.058 11.374 9.147 11.073C9.252 10.777 9.395 10.496 9.573 10.237C9.764 9.987 9.987 9.764 10.237 9.573C10.496 9.395 10.777 9.252 11.073 9.147C11.374 9.058 11.686 9.008 12 9C12.314 9.008 12.626 9.058 12.927 9.147C13.223 9.252 13.504 9.395 13.763 9.573C14.013 9.764 14.236 9.987 14.427 10.237C14.605 10.496 14.748 10.777 14.853 11.073C14.913 11.274 14.956 11.479 14.984 11.686" }, "cut"],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["path", { d: "M15 17.8l2 2 4-4.6" }],
    ],

    "eye-search": [
        ["path", { d: "M2 12C4.5 7.3 8 5 12 5s7.5 2.3 10 7c-2.5 4.7-6 7-10 7S4.5 16.7 2 12z" }, "area"],
        ["path", { d: "M11.602 18.992C10.624 18.945 9.657 18.763 8.732 18.444C7.727 18.074 6.789 17.545 5.937 16.896C4.814 16.008 3.865 14.931 3.052 13.752C2.673 13.186 2.324 12.6 2 12C2.8 10.518 3.77 9.123 4.971 7.943C5.772 7.183 6.667 6.525 7.649 6.02C8.527 5.59 9.463 5.287 10.428 5.123C11.47 4.967 12.53 4.967 13.572 5.123C14.537 5.287 15.472 5.59 16.351 6.02C17.334 6.525 18.228 7.182 19.029 7.943C20.232 9.126 21.198 10.515 22 12L21.874 12.233" }],
        ["path", { d: "M12 15C11.686 14.992 11.374 14.942 11.073 14.853C10.777 14.748 10.496 14.605 10.237 14.427C9.987 14.236 9.764 14.013 9.573 13.763C9.395 13.504 9.252 13.223 9.147 12.927C9.058 12.626 9.008 12.314 9 12C9.008 11.686 9.058 11.374 9.147 11.073C9.252 10.777 9.395 10.496 9.573 10.237C9.764 9.987 9.987 9.764 10.237 9.573C10.496 9.395 10.777 9.252 11.073 9.147C11.374 9.058 11.686 9.008 12 9C12.314 9.008 12.626 9.058 12.927 9.147C13.223 9.252 13.504 9.395 13.763 9.573C14.013 9.764 14.236 9.987 14.427 10.237C14.605 10.496 14.748 10.777 14.853 11.073C14.913 11.274 14.956 11.479 14.984 11.686" }, "cut"],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["circle", { cx: 17.4, cy: 16.9, r: 2.8 }, "fill"],
        ["path", { d: "M19.6 19.1l2 2" }],
    ],

    "filter-plus": [
        ["path", { d: "M3.5 4h17l-6.5 8v6.5l-4 2V12z" }, "area"],
        ["path", { d: "M11.867 19.567L10 20.5L10 12L3.5 4L20.5 4L14 12L14 12.4" }],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["path", { d: "M18 14.5v6" }],
        ["path", { d: "M15 17.5h6" }],
    ],

    "filter-check": [
        ["path", { d: "M3.5 4h17l-6.5 8v6.5l-4 2V12z" }, "area"],
        ["path", { d: "M11.867 19.567L10 20.5L10 12L3.5 4L20.5 4L14 12L14 12.4" }],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["path", { d: "M15 17.8l2 2 4-4.6" }],
    ],

    "filter-cog": [
        ["path", { d: "M3.5 4h17l-6.5 8v6.5l-4 2V12z" }, "area"],
        ["path", { d: "M11.867 19.567L10 20.5L10 12L3.5 4L20.5 4L14 12L14 12.4" }],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["path", { d: "M16.776 14.652l.33-1.358h1.788l.33 1.358.631.364 1.341-.393.894 1.548-1.011.965v.728l1.011.965-.894 1.548-1.341-.393-.631.364-.33 1.358h-1.788l-.33-1.358-.631-.364-1.341.393-.894-1.548 1.011-.965v-.728l-1.011-.965.894-1.548 1.341.393Z" }, "fill"],
    ],

    "filter-off": [
        ["path", { d: "M3.5 4h17l-6.5 8v6.5l-4 2V12z" }, "area"],
        ["path", { d: "M8.7 4L20.5 4L15.25 10.462M13.822 18.589L10 20.5L10 14.7" }],
        ["path", { d: "M3 3l18 18", strokeWidth: 5 }, "gap"],
        ["path", { d: "M3 3l18 18" }],
    ],

    "puzzle-plus": [
        ["path", { d: "M4 8.5a1 1 0 0 1 1-1h3.5V6a2.5 2.5 0 0 1 5 0v1.5H17a1 1 0 0 1 1 1V12h1.5a2.5 2.5 0 0 1 0 5H18v3.5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" }, "area"],
        ["path", { d: "M12.9 21.5L5 21.5C4.895 21.499 4.791 21.482 4.691 21.451C4.592 21.417 4.498 21.37 4.412 21.309C4.328 21.246 4.254 21.172 4.191 21.088C4.13 21.002 4.083 20.908 4.049 20.809C4.018 20.709 4.001 20.605 4 20.5L4 8.5C4.001 8.395 4.018 8.291 4.049 8.191C4.083 8.092 4.13 7.998 4.191 7.912C4.254 7.828 4.328 7.754 4.412 7.691C4.498 7.63 4.592 7.583 4.691 7.549C4.791 7.518 4.895 7.501 5 7.5L8.5 7.5L8.5 6C8.507 5.738 8.548 5.479 8.622 5.227C8.71 4.981 8.829 4.746 8.977 4.531C9.137 4.323 9.323 4.137 9.531 3.977C9.746 3.829 9.981 3.71 10.227 3.622C10.479 3.548 10.738 3.507 11 3.5C11.262 3.507 11.521 3.548 11.773 3.622C12.019 3.71 12.254 3.829 12.469 3.977C12.677 4.137 12.863 4.323 13.023 4.531C13.171 4.746 13.29 4.981 13.378 5.227C13.462 5.511 13.5 5.805 13.5 6.1L13.5 7.5L17 7.5C17.105 7.501 17.209 7.518 17.309 7.549C17.408 7.583 17.502 7.63 17.588 7.691C17.672 7.754 17.746 7.828 17.809 7.912C17.87 7.998 17.917 8.092 17.951 8.191C17.982 8.291 17.999 8.395 18 8.5L18 11" }],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["path", { d: "M18 14.5v6" }],
        ["path", { d: "M15 17.5h6" }],
    ],

    "puzzle-off": [
        ["path", { d: "M4 8.5a1 1 0 0 1 1-1h3.5V6a2.5 2.5 0 0 1 5 0v1.5H17a1 1 0 0 1 1 1V12h1.5a2.5 2.5 0 0 1 0 5H18v3.5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" }, "area"],
        ["path", { d: "M9.142 4.327C9.322 4.137 9.527 3.972 9.75 3.835C9.98 3.71 10.226 3.616 10.48 3.555C10.738 3.507 11 3.493 11.261 3.514C11.521 3.548 11.775 3.616 12.017 3.716C12.253 3.829 12.474 3.972 12.673 4.142C12.863 4.322 13.028 4.527 13.165 4.75C13.29 4.98 13.384 5.226 13.445 5.48C13.483 5.685 13.5 5.892 13.5 6.1L13.5 7.5L17 7.5C17.105 7.501 17.209 7.518 17.309 7.549C17.408 7.583 17.502 7.63 17.588 7.691C17.672 7.754 17.746 7.828 17.809 7.912C17.87 7.998 17.917 8.092 17.951 8.191C17.982 8.291 17.999 8.395 18 8.5L18 12L19.5 12C19.762 12.007 20.021 12.048 20.273 12.122C20.519 12.21 20.754 12.329 20.969 12.477C21.177 12.637 21.363 12.823 21.523 13.031C21.671 13.246 21.79 13.481 21.878 13.727C21.952 13.979 21.993 14.238 22 14.5C21.993 14.762 21.952 15.021 21.878 15.273C21.79 15.519 21.671 15.754 21.523 15.969C21.416 16.108 21.299 16.238 21.173 16.358M16.8 21.5L5 21.5C4.895 21.499 4.791 21.482 4.691 21.451C4.592 21.417 4.498 21.37 4.412 21.309C4.328 21.246 4.254 21.172 4.191 21.088C4.13 21.002 4.083 20.908 4.049 20.809C4.018 20.709 4.001 20.605 4 20.5L4 8.7" }],
        ["path", { d: "M3 3l18 18", strokeWidth: 5 }, "gap"],
        ["path", { d: "M3 3l18 18" }],
    ],
});

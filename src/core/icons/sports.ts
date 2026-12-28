import { defineIcons } from "./types.ts";

export const sports = defineIcons({
    "american-football": [
        ["path", { d: "M19.071 4.929A10 6 -45 1 1 4.929 19.071A10 6 -45 1 1 19.071 4.929Z" }, "fill"],
        ["path", { d: "M9.5 14.5l5-5" }, "cut"],
        ["path", { d: "M9.8 12.2l2 2" }, "cut"],
        ["path", { d: "M12.2 9.8l2 2" }, "cut"],
    ],

    baseball: [
        ["path", { d: "M16.94 3.94A2.2 2.2 0 0 1 20.06 7.06L11.07 14.07 9.93 12.93z" }, "fill"],
        ["path", { d: "M10.5 13.5l-5 5" }],
        ["path", { d: "M4 17l3 3" }],
        ["circle", { cx: 17.5, cy: 17.5, r: 3 }, "fill"],
    ],

    volleyball: [
        ["circle", { cx: 12, cy: 12, r: 9.5 }, "fill"],
        ["path", { d: "M12 12C15.5 9.5 16 5.5 14.5 2.8" }, "cut"],
        ["path", { d: "M12 12C12.415 16.281 15.629 18.714 18.717 18.765" }, "cut"],
        ["path", { d: "M12 12C8.085 10.219 4.371 11.786 2.783 14.435" }, "cut"],
    ],

    golf: [
        ["path", { d: "M8 19.5V3" }],
        ["path", { d: "M8 3.5l8 3-8 3" }],
        ["path", { d: "M3.5 19.5c0 1.1 2 2 4.5 2s4.5-.9 4.5-2-2-2-4.5-2-4.5.9-4.5 2z" }, "fill"],
        ["circle", { cx: 17.5, cy: 17.5, r: 2.5 }, "fill"],
    ],

    bowling: [
        ["path", { d: "M17.5 2.5c-1.2 0-1.8 1-1.8 2.4 0 1 .5 2 .5 3 0 1.5-1.7 3-1.7 6 0 3 1 5 1.5 7.6h3c.5-2.6 1.5-4.6 1.5-7.6s-1.7-4.5-1.7-6c0-1 .5-2 .5-3 0-1.4-.6-2.4-1.8-2.4z" }, "area"],
        ["path", { d: "M15.391 19.05C15.613 19.84 15.834 20.637 16 21.5L19 21.5C19.5 18.9 20.5 16.9 20.5 13.9C20.5 10.9 18.8 9.4 18.8 7.9C18.8 6.9 19.3 5.9 19.3 4.9C19.3 3.5 18.7 2.5 17.5 2.5C16.3 2.5 15.7 3.5 15.7 4.9C15.7 5.9 16.2 6.9 16.2 7.9C16.2 8.869 15.491 9.838 14.989 11.211" }],
        ["circle", { cx: 8, cy: 15.5, r: 7.3, strokeWidth: 0 }, "gap"],
        ["circle", { cx: 8, cy: 15.5, r: 5.5 }, "fill"],
        ["path", { d: "M6.3 13.6h.01" }, "cut"],
        ["path", { d: "M9.5 13.3h.01" }, "cut"],
        ["path", { d: "M8.6 16.4h.01" }, "cut"],
    ],

    hockey: [
        ["path", { d: "M7.5 2.5l6.6 15.6a1.5 1.5 0 0 0 1.4.9H21" }],
        ["path", { d: "M2.5 17.5c0-1 2-1.8 4.25-1.8S11 16.5 11 17.5V19c0 1-2 1.8-4.25 1.8S2.5 20 2.5 19z" }, "fill"],
    ],

    "ping-pong": [
        ["path", { d: "M14 15.7V20a1.5 1.5 0 0 1-1.5 1.5h-1A1.5 1.5 0 0 1 10 20v-4.3A7 7 0 1 1 14 15.7z" }, "fill"],
        ["circle", { cx: 19.5, cy: 19.5, r: 0.9 }, "solid"],
    ],

    "boxing-glove": [
        ["path", { d: "M7 17.5c-1.6-1.2-2.5-3.2-2.5-6V9A6.5 6.5 0 0 1 11 2.5h3A5.5 5.5 0 0 1 19.5 8v4.5c0 2.2-.8 3.8-2.5 5z" }, "fill"],
        ["rect", { x: 7, y: 17.5, width: 10, height: 4, rx: 1 }, "fill"],
        ["path", { d: "M4.6 11h3.4a2.5 2.5 0 0 1 2.5 2.5v.5" }, "cut"],
    ],

    "running-shoe": [
        ["path", { d: "M2.5 19V6.5l4 .5c.8 1.8 2.3 2.8 4.5 2.8l7.3 3A4 4 0 0 1 21.5 16.5V18a1 1 0 0 1-1 1z" }, "fill"],
        ["path", { d: "M2.5 15.5h19" }, "cut"],
        ["path", { d: "M10.5 9.8l1-2" }],
        ["path", { d: "M13.5 11l1-2" }],
    ],

    swimming: [
        ["path", { d: "M17.5 8h.01", strokeWidth: 4.5 }],
        ["path", { d: "M3.5 12.5 9.5 8l4.5 4" }],
        ["path", { d: "M2 16.5q1.25 -1.4400000000000002 2.5 0t2.5 0q1.25 1.4400000000000002 2.5 0t2.5 0q1.25 -1.4400000000000002 2.5 0t2.5 0q1.25 1.4400000000000002 2.5 0t2.5 0" }],
        ["path", { d: "M2 20.5q1.25 -1.4400000000000002 2.5 0t2.5 0q1.25 1.4400000000000002 2.5 0t2.5 0q1.25 -1.4400000000000002 2.5 0t2.5 0q1.25 1.4400000000000002 2.5 0t2.5 0" }],
    ],

    surfboard: [
        ["path", { d: "M20 4C13 4.5 6.5 9 4.2 16.5a2.6 2.6 0 0 0 3.3 3.3C15 17.5 19.5 11 20 4z" }, "fill"],
        ["path", { d: "M7.5 16.5l8.5-8.5" }, "cut"],
    ],

    skateboard: [
        ["path", { d: "M2.5 10.5c1 1 2 1.5 3.5 1.5h12c1.5 0 2.5-.5 3.5-1.5" }],
        ["path", { d: "M7 12v1.5" }],
        ["path", { d: "M17 12v1.5" }],
        ["circle", { cx: 7, cy: 16.5, r: 2 }, "fill"],
        ["circle", { cx: 17, cy: 16.5, r: 2 }, "fill"],
    ],

    podium: [
        ["path", { d: "M2.5 21v-7h6v7" }],
        ["path", { d: "M8.5 21V8.5h7V21" }],
        ["path", { d: "M15.5 21v-5h6v5" }],
        ["path", { d: "M2 21h20" }],
        ["path", { d: "M11.2 12.5l1-1v5" }],
    ],

    "medal-star": [
        ["circle", { cx: 12, cy: 15, r: 5.5 }, "fill"],
        ["path", { d: "M8.5 10.7 5 2.5h4l3 6" }],
        ["path", { d: "M15.5 10.7 19 2.5h-4l-1.5 3" }],
        ["path", { d: "M12 12.3L12.794 14.208L14.853 14.373L13.284 15.717L13.763 17.727L12 16.65L10.237 17.727L10.716 15.717L9.147 14.373L11.206 14.208Z", strokeWidth: 0 }, "inlay"],
    ],

    whistle: [
        ["path", { d: "M8.5 7H21.5v4.5H14V12.5A5.5 5.5 0 1 1 8.5 7z" }, "fill"],
        ["path", { d: "M8.5 12.5h.01", strokeWidth: 3 }, "cut"],
        ["path", { d: "M4 8.5 2.5 6" }],
    ],

    kettlebell: [
        ["path", { d: "M8.5 10.5 8 8a3.5 3.5 0 0 1 3.4-4.5h1.2A3.5 3.5 0 0 1 16 8l-.5 2.5" }],
        ["path", { d: "M7 10.5h10a6.5 6.5 0 0 1 1.7 8.7L17.5 21h-11l-1.2-1.8A6.5 6.5 0 0 1 7 10.5z" }, "fill"],
    ],

    barbell: [
        ["path", { d: "M2 12h3" }],
        ["path", { d: "M8 12h8" }],
        ["path", { d: "M19 12h3" }],
        ["rect", { x: 5, y: 5, width: 3, height: 14, rx: 1.5 }, "fill"],
        ["rect", { x: 16, y: 5, width: 3, height: 14, rx: 1.5 }, "fill"],
    ],

    "target-arrow": [
        ["circle", { cx: 10, cy: 14, r: 8 }, "area"],
        ["path", { d: "M17.323 10.779C17.765 11.784 18 12.88 18 14C18 16.122 17.157 18.157 15.657 19.657C14.157 21.157 12.122 22 10 22C7.878 22 5.843 21.157 4.343 19.657C2.843 18.157 2 16.122 2 14C2 11.878 2.843 9.843 4.343 8.343C5.843 6.843 7.878 6 10 6C11.12 6 12.216 6.235 13.221 6.677" }],
        ["path", { d: "M13.999 14.103C13.972 15.126 13.554 16.102 12.828 16.828C12.078 17.579 11.061 18 10 18C8.939 18 7.922 17.579 7.172 16.828C6.421 16.078 6 15.061 6 14C6 12.939 6.421 11.922 7.172 11.172C7.898 10.446 8.874 10.028 9.897 10.001" }, "cut"],
        ["path", { d: "M10 14 20 4", strokeWidth: 4 }, "gap"],
        ["path", { d: "M10 14 20 4" }],
        ["path", { d: "M17 3v4h4" }],
    ],

    shuttlecock: [
        ["path", { d: "M8.5 14h7a3.5 3.5 0 1 1-7 0z" }, "fill"],
        ["path", { d: "M8.5 14 5 3.5" }],
        ["path", { d: "M15.5 14 19 3.5" }],
        ["path", { d: "M10.8 14 9.7 3" }],
        ["path", { d: "M13.2 14l1.1-11" }],
        ["path", { d: "M6.7 8.5h10.6" }],
    ],

    "goal-net": [
        ["path", { d: "M2.5 20V5h19v15" }],
        ["path", { d: "M7.25 5v15" }],
        ["path", { d: "M12 5v15" }],
        ["path", { d: "M16.75 5v15" }],
        ["path", { d: "M2.5 10h19" }],
        ["path", { d: "M2.5 15h19" }],
    ],

    "sports-jersey": [
        ["path", { d: "M8 3 3 5.5l1.5 5 2.5-1V21h10V9.5l2.5 1 1.5-5L16 3c-.5 1.5-2 2.5-4 2.5S8.5 4.5 8 3z" }, "fill"],
        ["path", { d: "M10 10.5h4l-2.5 6.5" }, "cut"],
    ],

    "ice-skate": [
        ["path", { d: "M6 3h5v6l5.5 2.3a2.5 2.5 0 0 1 1.5 2.3V16H6z" }, "fill"],
        ["path", { d: "M8.5 16v4" }],
        ["path", { d: "M15.5 16v4" }],
        ["path", { d: "M4 20h14.5a2 2 0 0 0 2-2" }],
    ],

    "trophy-star": [
        ["path", { d: "M7 3h10v6a5 5 0 0 1-10 0z" }, "fill"],
        ["path", { d: "M7 5H4.5a.5.5 0 0 0-.5.5V7a4 4 0 0 0 3.3 3.9" }],
        ["path", { d: "M17 5h2.5a.5.5 0 0 1 .5.5V7a4 4 0 0 1-3.3 3.9" }],
        ["path", { d: "M12 14v3.5" }],
        ["path", { d: "M8 21h8" }],
        ["path", { d: "M9.5 21v-1a2.5 2.5 0 0 1 5 0v1" }],
        ["path", { d: "M12 5.5L12.705 7.229L14.568 7.366L13.141 8.571L13.587 10.384L12 9.4L10.413 10.384L10.859 8.571L9.432 7.366L11.295 7.229Z", strokeWidth: 0 }, "inlay"],
    ],

    dumbbell: [
        ["path", { d: "M6.5 6.5v11" }],
        ["path", { d: "M17.5 6.5v11" }],
        ["path", { d: "M3 9.5v5" }],
        ["path", { d: "M21 9.5v5" }],
        ["path", { d: "M6.5 12h11" }],
    ],

    "soccer-ball": [
        ["circle", { cx: 12, cy: 12, r: 9.5 }, "fill"],
        ["path", { d: "M12 8.5L15.329 10.918L14.057 14.832L9.943 14.832L8.671 10.918Z" }, "cut"],
        ["path", { d: "M12 8.5L12 2.5" }, "cut"],
        ["path", { d: "M15.329 10.918L21.035 9.064" }, "cut"],
        ["path", { d: "M14.057 14.832L17.584 19.686" }, "cut"],
        ["path", { d: "M9.943 14.832L6.416 19.686" }, "cut"],
        ["path", { d: "M8.671 10.918L2.965 9.064" }, "cut"],
    ],

    basketball: [
        ["circle", { cx: 12, cy: 12, r: 9.5 }, "fill"],
        ["path", { d: "M2.5 12h19" }, "cut"],
        ["path", { d: "M12 2.5v19" }, "cut"],
        ["path", { d: "M5.3 5a10 10 0 0 1 0 14" }, "cut"],
        ["path", { d: "M18.7 5a10 10 0 0 0 0 14" }, "cut"],
    ],

    tennis: [
        ["circle", { cx: 12, cy: 12, r: 9.5 }, "fill"],
        ["path", { d: "M5.5 5a10 10 0 0 1 0 14" }, "cut"],
        ["path", { d: "M18.5 5a10 10 0 0 0 0 14" }, "cut"],
    ],

    dice: [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 3 }, "fill"],
        ["path", { d: "M8 8h.01", strokeWidth: 3 }, "cut"],
        ["path", { d: "M16 8h.01", strokeWidth: 3 }, "cut"],
        ["path", { d: "M12 12h.01", strokeWidth: 3 }, "cut"],
        ["path", { d: "M8 16h.01", strokeWidth: 3 }, "cut"],
        ["path", { d: "M16 16h.01", strokeWidth: 3 }, "cut"],
    ],

    "flag-checkered": [
        ["path", { d: "M5 21V4" }],
        ["path", { d: "M5 4h14v10H5" }],
        ["rect", { x: 5, y: 4, width: 3.5, height: 3.33, strokeWidth: 0 }, "solid"],
        ["rect", { x: 12, y: 4, width: 3.5, height: 3.33, strokeWidth: 0 }, "solid"],
        ["rect", { x: 8.5, y: 7.33, width: 3.5, height: 3.33, strokeWidth: 0 }, "solid"],
        ["rect", { x: 15.5, y: 7.33, width: 3.5, height: 3.33, strokeWidth: 0 }, "solid"],
        ["rect", { x: 5, y: 10.67, width: 3.5, height: 3.33, strokeWidth: 0 }, "solid"],
        ["rect", { x: 12, y: 10.67, width: 3.5, height: 3.33, strokeWidth: 0 }, "solid"],
    ],

    cricket: [
        ["path", { d: "M14 8.5l4-4 2 2-4 4z" }, "fill"],
        ["path", { d: "M12.5 7 17 11.5 8 20.5a2 2 0 0 1-3 0L3.5 19a2 2 0 0 1 0-3z" }, "fill"],
        ["circle", { cx: 19, cy: 18.5, r: 2.5 }, "fill"],
    ],

    "tennis-racket": [
        ["circle", { cx: 15, cy: 9, r: 6.5 }, "fill"],
        ["path", { d: "M11 6l7 7" }, "cut"],
        ["path", { d: "M13.5 4l6 6" }, "cut"],
        ["path", { d: "M19 6l-7 7" }, "cut"],
        ["path", { d: "M15.5 3.5l-6 6" }, "cut"],
        ["path", { d: "M10.3 13.7 3 21" }],
    ],

    ski: [
        ["path", { d: "M3 19.5l17 -7c1.5-.6 2-2 1.5-3.5" }],
        ["path", { d: "M5 21.5l1-1" }],
        ["circle", { cx: 9, cy: 5, r: 2 }],
        ["path", { d: "M9 9l3.5 2.5L10 16" }],
        ["path", { d: "M12.5 11.5 17 9" }],
        ["path", { d: "M6 11l3-2" }],
    ],

    snowboard: [
        ["path", { d: "M4 20c-2-2-1.5-4 0-5.5L14.5 4C16 2.5 18 2 20 4s1.5 4 0 5.5L9.5 20C8 21.5 6 22 4 20z" }, "fill"],
        ["path", { d: "M8 11.5l4.5 4.5" }, "cut"],
        ["path", { d: "M11.5 8 16 12.5" }, "cut"],
    ],

    sled: [
        ["path", { d: "M3 9h15v3H3z" }, "fill"],
        ["path", { d: "M6 12v5" }],
        ["path", { d: "M14 12v5" }],
        ["path", { d: "M2.5 17H18a3.5 3.5 0 0 0 3.5-3.5V12" }],
    ],

    "bow-arrow": [
        ["path", { d: "M8 3c9 .5 12.5 4 13 13" }],
        ["path", { d: "M8 3l13 13" }],
        ["path", { d: "M3 21 16.5 7.5" }],
        ["path", { d: "M3 21v-4" }],
        ["path", { d: "M3 21h4" }],
        ["path", { d: "M13 7h4v4" }],
    ],

    darts: [
        ["circle", { cx: 10.5, cy: 13.5, r: 8 }, "fill"],
        ["circle", { cx: 10.5, cy: 13.5, r: 3.5 }, "cut"],
        ["path", { d: "M10.5 13.5 20 4", strokeWidth: 5 }, "gap"],
        ["path", { d: "M10.5 13.5 20 4", strokeWidth: 0 }, "gap"],
        ["path", { d: "M10.5 13.5 18.5 5.5" }],
        ["path", { d: "M18.5 5.5V2.5" }],
        ["path", { d: "M18.5 5.5h3" }],
    ],

    "eight-ball": [
        ["circle", { cx: 12, cy: 12, r: 9.5 }, "fill"],
        ["circle", { cx: 12, cy: 10, r: 4 }, "cut"],
        ["circle", { cx: 12, cy: 9, r: 1 }, "cut"],
        ["circle", { cx: 12, cy: 11.2, r: 1 }, "cut"],
    ],

    "martial-arts-belt": [
        ["rect", { x: 2.5, y: 6, width: 19, height: 5, rx: 1 }, "fill"],
        ["rect", { x: 9, y: 5, width: 6, height: 7, rx: 1.5 }, "fill"],
        ["path", { d: "M10.5 12 7 20.5l3 .5 2.5-9" }],
        ["path", { d: "M13.5 12 17 20.5l-3 .5-1.5-9" }],
    ],

    carabiner: [
        ["path", { d: "M8 19.5a5 5 0 0 1-3-4.5V8a5.5 5.5 0 0 1 11-1l3 9a4.5 4.5 0 0 1-4.5 5.5H12" }],
        ["path", { d: "M15.5 11l-2 6" }],
    ],

    "jump-rope": [
        ["rect", { x: 3, y: 2.5, width: 3.5, height: 8, rx: 1.5 }, "fill"],
        ["rect", { x: 17.5, y: 2.5, width: 3.5, height: 8, rx: 1.5 }, "fill"],
        ["path", { d: "M4.75 10.5V15a6 6 0 0 0 6 6h2.5a6 6 0 0 0 6-6v-4.5" }],
    ],

    treadmill: [
        ["path", { d: "M2.5 17.5h17v3.5h-17z" }, "fill"],
        ["path", { d: "M18 17.5 15.5 4H12" }],
        ["circle", { cx: 8, cy: 5, r: 2 }],
        ["path", { d: "M8 9l-1 4.5 2.5 3" }],
        ["path", { d: "M7 13.5 4.5 16" }],
        ["path", { d: "M8 9l4 2" }],
    ],

    "punching-bag": [
        ["path", { d: "M12 2.5V5" }],
        ["rect", { x: 7, y: 5, width: 10, height: 14.5, rx: 3 }, "fill"],
        ["path", { d: "M7 9.5h10" }, "cut"],
        ["path", { d: "M7 15h10" }, "cut"],
        ["path", { d: "M12 19.5v2" }],
    ],

    "basketball-hoop": [
        ["rect", { x: 3, y: 3, width: 18, height: 11, rx: 1 }, "fill"],
        ["rect", { x: 9, y: 7, width: 6, height: 4, rx: 0.5 }, "cut"],
        ["path", { d: "M7 14h10" }],
        ["path", { d: "M8 14l1.5 7.5h5L16 14" }],
        ["path", { d: "M8.7 17.7h6.6" }],
    ],

    "swimming-goggles": [
        ["path", { d: "M3.5 9H9a1.5 1.5 0 0 1 1.5 1.5V13A3 3 0 0 1 7.5 16h-1A3.5 3.5 0 0 1 3 12.5z" }, "fill"],
        ["path", { d: "M20.5 9H15a1.5 1.5 0 0 0-1.5 1.5V13a3 3 0 0 0 3 3h1a3.5 3.5 0 0 0 3.5-3.5z" }, "fill"],
        ["path", { d: "M10.5 11.5h3" }],
        ["path", { d: "M3.3 10 1.5 8.5" }],
        ["path", { d: "M20.7 10l1.8-1.5" }],
    ],

    snorkel: [
        ["path", { d: "M3.5 7h12v4.5a4 4 0 0 1-3.5 4H11l-1.5-2-1.5 2H7a4 4 0 0 1-3.5-4z" }, "fill"],
        ["path", { d: "M20.5 2.5V15a5 5 0 0 1-5 5H11" }],
        ["path", { d: "M6.5 10l1.5-1" }, "cut"],
    ],

    "swim-fins": [
        ["path", { d: "M5 3h4l2 12v5.5a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V15z" }, "fill"],
        ["path", { d: "M15 3h4l3 12v5.5a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1V15z" }, "fill"],
        ["path", { d: "M4.5 16v5.5" }, "cut"],
        ["path", { d: "M8 16v5.5" }, "cut"],
        ["path", { d: "M16.5 16v5.5" }, "cut"],
        ["path", { d: "M20 16v5.5" }, "cut"],
    ],

    "fishing-rod": [
        ["path", { d: "M3 21.5 18 3c2 0 3 1.5 3 3v8" }],
        ["path", { d: "M21 14a2 2 0 1 1-4 0" }],
        ["circle", { cx: 7.5, cy: 18.5, r: 2 }, "fill"],
        ["path", { d: "M4.5 17.5l2-2.5" }],
    ],

    oars: [
        ["path", { d: "M8 10l10 11.5" }],
        ["path", { d: "M16 10 6 21.5" }],
        ["path", { d: "M8.5 9 5 9.5 2.5 4 5.5 2l4 5z" }, "fill"],
        ["path", { d: "M15.5 9l3.5.5L21.5 4l-3-2-4 5z" }, "fill"],
    ],

    parachute: [
        ["path", { d: "M2.5 11a9.5 8.5 0 0 1 19 0c-1.5-1.3-3.2-1.3-4.7 0-1.6-1.3-3.2-1.3-4.8 0-1.6-1.3-3.2-1.3-4.8 0C5.7 9.7 4 9.7 2.5 11z" }, "fill"],
        ["path", { d: "M2.5 11 11 19" }],
        ["path", { d: "M21.5 11 13 19" }],
        ["path", { d: "M7.2 11l4 8" }],
        ["path", { d: "M16.8 11l-4 8" }],
        ["rect", { x: 10, y: 18.5, width: 4, height: 3, rx: 0.8 }, "fill"],
    ],

    "roller-skate": [
        ["path", { d: "M7 2.5h6v7c1 1.5 6 1.5 6.5 5v2H7z" }, "fill"],
        ["circle", { cx: 8.5, cy: 19.5, r: 2 }],
        ["circle", { cx: 17.5, cy: 19.5, r: 2 }],
        ["path", { d: "M10 6h3" }, "cut"],
        ["path", { d: "M10 9h3" }, "cut"],
    ],

    "whistle-ball": [
        ["path", { d: "M3 8h12l6-1v4h-4a6 6 0 1 1-10.5-1L3 11z" }, "fill"],
        ["circle", { cx: 11.5, cy: 14, r: 2 }, "cut"],
        ["path", { d: "M8 5V3" }],
        ["path", { d: "M12 5l1-2" }],
        ["path", { d: "M4 5 3 3" }],
    ],

    "referee-card": [
        ["rect", { x: 7, y: 2.5, width: 12, height: 16, rx: 1.5 }, "fill"],
        ["path", { d: "M4 7v13a1.5 1.5 0 0 0 1.5 1.5H15" }],
    ],

    scoreboard: [
        ["rect", { x: 2.5, y: 5, width: 19, height: 12, rx: 1.5 }, "fill"],
        ["path", { d: "M12 5v12" }, "cut"],
        ["path", { d: "M6.5 9h2v4.5" }, "cut"],
        ["rect", { x: 15, y: 9, width: 3, height: 4.5, rx: 0.5 }, "cut"],
        ["path", { d: "M7 17v4" }],
        ["path", { d: "M17 17v4" }],
    ],

    "curling-stone": [
        ["path", { d: "M5 12h14a2.5 2.5 0 0 1 2.5 2.5V17A3 3 0 0 1 18.5 20h-13a3 3 0 0 1-3-3v-2.5A2.5 2.5 0 0 1 5 12z" }, "fill"],
        ["path", { d: "M2.5 16h19" }, "cut"],
        ["path", { d: "M8 12V9a2.5 2.5 0 0 1 2.5-2.5H16" }],
    ],

    "yoga-mat": [
        ["circle", { cx: 6.5, cy: 15.5, r: 5 }, "fill"],
        ["circle", { cx: 6.5, cy: 15.5, r: 1.5 }, "cut"],
        ["path", { d: "M6.5 10.5 14 4h7.5v9L9 20" }],
    ],

    "hockey-mask": [
        ["path", { d: "M12 2.5c5 0 7.5 3 7.5 8 0 6-3 11-7.5 11S4.5 16.5 4.5 10.5c0-5 2.5-8 7.5-8z" }, "fill"],
        ["path", { d: "M10.5 10A1.5 1 0 1 1 7.5 10A1.5 1 0 1 1 10.5 10Z" }, "cut"],
        ["path", { d: "M16.5 10A1.5 1 0 1 1 13.5 10A1.5 1 0 1 1 16.5 10Z" }, "cut"],
        ["path", { d: "M9.5 15h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M14.5 15h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M12 13.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M12 17.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M12 6h.01", strokeWidth: 2.4 }, "cut"],
    ],

    "archery-target": [
        ["circle", { cx: 12, cy: 9.5, r: 7 }, "fill"],
        ["circle", { cx: 12, cy: 9.5, r: 3 }, "cut"],
        ["path", { d: "M8 16l-2.5 5.5" }],
        ["path", { d: "M16 16l2.5 5.5" }],
        ["path", { d: "M12 16.5V20" }],
    ],

    "rugby-posts": [
        ["path", { d: "M5 2.5v19" }],
        ["path", { d: "M19 2.5v19" }],
        ["path", { d: "M5 13h14" }],
    ],

    "finish-line": [
        ["path", { d: "M4 21.5V3" }],
        ["path", { d: "M20 21.5V3" }],
        ["rect", { x: 4, y: 4, width: 16, height: 7 }, "fill"],
        ["path", { d: "M8 4v3.5h4V4" }, "cut"],
        ["path", { d: "M12 7.5h4V11" }, "cut"],
        ["path", { d: "M16 4v3.5h4" }, "cut"],
        ["path", { d: "M4 7.5h4V11" }, "cut"],
    ],
});

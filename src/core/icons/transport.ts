import { defineIcons } from "./types.ts";

export const transport = defineIcons({
    subway: [
        ["path", { d: "M5 17V8a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" }, "fill"],
        ["rect", { x: 8, y: 6.5, width: 8, height: 4.5, rx: 1 }, "cut"],
        ["path", { d: "M9 14.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M15 14.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M8 18l-2.5 3.5" }],
        ["path", { d: "M16 18l2.5 3.5" }],
        ["path", { d: "M7 20.5h10" }],
    ],

    tram: [
        ["path", { d: "M8.5 2.5h7" }],
        ["path", { d: "M10 2.5l2 4 2-4" }],
        ["rect", { x: 5, y: 6.5, width: 14, height: 12.5, rx: 3 }, "fill"],
        ["path", { d: "M5 12h14" }, "cut"],
        ["path", { d: "M12 6.5V12" }, "cut"],
        ["path", { d: "M8.5 15.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M15.5 15.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M8 19l-1.5 2.5" }],
        ["path", { d: "M16 19l1.5 2.5" }],
    ],

    locomotive: [
        ["path", { d: "M5 17H3v-6a2 2 0 0 1 2-2h8" }],
        ["path", { d: "M12 4h9" }],
        ["path", { d: "M13 4v13" }],
        ["path", { d: "M20.5 4v13H18" }],
        ["path", { d: "M13 10h7.5" }],
        ["path", { d: "M9 17h5" }],
        ["path", { d: "M6.5 9V5.5" }],
        ["path", { d: "M5 5.5h3" }],
        ["circle", { cx: 7, cy: 17, r: 2 }, "fill"],
        ["circle", { cx: 16, cy: 17, r: 2 }, "fill"],
    ],

    "bullet-train": [
        ["path", { d: "M2.5 6.5h10.5a9 9 0 0 1 8.4 5.8l.4 1.2a1.5 1.5 0 0 1-1.4 2H2.5z" }, "fill"],
        ["path", { d: "M5.5 10.5h2" }, "cut"],
        ["path", { d: "M10.5 10.5h2" }, "cut"],
        ["path", { d: "M15.5 10.5h2.5" }, "cut"],
        ["path", { d: "M2.5 19.5h19" }],
    ],

    railway: [
        ["path", { d: "M10 2.5 4 21.5" }],
        ["path", { d: "M14 2.5l6 19" }],
        ["path", { d: "M8 6h8" }],
        ["path", { d: "M6 11.5h12" }],
        ["path", { d: "M3.5 17.5h17" }],
    ],

    "car-front": [
        ["path", { d: "M3.5 12.5a2 2 0 0 1 .6-1.4l1.4-1.6 1.7-3.9a2 2 0 0 1 1.8-1.1h6a2 2 0 0 1 1.8 1.1l1.7 3.9 1.4 1.6a2 2 0 0 1 .6 1.4v4.5a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z" }, "fill"],
        ["path", { d: "M5.5 9.5h13" }, "cut"],
        ["path", { d: "M7.5 13.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M16.5 13.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M10.5 14h3" }, "cut"],
        ["path", { d: "M6 18v2" }],
        ["path", { d: "M18 18v2" }],
    ],

    taxi: [
        ["rect", { x: 10.5, y: 3.5, width: 3, height: 1.5 }, "solid"],
        ["path", { d: "M3.5 14a2 2 0 0 1 .6-1.4l1.4-1.6 1.7-3.9a2 2 0 0 1 1.8-1.1h6a2 2 0 0 1 1.8 1.1l1.7 3.9 1.4 1.6a2 2 0 0 1 .6 1.4v4.5a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z" }, "fill"],
        ["path", { d: "M5.5 11h13" }, "cut"],
        ["path", { d: "M7.5 15h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M16.5 15h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M6 19.5v2" }],
        ["path", { d: "M18 19.5v2" }],
    ],

    "police-car": [
        ["path", { d: "M10 6a2 2 0 0 1 4 0" }],
        ["path", { d: "M8 3.5 7 2.5" }],
        ["path", { d: "M16 3.5l1-1" }],
        ["path", { d: "M3.5 14a2 2 0 0 1 .6-1.4l1.4-1.6 1.7-3.9a2 2 0 0 1 1.8-1.1h6a2 2 0 0 1 1.8 1.1l1.7 3.9 1.4 1.6a2 2 0 0 1 .6 1.4v4.5a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z" }, "fill"],
        ["path", { d: "M5.5 11h13" }, "cut"],
        ["path", { d: "M7.5 15h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M16.5 15h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M6 19.5v2" }],
        ["path", { d: "M18 19.5v2" }],
    ],

    "electric-car": [
        ["path", { d: "M3.5 12.5a2 2 0 0 1 .6-1.4l1.4-1.6 1.7-3.9a2 2 0 0 1 1.8-1.1h6a2 2 0 0 1 1.8 1.1l1.7 3.9 1.4 1.6a2 2 0 0 1 .6 1.4v4.5a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z" }, "fill"],
        ["path", { d: "M5.5 9.5h13" }, "cut"],
        ["path", { d: "M7 13.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M17 13.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M12.75 11.5 11 14.25h2.5L11.75 17" }, "cut"],
        ["path", { d: "M6 18v2" }],
        ["path", { d: "M18 18v2" }],
    ],

    "car-wash": [
        ["path", { d: "M8 2.5V5" }],
        ["path", { d: "M12 2V4.5" }],
        ["path", { d: "M16 2.5V5" }],
        ["path", { d: "M3.5 15.5a2 2 0 0 1 .6-1.4l1.4-1.6 1.7-3.9a2 2 0 0 1 1.8-1.1h6a2 2 0 0 1 1.8 1.1l1.7 3.9 1.4 1.6a2 2 0 0 1 .6 1.4v3a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z" }, "fill"],
        ["path", { d: "M5.5 12.5h13" }, "cut"],
        ["path", { d: "M7.5 16.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M16.5 16.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M6 19.5v2" }],
        ["path", { d: "M18 19.5v2" }],
    ],

    van: [
        ["path", { d: "M5 16.5H3.5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1H15l4 4.5 1.5.6a1.5 1.5 0 0 1 1 1.4v3.5a1 1 0 0 1-1 1H19" }],
        ["path", { d: "M9 16.5h6" }],
        ["path", { d: "M15 5.5V10h4" }],
        ["circle", { cx: 7, cy: 16.5, r: 2 }, "fill"],
        ["circle", { cx: 17, cy: 16.5, r: 2 }, "fill"],
    ],

    ambulance: [
        ["path", { d: "M5 16.5H3.5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1H15l4 4.5 1.5.6a1.5 1.5 0 0 1 1 1.4v3.5a1 1 0 0 1-1 1H19" }],
        ["path", { d: "M9 16.5h6" }],
        ["path", { d: "M15 5.5V10h4" }],
        ["path", { d: "M8.5 8v5" }],
        ["path", { d: "M6 10.5h5" }],
        ["circle", { cx: 7, cy: 16.5, r: 2 }, "fill"],
        ["circle", { cx: 17, cy: 16.5, r: 2 }, "fill"],
    ],

    "pickup-truck": [
        ["path", { d: "M5 16.5H3.5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1H10V6.5a1 1 0 0 1 1-1h4.5a1 1 0 0 1 .8.4l3.2 4.6h1a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H19" }],
        ["path", { d: "M9 16.5h6" }],
        ["path", { d: "M10 10.5h9.5" }],
        ["circle", { cx: 7, cy: 16.5, r: 2 }, "fill"],
        ["circle", { cx: 17, cy: 16.5, r: 2 }, "fill"],
    ],

    "fire-truck": [
        ["path", { d: "M4.5 17H3a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1h12V7.5h3.4a1 1 0 0 1 .9.6l1.6 3.5a1 1 0 0 1 .1.4V16a1 1 0 0 1-1 1H19" }],
        ["path", { d: "M8.5 17h6.5" }],
        ["path", { d: "M15 11.5h5.8" }],
        ["path", { d: "M2.5 7h10" }],
        ["path", { d: "M2.5 4h10" }],
        ["path", { d: "M5.5 4v3" }],
        ["path", { d: "M9.5 4v3" }],
        ["circle", { cx: 6.5, cy: 17, r: 2 }, "fill"],
        ["circle", { cx: 17, cy: 17, r: 2 }, "fill"],
    ],

    tractor: [
        ["path", { d: "M4.5 10.5V4h6l1.5 6.5" }],
        ["path", { d: "M3 10.5h17.5V15" }],
        ["path", { d: "M16 10.5V7" }],
        ["circle", { cx: 7.5, cy: 16.5, r: 3.5 }, "fill"],
        ["circle", { cx: 18, cy: 18.5, r: 2 }, "fill"],
        ["path", { d: "M7.5 16.5h.01" }, "cut"],
    ],

    motorcycle: [
        ["circle", { cx: 5.5, cy: 17, r: 3 }, "fill"],
        ["circle", { cx: 18.5, cy: 17, r: 3 }, "fill"],
        ["path", { d: "M18.5 17 15.5 7.5h-2.5" }],
        ["path", { d: "M3.5 11.5h5.5l1.5 1.5h5.8l-2.8 4h-4z" }, "fill"],
    ],

    scooter: [
        ["circle", { cx: 5, cy: 19, r: 2 }, "fill"],
        ["circle", { cx: 19, cy: 19, r: 2 }, "fill"],
        ["path", { d: "M19 19 16.5 3.5" }],
        ["path", { d: "M14 3.5h4.5" }],
        ["path", { d: "M5 17h12.7" }],
    ],

    moped: [
        ["circle", { cx: 6, cy: 17.5, r: 2.5 }, "fill"],
        ["circle", { cx: 18.5, cy: 17.5, r: 2.5 }, "fill"],
        ["path", { d: "M18.5 17.5 16 5h-2.5" }],
        ["path", { d: "M3 13.5h7a3 3 0 0 1 3 3v1h4.5" }],
        ["path", { d: "M4 13.5V12a1 1 0 0 1 1-1h4" }],
    ],

    helicopter: [
        ["path", { d: "M3.5 4h15" }],
        ["path", { d: "M11 4v3" }],
        ["path", { d: "M5 12a5 5 0 0 1 5-5h2.5A3.5 3.5 0 0 1 16 10.5V13a2 2 0 0 1-2 2H8a3 3 0 0 1-3-3z" }, "fill"],
        ["path", { d: "M5.2 11H10V7" }, "cut"],
        ["path", { d: "M16 10.5h4.5" }],
        ["path", { d: "M20.5 8v5" }],
        ["path", { d: "M8 15v3.5" }],
        ["path", { d: "M13 15v3.5" }],
        ["path", { d: "M5 18.5h11" }],
    ],

    sailboat: [
        ["path", { d: "M3 16h18l-2 3.5a1 1 0 0 1-.9.5H5.9a1 1 0 0 1-.9-.5z" }, "fill"],
        ["path", { d: "M12 3v10H5z" }, "fill"],
        ["path", { d: "M12 13v3" }, "cut"],
        ["path", { d: "M14.5 6.5l5 6.5h-5z" }, "fill"],
    ],

    ferry: [
        ["path", { d: "M2.5 14h19l-1.6 4.4a1 1 0 0 1-.9.6H5a1 1 0 0 1-.9-.6z" }, "fill"],
        ["path", { d: "M5.5 14V10a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v4" }],
        ["path", { d: "M9 9V6.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V9" }],
        ["path", { d: "M8.5 11.5h.01" }],
        ["path", { d: "M12 11.5h.01" }],
        ["path", { d: "M15.5 11.5h.01" }],
        ["path", { d: "M3 21.5h18" }],
    ],

    kayak: [
        ["path", { d: "M2.5 15c5-3.5 14-3.5 19 0-5 3.5-14 3.5-19 0z" }, "fill"],
        ["path", { d: "M7 4.5l10 17" }],
        ["path", { d: "M7.039 2.9A1.2 2.2 -30 1 1 4.961 4.1A1.2 2.2 -30 1 1 7.039 2.9Z" }, "solid"],
        ["path", { d: "M19.039 20.4A1.2 2.2 -30 1 1 16.961 21.6A1.2 2.2 -30 1 1 19.039 20.4Z" }, "solid"],
    ],

    submarine: [
        ["path", { d: "M7 12h10a4 4 0 0 1 0 8H7a4 4 0 0 1 0-8z" }, "fill"],
        ["path", { d: "M9 12V9a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 .8l.6 3.2" }],
        ["path", { d: "M11.5 8V5h2" }],
        ["path", { d: "M8 16h.01" }, "cut"],
        ["path", { d: "M12 16h.01" }, "cut"],
        ["path", { d: "M16 16h.01" }, "cut"],
    ],

    speedboat: [
        ["path", { d: "M2.5 11h14l5-2-1.6 4.8a2 2 0 0 1-1.9 1.4H4a1.5 1.5 0 0 1-1.5-1.5z" }, "fill"],
        ["path", { d: "M9 11l2.5-3.5h3" }],
        ["path", { d: "M2.5 18.5c2-1 4-1 6 0s4 1 6 0 4-1 7 0" }],
    ],

    pier: [
        ["rect", { x: 2.5, y: 8, width: 19, height: 3, rx: 1 }, "fill"],
        ["path", { d: "M6 11v5.5" }],
        ["path", { d: "M12 11v5.5" }],
        ["path", { d: "M18 11v5.5" }],
        ["path", { d: "M19.5 8V4" }],
        ["path", { d: "M2.5 19.5c1.5 1 3 1 4.75 0s3.25-1 4.75 0 3.25 1 4.75 0 3.25-1 4.75 0" }],
    ],

    "ship-wheel": [
        ["path", { d: "M5.5 12a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0" }],
        ["circle", { cx: 12, cy: 12, r: 2 }, "fill"],
        ["path", { d: "M12 8L12 2" }],
        ["path", { d: "M14.828 9.172L19.071 4.929" }],
        ["path", { d: "M16 12L22 12" }],
        ["path", { d: "M14.828 14.828L19.071 19.071" }],
        ["path", { d: "M12 16L12 22" }],
        ["path", { d: "M9.172 14.828L4.929 19.071" }],
        ["path", { d: "M8 12L2 12" }],
        ["path", { d: "M9.172 9.172L4.929 4.929" }],
    ],

    "cable-car": [
        ["path", { d: "M2.5 6.5 21.5 3" }],
        ["path", { d: "M12 4.75V8" }],
        ["rect", { x: 5.5, y: 8, width: 13, height: 12.5, rx: 2.5 }, "fill"],
        ["path", { d: "M5.5 13.5h13" }, "cut"],
        ["path", { d: "M12 8v5.5" }, "cut"],
    ],

    caravan: [
        ["path", { d: "M7 16H4.5a2 2 0 0 1-2-2V8a3 3 0 0 1 3-3H15a4 4 0 0 1 4 4v6a1 1 0 0 1-1 1h-7" }],
        ["circle", { cx: 9, cy: 16, r: 2 }, "fill"],
        ["path", { d: "M19 14h3" }],
        ["rect", { x: 5.5, y: 8, width: 5, height: 3.5, rx: 1 }, "fill"],
        ["path", { d: "M14 16V9.5h2V16" }],
    ],

    "plane-takeoff": [
        ["path", { d: "M19.75 6.619L19.726 7.513L18.875 8.528L15.395 10.151L14.842 17.294L13.319 18.004L12.132 11.672L9.015 13.126L8.482 15.581L7.395 16.088L6.7 12.705L4.555 9.998L5.642 9.491L7.865 10.661L10.983 9.207L6.895 4.228L8.418 3.518L14.245 7.686L17.726 6.063L19.05 6.063Z" }, "fill"],
        ["path", { d: "M3 21h18" }],
    ],

    "plane-landing": [
        ["path", { d: "M18.928 13.5L18.182 13.993L16.863 13.878L13.537 11.958L7.369 15.602L5.914 14.762L10.419 10.158L7.44 8.438L5.124 9.41L4.085 8.81L6.457 6.3L7.445 2.99L8.484 3.59L8.8 6.082L11.779 7.802L13.514 1.598L14.969 2.438L14.897 9.602L18.223 11.522L18.982 12.607Z" }, "fill"],
        ["path", { d: "M3 21h18" }],
    ],

    "bus-double-decker": [
        ["rect", { x: 4.5, y: 2.5, width: 15, height: 16.5, rx: 2.5 }, "fill"],
        ["path", { d: "M4.5 9h15" }, "cut"],
        ["path", { d: "M4.5 14h15" }, "cut"],
        ["path", { d: "M8 16.5h.01" }, "cut"],
        ["path", { d: "M16 16.5h.01" }, "cut"],
        ["path", { d: "M7.5 19v2.5" }],
        ["path", { d: "M16.5 19v2.5" }],
    ],

    "traffic-light": [
        ["rect", { x: 7.5, y: 2.5, width: 9, height: 19, rx: 3 }, "fill"],
        ["path", { d: "M12 7h.01", strokeWidth: 3.5 }, "cut"],
        ["path", { d: "M12 12h.01", strokeWidth: 3.5 }, "cut"],
        ["path", { d: "M12 17h.01", strokeWidth: 3.5 }, "cut"],
        ["path", { d: "M7.5 7H5" }],
        ["path", { d: "M19 7h-2.5" }],
    ],

    road: [
        ["path", { d: "M8 3 4 21" }],
        ["path", { d: "M16 3l4 18" }],
        ["path", { d: "M12 4v2.5" }],
        ["path", { d: "M12 10.5v3" }],
        ["path", { d: "M12 17.5V21" }],
    ],

    "traffic-cone": [
        ["path", { d: "M10.5 3h3l5 17.5h-13z" }, "fill"],
        ["path", { d: "M3.5 20.5h17" }, "cut"],
        ["path", { d: "M8.8 9h6.4" }, "cut"],
        ["path", { d: "M7.2 14.5h9.6" }, "cut"],
    ],

    "road-barrier": [
        ["rect", { x: 2.5, y: 7, width: 19, height: 6, rx: 1.5 }, "fill"],
        ["path", { d: "M8.5 7.5 5 12.5" }, "cut"],
        ["path", { d: "M14 7.5l-3.5 5" }, "cut"],
        ["path", { d: "M19.5 7.5 16 12.5" }, "cut"],
        ["path", { d: "M6 13v8" }],
        ["path", { d: "M18 13v8" }],
        ["path", { d: "M4 21h4" }],
        ["path", { d: "M16 21h4" }],
    ],

    "railroad-crossing": [
        ["path", { d: "M4 3.5l16 8" }],
        ["path", { d: "M20 3.5l-16 8" }],
        ["path", { d: "M12 7.5v14" }],
        ["path", { d: "M9 21.5h6" }],
    ],

    "steering-wheel": [
        ["path", { d: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" }],
        ["circle", { cx: 12, cy: 12, r: 2.5 }, "fill"],
        ["path", { d: "M3 12h6.5" }],
        ["path", { d: "M14.5 12H21" }],
        ["path", { d: "M12 14.5V21" }],
    ],

    tire: [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["circle", { cx: 12, cy: 12, r: 3 }, "cut"],
        ["path", { d: "M14.296 6.457L14.373 6.272" }, "cut"],
        ["path", { d: "M17.543 9.704L17.728 9.627" }, "cut"],
        ["path", { d: "M17.543 14.296L17.728 14.373" }, "cut"],
        ["path", { d: "M14.296 17.543L14.373 17.728" }, "cut"],
        ["path", { d: "M9.704 17.543L9.627 17.728" }, "cut"],
        ["path", { d: "M6.457 14.296L6.272 14.373" }, "cut"],
        ["path", { d: "M6.457 9.704L6.272 9.627" }, "cut"],
        ["path", { d: "M9.704 6.457L9.627 6.272" }, "cut"],
    ],

    "parking-meter": [
        ["path", { d: "M7 9a5 5 0 0 1 10 0v3.5a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z" }, "fill"],
        ["path", { d: "M12 9.5l2.25-2.25" }, "cut"],
        ["path", { d: "M12 13.5V21" }],
        ["path", { d: "M8.5 21h7" }],
    ],

    "charging-station": [
        ["path", { d: "M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16" }, "fill"],
        ["path", { d: "M3 21h12" }, "cut"],
        ["path", { d: "M9.5 7 7.5 11h3l-2 4" }, "cut"],
        ["path", { d: "M14 10h1a2 2 0 0 1 2 2v4a1.5 1.5 0 0 0 3 0V8" }],
        ["rect", { x: 18.5, y: 5, width: 3, height: 3, rx: 1 }, "fill"],
    ],

    "fuel-can": [
        ["path", { d: "M6 5h7l5 5v10.5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" }, "fill"],
        ["path", { d: "M8 5V2.5h3V5" }],
        ["path", { d: "M15.5 7.5l3-3" }],
        ["path", { d: "M17.5 3.5l2 2" }],
        ["path", { d: "M8.5 11l5 6.5" }, "cut"],
        ["path", { d: "M13.5 11l-5 6.5" }, "cut"],
    ],

    tunnel: [
        ["path", { d: "M2.5 21.5V12a9.5 9.5 0 0 1 19 0v9.5" }, "fill"],
        ["path", { d: "M6.5 21.5V14a5.5 5.5 0 0 1 11 0v7.5" }, "cut"],
        ["path", { d: "M12 15.5v1.5" }, "cut"],
        ["path", { d: "M12 20v1.5" }, "cut"],
    ],

    "tow-truck": [
        ["path", { d: "M13 9h4.5l4 4v4H13z" }, "fill"],
        ["path", { d: "M2 17h11" }],
        ["path", { d: "M4 17v-3h9" }],
        ["path", { d: "M13 14 4 5v4" }],
        ["circle", { cx: 7, cy: 18.5, r: 2 }],
        ["circle", { cx: 17.5, cy: 18.5, r: 2 }],
        ["path", { d: "M16.5 9v4h4.5" }, "cut"],
    ],

    "dump-truck": [
        ["path", { d: "M2 5.5h11.5L12 14H4z" }, "fill"],
        ["path", { d: "M15 8h3.5l3 4.5V17H15z" }, "fill"],
        ["path", { d: "M2.5 17h12.5" }],
        ["circle", { cx: 6.5, cy: 18.5, r: 2 }],
        ["circle", { cx: 17.5, cy: 18.5, r: 2 }],
    ],

    forklift: [
        ["path", { d: "M3 11h7l2 5.5v1H3z" }, "fill"],
        ["path", { d: "M5 11V4.5h4.5L13 14" }],
        ["circle", { cx: 5.5, cy: 19, r: 2 }],
        ["circle", { cx: 11, cy: 19, r: 2 }],
        ["path", { d: "M16 3v16.5h5.5" }],
    ],

    excavator: [
        ["path", { d: "M2.5 9H9l1 5.5H2.5z" }, "fill"],
        ["rect", { x: 2, y: 17, width: 11, height: 4.5, rx: 2.25 }, "fill"],
        ["path", { d: "M9 11l5-7 5 5.5v3" }],
        ["path", { d: "M16.5 12.5H21a4 4 0 0 1-4.5 4z" }, "fill"],
    ],

    bulldozer: [
        ["path", { d: "M4 11h9v4H3z" }, "fill"],
        ["path", { d: "M6 11V5.5h5l2 5.5" }],
        ["rect", { x: 2.5, y: 15, width: 13, height: 6, rx: 3 }, "fill"],
        ["path", { d: "M15.5 18H18" }],
        ["path", { d: "M18.5 10c-1 4 0 8 3 11h-3z" }],
    ],

    crane: [
        ["path", { d: "M7 21.5V3" }],
        ["path", { d: "M4 21.5h6" }],
        ["path", { d: "M2.5 7H21" }],
        ["path", { d: "M7 3l14 4" }],
        ["path", { d: "M7 3 2.5 7" }],
        ["path", { d: "M17.5 7v5" }],
        ["rect", { x: 15, y: 12, width: 5, height: 4, rx: 0.5 }, "fill"],
    ],

    "school-bus": [
        ["path", { d: "M2 7a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3.5h3a2 2 0 0 1 2 2V17H2z" }, "fill"],
        ["path", { d: "M5 8.5h2.5" }, "cut"],
        ["path", { d: "M10.5 8.5H13" }, "cut"],
        ["path", { d: "M2 13h15" }, "cut"],
        ["circle", { cx: 6.5, cy: 18, r: 2 }],
        ["circle", { cx: 17, cy: 18, r: 2 }],
    ],

    monorail: [
        ["path", { d: "M5 5.5h11c3 0 5.5 3.5 5.5 7.5H2.5V8A2.5 2.5 0 0 1 5 5.5z" }, "fill"],
        ["path", { d: "M6 9h3" }, "cut"],
        ["path", { d: "M12.5 9H16" }, "cut"],
        ["path", { d: "M2.5 17h19" }],
        ["path", { d: "M7 17v4.5" }],
        ["path", { d: "M17 17v4.5" }],
        ["path", { d: "M9 13v4" }],
        ["path", { d: "M15 13v4" }],
    ],

    jeep: [
        ["path", { d: "M2.5 11h19v6h-19z" }, "fill"],
        ["path", { d: "M5 11V5h10l3 6" }],
        ["path", { d: "M10.5 5v6" }],
        ["circle", { cx: 7, cy: 18, r: 2.5 }],
        ["circle", { cx: 17, cy: 18, r: 2.5 }],
        ["path", { d: "M19 14v0" }, "cut"],
    ],

    "sports-car": [
        ["path", { d: "M2 13.5c1-2 3-2.5 5.5-3C9 8.5 11 7.5 14 7.5s5 2 6.5 3.5c1 .5 1.5 1.5 1.5 3V17H2z" }, "fill"],
        ["path", { d: "M9 11h9" }, "cut"],
        ["circle", { cx: 6.5, cy: 17.5, r: 2 }],
        ["circle", { cx: 17.5, cy: 17.5, r: 2 }],
    ],

    "golf-cart": [
        ["path", { d: "M4 4.5h14" }],
        ["path", { d: "M6.5 4.5 5.5 13" }],
        ["path", { d: "M16 4.5l2.5 8.5" }],
        ["path", { d: "M3 13h7v-2.5M3 13h18v4.5H3z" }, "fill"],
        ["circle", { cx: 7, cy: 18.5, r: 2 }],
        ["circle", { cx: 17, cy: 18.5, r: 2 }],
    ],

    "tuk-tuk": [
        ["path", { d: "M4 5h11c3 2 5.5 5 6 9v3.5H3V7z" }, "fill"],
        ["path", { d: "M7.5 5v8h6.5" }, "cut"],
        ["path", { d: "M14 5v8h7" }, "cut"],
        ["circle", { cx: 7, cy: 18.5, r: 2 }],
        ["circle", { cx: 18, cy: 18.5, r: 2 }],
    ],

    unicycle: [
        ["circle", { cx: 12, cy: 15, r: 6.5 }],
        ["path", { d: "M12 15V5" }],
        ["path", { d: "M9 4.5h6" }],
        ["path", { d: "M12 15h.01", strokeWidth: 2.4 }],
    ],

    segway: [
        ["path", { d: "M8 3h4l2 12" }],
        ["circle", { cx: 14, cy: 17.5, r: 4 }],
        ["path", { d: "M14 17.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M4 15h6" }],
    ],

    tank: [
        ["rect", { x: 2, y: 13.5, width: 16, height: 6, rx: 3 }, "fill"],
        ["path", { d: "M5.5 13.5V10a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v3.5z" }, "fill"],
        ["path", { d: "M14.5 10h7.5" }],
        ["path", { d: "M6 16.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M10 16.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M14 16.5h.01", strokeWidth: 2.4 }, "cut"],
    ],

    jet: [
        ["path", { d: "M12 2c1.2 1.5 1.8 4 1.8 7l7 6v2.5L13.8 16l-.5 3 2.7 2v1l-4-1-4 1v-1l2.7-2-.5-3-7 1.5V15l7-6c0-3 .6-5.5 1.8-7z" }, "fill"],
    ],

    blimp: [
        ["path", { d: "M2.5 10c1.5-4 6-5.5 10-5.5S20.5 6 22 10c-1.5 4-5.5 5.5-9.5 5.5S4 14 2.5 10z" }, "fill"],
        ["rect", { x: 9, y: 15.5, width: 7, height: 3.5, rx: 1 }, "fill"],
        ["path", { d: "M7 10h10" }, "cut"],
    ],

    raft: [
        ["rect", { x: 2.5, y: 12, width: 19, height: 6, rx: 3 }, "fill"],
        ["path", { d: "M7.5 12v6" }, "cut"],
        ["path", { d: "M12 12v6" }, "cut"],
        ["path", { d: "M16.5 12v6" }, "cut"],
        ["path", { d: "M2 21.5h20" }],
        ["path", { d: "M12 12V3" }],
        ["path", { d: "M12 4l5 3-5 2.5" }],
    ],

    yacht: [
        ["path", { d: "M2 14h20l-2.5 5.5H4.5z" }, "fill"],
        ["path", { d: "M5.5 14l1.5-4.5h9L18.5 14" }],
        ["path", { d: "M9 9.5V6h4.5L15 9.5" }],
        ["path", { d: "M11 6V3" }],
    ],

    "cargo-ship": [
        ["path", { d: "M2 14.5h20L19.5 20h-15z" }, "fill"],
        ["rect", { x: 5, y: 9.5, width: 4.5, height: 5 }, "fill"],
        ["rect", { x: 9.5, y: 9.5, width: 4.5, height: 5 }, "fill"],
        ["rect", { x: 7.5, y: 4.5, width: 4.5, height: 5 }, "fill"],
        ["path", { d: "M17 14.5V8h3v6.5" }],
    ],

    lifebuoy: [
        ["circle", { cx: 12, cy: 12, r: 9.5 }, "fill"],
        ["circle", { cx: 12, cy: 12, r: 4 }, "cut"],
        ["path", { d: "M5.5 5.5l3.5 3.5" }, "cut"],
        ["path", { d: "M15 15l3.5 3.5" }, "cut"],
        ["path", { d: "M18.5 5.5 15 9" }, "cut"],
        ["path", { d: "M9 15l-3.5 3.5" }, "cut"],
    ],

    "life-jacket": [
        ["path", { d: "M8 2.5C8 6 9.5 8 12 8s4-2 4-5.5h2.5v7l1.5 2v8.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 20v-8.5l1.5-2v-7z" }, "fill"],
        ["path", { d: "M12 8v13.5" }, "cut"],
        ["path", { d: "M4 13.5h16" }, "cut"],
    ],

    "car-battery": [
        ["rect", { x: 2.5, y: 7, width: 19, height: 13, rx: 1.5 }, "fill"],
        ["path", { d: "M5 7V4.5h3V7" }],
        ["path", { d: "M16 7V4.5h3V7" }],
        ["path", { d: "M6 13h4" }, "cut"],
        ["path", { d: "M14 13h4" }, "cut"],
        ["path", { d: "M16 11v4" }, "cut"],
    ],

    "car-door": [
        ["path", { d: "M4 12 11 3.5h9V20.5H4z" }, "fill"],
        ["path", { d: "M4 12h16" }, "cut"],
        ["path", { d: "M15.5 15.5H17" }, "cut"],
        ["path", { d: "M8 12l4.5-5.5H20" }, "cut"],
    ],

    "car-key": [
        ["rect", { x: 5, y: 9.5, width: 9, height: 12, rx: 2.5 }, "fill"],
        ["path", { d: "M9.5 13h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M9.5 17h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M9.5 9.5V5l2.5-2.5h2V9.5" }],
        ["path", { d: "M17.5 11a4 4 0 0 1 0 5" }],
        ["path", { d: "M20 9a7 7 0 0 1 0 9" }],
    ],

    "car-seat": [
        ["path", { d: "M7 3.5h4a2 2 0 0 1 2 1.5l2.5 9H19a2 2 0 0 1 2 2V19H10a3 3 0 0 1-3-2.5L5 6a2 2 0 0 1 2-2.5z" }, "fill"],
        ["path", { d: "M10.5 9.5l3.5 6" }, "cut"],
        ["path", { d: "M8 21.5h12" }],
    ],

    engine: [
        ["path", { d: "M7 9h3l1.5-1.5H16L18 10h1.5v2.5H21.5V17h-2v1.5h-3L14.5 20.5H9L6.5 18H5V12.5h2z" }, "fill"],
        ["path", { d: "M13 7.5V4.5" }],
        ["path", { d: "M10 4.5h6" }],
        ["path", { d: "M2.5 11.5v7" }],
        ["path", { d: "M2.5 15H5" }],
    ],

    piston: [
        ["rect", { x: 5.5, y: 2.5, width: 13, height: 8.5, rx: 1.5 }, "fill"],
        ["path", { d: "M5.5 5.7h13" }, "cut"],
        ["path", { d: "M12 8.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M10.5 11 9 17" }],
        ["path", { d: "M13.5 11l1.5 6" }],
        ["circle", { cx: 12, cy: 18.5, r: 3 }],
    ],

    "spark-plug": [
        ["path", { d: "M12 2.5V5" }],
        ["path", { d: "M9.5 5h5v5h-5z" }, "fill"],
        ["rect", { x: 7, y: 10, width: 10, height: 4, rx: 1 }, "fill"],
        ["path", { d: "M9 14h6v4.5H9z" }, "fill"],
        ["path", { d: "M12 18.5V20" }],
        ["path", { d: "M9 21.5h4" }],
    ],

    "oil-can": [
        ["path", { d: "M4 10h11l6.5-4.5L17 14v5.5H4z" }, "fill"],
        ["path", { d: "M6.5 10V7H12v3" }],
        ["path", { d: "M21.5 10v.01", strokeWidth: 2.6 }],
    ],

    "stop-sign": [
        ["path", { d: "M8.3 2.5h7.4L21 7.8v7.4l-5.3 5.3H8.3L3 15.2V7.8z" }, "fill"],
        ["path", { d: "M7.5 10c-.5-1-2.5-.8-2.5.4s2.5 1 2.5 2.4-2 1.2-2.5.3", strokeWidth: 1.4 }, "cut"],
        ["path", { d: "M9 9.5h3", strokeWidth: 1.4 }, "cut"],
        ["path", { d: "M10.5 9.5v4", strokeWidth: 1.4 }, "cut"],
        ["rect", { x: 13, y: 9.5, width: 2.5, height: 4, rx: 1.2, strokeWidth: 1.4 }, "cut"],
        ["path", { d: "M17 13.5v-4h1a1 1 0 0 1 0 2.3h-1", strokeWidth: 1.4 }, "cut"],
    ],

    "yield-sign": [
        ["path", { d: "M3 4.5h18L12 20.5z" }, "fill"],
        ["path", { d: "M8.5 8h7L12 14z" }, "cut"],
    ],

    "no-entry": [
        ["circle", { cx: 12, cy: 12, r: 9.5 }, "fill"],
        ["rect", { x: 6.5, y: 10, width: 11, height: 4, rx: 0.8 }, "cut"],
    ],

    "speed-limit": [
        ["circle", { cx: 12, cy: 12, r: 9.5 }, "fill"],
        ["path", { d: "M7.5 9h3.5L9.5 11.3A2 2 0 1 1 7.5 14.5" }, "cut"],
        ["rect", { x: 13, y: 9, width: 3.5, height: 6, rx: 1.7 }, "cut"],
    ],

    crosswalk: [
        ["path", { d: "M4 13h2.5L4.5 21H1.5z" }, "fill"],
        ["path", { d: "M9 13h2.5l-.5 8H7.5z" }, "fill"],
        ["path", { d: "M13.5 13H16l1.5 8H14z" }, "fill"],
        ["path", { d: "M18.5 13H21l1.5 8h-3z" }, "fill"],
        ["circle", { cx: 11, cy: 4, r: 1.5 }],
        ["path", { d: "M11 7v3" }],
        ["path", { d: "M8.5 8.5 11 7l2.5 1.5" }],
    ],

    roundabout: [
        ["circle", { cx: 12, cy: 10.5, r: 3 }],
        ["path", { d: "M12 21.5V17.5" }],
        ["path", { d: "M12 17.5a7 7 0 1 1 7-7" }],
        ["path", { d: "M16.5 8.5l2.5 2.5 2.5-2.5" }],
    ],

    "truck-check": [
        ["path", { d: "M2 5a1 1 0 0 1 1-1h11v12H2z" }, "fill"],
        ["path", { d: "M14 8h4l3.5 4v4H14" }],
        ["circle", { cx: 6.5, cy: 18, r: 2 }, "fill"],
        ["circle", { cx: 17.5, cy: 18, r: 2 }, "fill"],
        ["path", { d: "M5.95 11.225l1.5 1.5 3-3.45" }, "cut"],
    ],

    "truck-x": [
        ["path", { d: "M2 5a1 1 0 0 1 1-1h11v12H2z" }, "fill"],
        ["path", { d: "M14 8h4l3.5 4v4H14" }],
        ["circle", { cx: 6.5, cy: 18, r: 2 }, "fill"],
        ["circle", { cx: 17.5, cy: 18, r: 2 }, "fill"],
        ["path", { d: "M6.475 9.275l3.45 3.45" }, "cut"],
        ["path", { d: "M9.925 9.275l-3.45 3.45" }, "cut"],
    ],

    "truck-clock": [
        ["path", { d: "M2 5a1 1 0 0 1 1-1h11v12H2z" }, "area"],
        ["path", { d: "M11.7 16L2 16L2 5C2.001 4.895 2.018 4.791 2.049 4.691C2.083 4.592 2.13 4.498 2.191 4.412C2.254 4.328 2.328 4.254 2.412 4.191C2.498 4.13 2.592 4.083 2.691 4.049C2.791 4.018 2.895 4.001 3 4L14 4L14 12.4" }],
        ["path", { d: "M14 8L18 8L21.5 12" }],
        ["circle", { cx: 6.5, cy: 18, r: 2 }, "fill"],
        ["circle", { cx: 17.5, cy: 18, r: 2 }, "area"],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["circle", { cx: 18, cy: 17.5, r: 3.7 }, "fill"],
        ["path", { d: "M18 15.8v1.8l1.3.8" }, "cut"],
    ],

    "truck-off": [
        ["path", { d: "M2 5a1 1 0 0 1 1-1h11v12H2z" }, "area"],
        ["path", { d: "M8.7 4L14 4L14 9.3M11.3 16L2 16L2 6.7" }],
        ["path", { d: "M14 8L18 8L21.5 12L21.5 16L20.7 16" }],
        ["circle", { cx: 6.5, cy: 18, r: 2 }, "fill"],
        ["circle", { cx: 17.5, cy: 18, r: 2 }, "area"],
        ["path", { d: "M3 3l18 18", strokeWidth: 5 }, "gap"],
        ["path", { d: "M3 3l18 18" }],
    ],
});

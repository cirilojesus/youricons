import { defineIcons } from "./types.ts";

export const health = defineIcons({
    pill: [
        ["path", { d: "M10.5 20.5a5 5 0 0 1-7-7l6-6a5 5 0 0 1 7 7z" }, "fill"],
        ["path", { d: "M7 10.5l6.5 6.5" }, "cut"],
    ],

    stethoscope: [
        ["path", { d: "M5 2.5H4a1 1 0 0 0-1 1V8a5 5 0 0 0 10 0V3.5a1 1 0 0 0-1-1h-1" }],
        ["path", { d: "M8 13v1a6 6 0 0 0 12 0v-2" }],
        ["circle", { cx: 20, cy: 10, r: 2 }, "fill"],
    ],

    activity: [
        ["path", { d: "M22 12h-4l-3 9L9 3l-3 9H2" }],
    ],

    "heart-pulse": [
        ["path", { d: "M12 20C7 17 3.5 13.5 3.5 9.2A4.5 4.5 0 0 1 12 6.5a4.5 4.5 0 0 1 8.5 2.7C20.5 13.5 17 17 12 20z" }, "fill"],
        ["path", { d: "M3.5 12.5h5l1.5-2.5 2.5 4.5 1.5-2h6.5" }, "cut"],
    ],

    syringe: [
        ["path", { d: "M15 5 19 9 9.5 18.5H5.5v-4z" }, "fill"],
        ["path", { d: "M17 3l4 4" }],
        ["path", { d: "M19 5l-2 2" }],
        ["path", { d: "M5.5 18.5 3 21" }],
        ["path", { d: "M11 9.5l1.5 1.5" }, "cut"],
        ["path", { d: "M8.5 12l1.5 1.5" }, "cut"],
    ],

    "first-aid": [
        ["rect", { x: 2.5, y: 6.5, width: 19, height: 14, rx: 2 }, "fill"],
        ["path", { d: "M8 6.5V4.5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" }],
        ["path", { d: "M12 10.5v6" }, "cut"],
        ["path", { d: "M9 13.5h6" }, "cut"],
    ],

    hospital: [
        ["path", { d: "M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16" }, "fill"],
        ["path", { d: "M2.5 21h19" }],
        ["path", { d: "M12 6.5v5" }, "cut"],
        ["path", { d: "M9.5 9h5" }, "cut"],
        ["path", { d: "M10 21v-4h4v4" }, "cut"],
    ],

    "medical-cross": [
        ["path", { d: "M9.5 3.5h5v6h6v5h-6v6h-5v-6h-6v-5h6z" }, "fill"],
    ],

    virus: [
        ["circle", { cx: 12, cy: 12, r: 5 }, "fill"],
        ["path", { d: "M12 6L12 3.5" }],
        ["path", { d: "M16.243 7.757L18.01 5.99" }],
        ["path", { d: "M18 12L20.5 12" }],
        ["path", { d: "M16.243 16.243L18.01 18.01" }],
        ["path", { d: "M12 18L12 20.5" }],
        ["path", { d: "M7.757 16.243L5.99 18.01" }],
        ["path", { d: "M6 12L3.5 12" }],
        ["path", { d: "M7.757 7.757L5.99 5.99" }],
        ["path", { d: "M12 2.5h.01", strokeWidth: 3 }],
        ["path", { d: "M18.718 5.282h.01", strokeWidth: 3 }],
        ["path", { d: "M21.5 12h.01", strokeWidth: 3 }],
        ["path", { d: "M18.718 18.718h.01", strokeWidth: 3 }],
        ["path", { d: "M12 21.5h.01", strokeWidth: 3 }],
        ["path", { d: "M5.282 18.718h.01", strokeWidth: 3 }],
        ["path", { d: "M2.5 12h.01", strokeWidth: 3 }],
        ["path", { d: "M5.282 5.282h.01", strokeWidth: 3 }],
    ],

    dna: [
        ["path", { d: "M7 2.5c0 5 10 5 10 9.5S7 16.5 7 21.5" }],
        ["path", { d: "M17 2.5c0 5-10 5-10 9.5s10 4.5 10 9.5" }],
        ["path", { d: "M8.5 5.5h7" }],
        ["path", { d: "M8.5 18.5h7" }],
    ],

    tooth: [
        ["path", { d: "M12 5.5C10 4 8.5 3.5 7 3.5A4 4 0 0 0 3.5 8c0 3 1.5 4.5 2 7.5.5 3 1 6 2.5 6s2-3 2.5-5c.3-1.2.8-2 1.5-2s1.2.8 1.5 2c.5 2 1 5 2.5 5s2-3 2.5-6c.5-3 2-4.5 2-7.5A4 4 0 0 0 17 3.5c-1.5 0-3 .5-5 2z" }, "fill"],
    ],

    accessibility: [
        ["path", { d: "M12 4.5h.01", strokeWidth: 4 }],
        ["path", { d: "M5 8.5l7 1.5 7-1.5" }],
        ["path", { d: "M12 10v4.5" }],
        ["path", { d: "M12 14.5l-3.5 6.5" }],
        ["path", { d: "M12 14.5l3.5 6.5" }],
    ],

    "pill-round": [
        ["path", { d: "M21 10A9 5 0 1 1 3 10A9 5 0 1 1 21 10Z" }, "fill"],
        ["path", { d: "M3 10v3.5c0 2.8 4 5 9 5s9-2.2 9-5V10" }],
        ["path", { d: "M7.5 10h9" }, "cut"],
    ],

    pills: [
        ["path", { d: "M4.5 16.3a3.2 3.2 0 0 1 0-4.5l6.3-6.3a3.2 3.2 0 0 1 4.5 4.5L9 16.3a3.2 3.2 0 0 1-4.5 0z" }, "fill"],
        ["path", { d: "M7.6 8.6l3.8 3.8" }, "cut"],
        ["path", { d: "M14.5 21a3.6 3.6 0 1 0 5.6-4.6A3.6 3.6 0 0 0 14.5 21z" }, "fill"],
        ["path", { d: "M15 20.5l4.6-3.6" }, "cut"],
    ],

    "pill-bottle": [
        ["rect", { x: 5.5, y: 2.5, width: 13, height: 4, rx: 1 }, "fill"],
        ["path", { d: "M7 6.5v13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-13" }],
        ["path", { d: "M12 11v5.5" }],
        ["path", { d: "M9.25 13.75h5.5" }],
    ],

    bandage: [
        ["path", { d: "M13.77 3.87A4.5 4.5 0 0 1 20.13 10.23L10.23 20.13A4.5 4.5 0 0 1 3.87 13.77z" }, "fill"],
        ["path", { d: "M10.4 7.2 16.8 13.6" }, "cut"],
        ["path", { d: "M7.2 10.4l6.4 6.4" }, "cut"],
        ["path", { d: "M12 12h.01", strokeWidth: 2.2 }, "cut"],
    ],

    lungs: [
        ["path", { d: "M12 3v6" }],
        ["path", { d: "M12 9l-3 3" }],
        ["path", { d: "M12 9l3 3" }],
        ["path", { d: "M9 8a1.5 1.5 0 0 0-1.5-1.5C5 6.5 2.5 11 2.5 17c0 2 1 3 2.5 3 2 0 4-1 4-3z" }, "fill"],
        ["path", { d: "M15 8a1.5 1.5 0 0 1 1.5-1.5C19 6.5 21.5 11 21.5 17c0 2-1 3-2.5 3-2 0-4-1-4-3z" }, "fill"],
    ],

    bone: [
        ["path", { d: "M16.5 10.5 10.5 16.5a2.4 2.4 0 1 1-3.6 3.4 2.4 2.4 0 1 1-2.8-2.8 2.4 2.4 0 1 1 3.4-3.6l6-6a2.4 2.4 0 1 1 3.6-3.4 2.4 2.4 0 1 1 2.8 2.8 2.4 2.4 0 1 1-3.4 3.6z" }, "fill"],
    ],

    brain: [
        ["path", { d: "M12 5A3 3 0 0 0 6.5 4 3 3 0 0 0 3.5 8.5 3 3 0 0 0 3.5 13.5 3.5 3.5 0 0 0 6 19 3 3 0 0 0 12 19.5 3 3 0 0 0 18 19 3.5 3.5 0 0 0 20.5 13.5 3 3 0 0 0 20.5 8.5 3 3 0 0 0 17.5 4 3 3 0 0 0 12 5z" }, "fill"],
        ["path", { d: "M12 5v14.5" }, "cut"],
        ["path", { d: "M6.5 9.5c1.7 0 2.8 1 2.8 2.8" }, "cut"],
        ["path", { d: "M17.5 9.5c-1.7 0-2.8 1-2.8 2.8" }, "cut"],
    ],

    "blood-bag": [
        ["rect", { x: 5.5, y: 5, width: 13, height: 13.5, rx: 3 }, "fill"],
        ["path", { d: "M10 5V2.5h4V5" }],
        ["path", { d: "M12 18.5v3" }],
        ["path", { d: "M12 8.5c1.6 2 2.6 3.3 2.6 4.6a2.6 2.6 0 0 1-5.2 0c0-1.3 1-2.6 2.6-4.6z" }, "cut"],
    ],

    "face-mask": [
        ["path", { d: "M5.5 8.5C8 7.5 10 7 12 7s4 .5 6.5 1.5v5c0 3-3 5.5-6.5 5.5s-6.5-2.5-6.5-5.5z" }, "fill"],
        ["path", { d: "M5.5 9.5H4.5a2 2 0 0 0-2 2v.5a3 3 0 0 0 3 3" }],
        ["path", { d: "M18.5 9.5h1a2 2 0 0 1 2 2v.5a3 3 0 0 1-3 3" }],
        ["path", { d: "M9 11h6" }, "cut"],
        ["path", { d: "M9 14.5h6" }, "cut"],
    ],

    crutch: [
        ["path", { d: "M8 3h8" }],
        ["path", { d: "M9 3v6l3 6.5 3-6.5V3" }],
        ["path", { d: "M9 9h6" }],
        ["path", { d: "M12 15.5v6" }],
        ["path", { d: "M10.5 21.5h3" }],
    ],

    "bathroom-scale": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 4 }, "fill"],
        ["path", { d: "M7 11a5 5 0 0 1 10 0z" }, "cut"],
        ["path", { d: "M12 11l1.8-2.6" }, "cut"],
    ],

    yoga: [
        ["path", { d: "M12 4h.01", strokeWidth: 4 }],
        ["path", { d: "M5.5 3.5 12 8.5l6.5-5" }],
        ["path", { d: "M12 8.5V14" }],
        ["path", { d: "M12 14v7.5" }],
        ["path", { d: "M12 14l4.5 2.5-4.5 2.5" }],
    ],

    meditation: [
        ["path", { d: "M12 4.5h.01", strokeWidth: 4.5 }],
        ["path", { d: "M12 9v5" }],
        ["path", { d: "M12 9.5 8.5 12.5 5.5 14" }],
        ["path", { d: "M12 9.5l3.5 3 3 1.5" }],
        ["path", { d: "M3 18.5c1.5-2 4.5-3 9-3s7.5 1 9 3c-1 1.5-3 2-9 2s-8-.5-9-2z" }, "fill"],
    ],

    sleep: [
        ["path", { d: "M3 11h7l-7 8h7" }],
        ["path", { d: "M13 4h5l-5 6h5" }],
        ["path", { d: "M15.5 14.5h5l-5 5h5" }],
    ],

    prescription: [
        ["path", { d: "M6 20.5v-17h5a3.5 3.5 0 0 1 0 7H6" }],
        ["path", { d: "M10 10.5l8.5 10" }],
        ["path", { d: "M18.5 13.5l-6 7" }],
    ],

    "mortar-pestle": [
        ["path", { d: "M14 10l5.5-7" }],
        ["path", { d: "M3.5 10h17a8.5 8.5 0 0 1-17 0z" }, "fill"],
        ["path", { d: "M9.5 18.2l-.7 3.3h6.4l-.7-3.3" }],
    ],

    footprints: [
        ["path", { d: "M10.75 7.5A3.25 4.75 0 1 1 4.25 7.5A3.25 4.75 0 1 1 10.75 7.5Z", strokeWidth: 0 }, "solid"],
        ["path", { d: "M10 15A2.5 1.75 0 1 1 5 15A2.5 1.75 0 1 1 10 15Z", strokeWidth: 0 }, "solid"],
        ["path", { d: "M19.75 12.5A3.25 4.75 0 1 1 13.25 12.5A3.25 4.75 0 1 1 19.75 12.5Z", strokeWidth: 0 }, "solid"],
        ["path", { d: "M19 20A2.5 1.75 0 1 1 14 20A2.5 1.75 0 1 1 19 20Z", strokeWidth: 0 }, "solid"],
    ],

    "awareness-ribbon": [
        ["path", { d: "M9.4 7.5A3 3 0 1 1 14.6 7.5C14 10 11 14 6.5 20.5" }],
        ["path", { d: "M9.4 7.5C10 10 13 14 17.5 20.5" }],
    ],

    "iv-drip": [
        ["path", { d: "M5.5 3.5V21" }],
        ["path", { d: "M3 21h5" }],
        ["path", { d: "M5.5 3.5h9" }],
        ["path", { d: "M14.5 3.5v2" }],
        ["rect", { x: 10, y: 5.5, width: 9, height: 9.5, rx: 2.5 }, "fill"],
        ["path", { d: "M14.5 15v6.5" }],
        ["path", { d: "M12.5 9h4" }, "cut"],
        ["path", { d: "M12.5 11.5h4" }, "cut"],
    ],

    kidneys: [
        ["path", { d: "M9 4c-4 0-6.5 3-6.5 8S5 20 7.5 20s3-3 2-5-.5-4 .5-6S11.5 4 9 4z" }, "fill"],
        ["path", { d: "M15 4c4 0 6.5 3 6.5 8S19 20 16.5 20s-3-3-2-5 .5-4-.5-6S12.5 4 15 4z" }, "fill"],
    ],

    stomach: [
        ["path", { d: "M10 2.5v5c0 2-1 3-3 4-3 1.5-4 4-3 6.5S7.5 21.5 11 21.5c6 0 10-4.5 9.5-10.5-.3-3.5-3-5.5-6-4.5V2.5z" }, "fill"],
        ["path", { d: "M8 17c3 1.5 6 0 7-3" }, "cut"],
    ],

    "eye-dropper": [
        ["path", { d: "M13 4l2-1.5a3 3 0 0 1 5 5L18.5 9.5z" }, "fill"],
        ["path", { d: "M12 6.5l5 5" }],
        ["path", { d: "M13.5 8 6 15.5v2.5h2.5L16 10.5" }],
        ["path", { d: "M4 20v.01", strokeWidth: 2.5 }],
    ],

    inhaler: [
        ["path", { d: "M8 2.5h8V13H8z" }, "fill"],
        ["path", { d: "M5 13h14v6a2.5 2.5 0 0 1-2.5 2.5H5z" }, "fill"],
        ["path", { d: "M8 7h8" }, "cut"],
    ],

    "hearing-aid": [
        ["path", { d: "M7 9a5.5 5.5 0 1 1 9.5 4C14.5 15 14 16 14 18a3.5 3.5 0 0 1-6 2.5" }],
        ["circle", { cx: 11.5, cy: 9.5, r: 2.5 }, "fill"],
        ["path", { d: "M16 4l3-2" }],
        ["path", { d: "M18 8l3-.5" }],
    ],

    "x-ray": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M12 5.5v13" }, "cut"],
        ["path", { d: "M8 8.5h8" }, "cut"],
        ["path", { d: "M7 12h10" }, "cut"],
        ["path", { d: "M8 15.5h8" }, "cut"],
    ],

    "blood-pressure": [
        ["circle", { cx: 8.5, cy: 9, r: 6 }, "fill"],
        ["path", { d: "M8.5 9l2-2.5" }, "cut"],
        ["path", { d: "M8.5 15v2.5a4 4 0 0 0 4 4H13a3.5 3.5 0 0 0 3.5-3.5" }],
        ["rect", { x: 14, y: 10, width: 5.5, height: 8, rx: 2.7 }, "fill"],
    ],

    "heart-monitor": [
        ["rect", { x: 2.5, y: 3.5, width: 19, height: 13.5, rx: 2 }, "fill"],
        ["path", { d: "M5.5 10.5h3l1.5-3.5 3 7 1.5-3.5h4" }, "cut"],
        ["path", { d: "M8 21h8" }],
    ],

    "hospital-bed": [
        ["path", { d: "M2.5 5v13" }],
        ["path", { d: "M2.5 14.5h19V18" }],
        ["circle", { cx: 6.5, cy: 10.5, r: 2 }],
        ["path", { d: "M10.5 14.5V9.5h7a4 4 0 0 1 4 4v1z" }, "fill"],
        ["path", { d: "M17 3v4" }],
        ["path", { d: "M15 5h4" }],
    ],

    "medicine-box": [
        ["rect", { x: 4, y: 6.5, width: 16, height: 15, rx: 2 }, "fill"],
        ["path", { d: "M6.5 6.5v-4h11v4" }],
        ["path", { d: "M12 11v6" }, "cut"],
        ["path", { d: "M9 14h6" }, "cut"],
    ],

    vial: [
        ["path", { d: "M7 8h10v11.5a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z" }, "fill"],
        ["rect", { x: 8.5, y: 2.5, width: 7, height: 3, rx: 1 }, "fill"],
        ["path", { d: "M10 5.5V8" }],
        ["path", { d: "M14 5.5V8" }],
        ["path", { d: "M7 13.5h10" }, "cut"],
    ],

    stretcher: [
        ["path", { d: "M2.5 9h19v4h-19z" }, "fill"],
        ["circle", { cx: 6, cy: 5, r: 2 }],
        ["path", { d: "M6 13l4 5" }],
        ["path", { d: "M18 13l-4 5" }],
        ["path", { d: "M9 20h.01", strokeWidth: 2.4 }],
        ["path", { d: "M15 20h.01", strokeWidth: 2.4 }],
        ["path", { d: "M12 9V6.5h7V9" }],
    ],

    "oxygen-tank": [
        ["path", { d: "M7.5 10a4.5 4.5 0 0 1 9 0v9.5a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2z" }, "fill"],
        ["path", { d: "M12 5.5V3" }],
        ["path", { d: "M9 3h6" }],
        ["path", { d: "M7.5 14.5h9" }, "cut"],
    ],

    scalpel: [
        ["path", { d: "M13 11 19 3.5c2 2 2 5-.5 7.5L15.5 14z" }, "fill"],
        ["path", { d: "M14.5 12.5 5 21l-2 .5" }],
    ],

    "nurse-cap": [
        ["path", { d: "M4 9c5-4 11-4 16 0l-2.5 9.5h-11z" }, "fill"],
        ["path", { d: "M12 9.5v5" }, "cut"],
        ["path", { d: "M9.5 12h5" }, "cut"],
    ],

    foot: [
        ["path", { d: "M9 9c4-1.5 8 0 8 4 0 2.5-2 3.5-2 5.5a3 3 0 0 1-6 0c0-3-3-4-3-6.5C6 10.5 7.5 9.5 9 9z" }, "fill"],
        ["path", { d: "M6.5 5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M11 3.7h.01", strokeWidth: 2.4 }],
        ["path", { d: "M14.3 4.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M17.2 6.2h.01", strokeWidth: 2.4 }],
        ["path", { d: "M19.2 8.7h.01", strokeWidth: 2.4 }],
    ],

    "hand-sanitizer": [
        ["rect", { x: 6, y: 9.5, width: 12, height: 12, rx: 2.5 }, "fill"],
        ["path", { d: "M12 9.5V6" }],
        ["path", { d: "M9.5 9.5V6h6" }],
        ["path", { d: "M8 3h6a3 3 0 0 1 3 3" }],
        ["path", { d: "M12 12.5v6" }, "cut"],
        ["path", { d: "M9 15.5h6" }, "cut"],
    ],

    cell: [
        ["path", { d: "M12 2.5c5 0 9.5 3.5 9.5 9s-3.5 10-9.5 10-9.5-4-9.5-9.5S7 2.5 12 2.5z" }, "fill"],
        ["circle", { cx: 13, cy: 11.5, r: 3 }, "cut"],
        ["path", { d: "M7.5 9h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M8 15.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M17 17h.01", strokeWidth: 2.4 }, "cut"],
    ],

    "contact-lens": [
        ["path", { d: "M2.5 12c5-7 14-7 19 0-5 2.5-14 2.5-19 0z" }, "fill"],
        ["path", { d: "M5 16.5c4 3 10 3 14 0" }],
    ],

    "eye-test": [
        ["rect", { x: 4, y: 2.5, width: 16, height: 19, rx: 2 }, "fill"],
        ["path", { d: "M10 5.5v4" }, "cut"],
        ["path", { d: "M10 5.5h4" }, "cut"],
        ["path", { d: "M10 7.5h3" }, "cut"],
        ["path", { d: "M10 9.5h4" }, "cut"],
        ["path", { d: "M8 13.5h2.5" }, "cut"],
        ["path", { d: "M13.5 13.5H16" }, "cut"],
        ["path", { d: "M7.5 17.5h1" }, "cut"],
        ["path", { d: "M11.5 17.5h1" }, "cut"],
        ["path", { d: "M15.5 17.5h1" }, "cut"],
    ],

    "medical-report": [
        ["path", { d: "M16 4.5h2a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2h2" }],
        ["rect", { x: 8, y: 2.5, width: 8, height: 4, rx: 1 }, "fill"],
        ["path", { d: "M12 10v6" }],
        ["path", { d: "M9 13h6" }],
    ],

    allergy: [
        ["circle", { cx: 12, cy: 12, r: 4 }, "fill"],
        ["path", { d: "M12 3.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M12 20.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M3.5 12h.01", strokeWidth: 2.4 }],
        ["path", { d: "M20.5 12h.01", strokeWidth: 2.4 }],
        ["path", { d: "M6 6h.01", strokeWidth: 2.4 }],
        ["path", { d: "M18 18h.01", strokeWidth: 2.4 }],
        ["path", { d: "M6 18h.01", strokeWidth: 2.4 }],
        ["path", { d: "M18 6h.01", strokeWidth: 2.4 }],
    ],

    "bacterium-shield": [
        ["path", { d: "M12 2.5 4 5.5v6c0 5 3.5 8 8 10 4.5-2 8-5 8-10v-6z" }, "fill"],
        ["circle", { cx: 12, cy: 11.5, r: 2.5 }, "cut"],
        ["path", { d: "M12 6.5V9" }, "cut"],
        ["path", { d: "M12 14v2.5" }, "cut"],
        ["path", { d: "M7 11.5h2.5" }, "cut"],
        ["path", { d: "M14.5 11.5H17" }, "cut"],
    ],

    "heart-plus": [
        ["path", { d: "M12 20.5C6.5 16.5 3 13 3 8.9A4.9 4.9 0 0 1 12 6.2A4.9 4.9 0 0 1 21 8.9C21 13 17.5 16.5 12 20.5Z" }, "fill"],
        ["path", { d: "M12 9.15v5.7" }, "cut"],
        ["path", { d: "M9.15 12h5.7" }, "cut"],
    ],

    "heart-minus": [
        ["path", { d: "M12 20.5C6.5 16.5 3 13 3 8.9A4.9 4.9 0 0 1 12 6.2A4.9 4.9 0 0 1 21 8.9C21 13 17.5 16.5 12 20.5Z" }, "fill"],
        ["path", { d: "M9.15 12h5.7" }, "cut"],
    ],

    "heart-check": [
        ["path", { d: "M12 20.5C6.5 16.5 3 13 3 8.9A4.9 4.9 0 0 1 12 6.2A4.9 4.9 0 0 1 21 8.9C21 13 17.5 16.5 12 20.5Z" }, "fill"],
        ["path", { d: "M9.15 12.285l1.9 1.9 3.8-4.37" }, "cut"],
    ],

    "heart-x": [
        ["path", { d: "M12 20.5C6.5 16.5 3 13 3 8.9A4.9 4.9 0 0 1 12 6.2A4.9 4.9 0 0 1 21 8.9C21 13 17.5 16.5 12 20.5Z" }, "fill"],
        ["path", { d: "M9.815 9.815l4.37 4.37" }, "cut"],
        ["path", { d: "M14.185 9.815l-4.37 4.37" }, "cut"],
    ],
});

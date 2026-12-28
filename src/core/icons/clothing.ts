import { defineIcons } from "./types.ts";

export const clothing = defineIcons({
    tshirt: [
        ["path", { d: "M8.5 3 3 6l1.5 4.5 2.5-1v11a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-11l2.5 1L21 6l-5.5-3a3.5 3.5 0 0 1-7 0z" }, "fill"],
    ],

    shirt: [
        ["path", { d: "M8 3 2.5 6v5l3-1v10.5a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V10l3 1V6L16 3l-4 4z" }, "fill"],
        ["path", { d: "M12 7v14.5" }, "cut"],
        ["path", { d: "M14.7 12h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M14.7 16.5h.01", strokeWidth: 2.4 }, "cut"],
    ],

    jacket: [
        ["path", { d: "M8.5 3 2.5 6v13l3.5 1V21.5h12V20l3.5-1V6l-6-3L12 7z" }, "fill"],
        ["path", { d: "M12 7v14.5" }, "cut"],
        ["path", { d: "M6 9.5V20" }, "cut"],
        ["path", { d: "M18 9.5V20" }, "cut"],
        ["path", { d: "M14.5 15h1" }, "cut"],
    ],

    dress: [
        ["path", { d: "M9 6.5h6L14 11l5.5 10.5h-15L10 11z" }, "fill"],
        ["path", { d: "M10 11h4" }, "cut"],
        ["path", { d: "M9 6.5v-4" }],
        ["path", { d: "M15 6.5v-4" }],
    ],

    pants: [
        ["path", { d: "M6 2.5h12l1.5 19h-5L12 9l-2.5 12.5h-5z" }, "fill"],
        ["path", { d: "M6 6h12" }, "cut"],
    ],

    shorts: [
        ["path", { d: "M5 4.5h14l1.5 13h-6.5L12 11l-2 6.5H3.5z" }, "fill"],
        ["path", { d: "M5 7.5h14" }, "cut"],
    ],

    skirt: [
        ["path", { d: "M7 4h10l4 15.5H3z" }, "fill"],
        ["path", { d: "M6.3 7.5h11.4" }, "cut"],
        ["path", { d: "M10 11l-1.5 8.5" }, "cut"],
        ["path", { d: "M14 11l1.5 8.5" }, "cut"],
    ],

    sneaker: [
        ["path", { d: "M3 6.5h4l1.5 3 3-1.5 1.5 2.5 2-1c3 1 5.5 2 6.5 4.5V18H3z" }, "fill"],
        ["path", { d: "M3 14.5h18" }, "cut"],
        ["path", { d: "M10 11l1.5-.8" }, "cut"],
        ["path", { d: "M12.5 13l1.5-.8" }, "cut"],
    ],

    boot: [
        ["path", { d: "M6 2.5h7v9.5l5.5 2a2.5 2.5 0 0 1 1.5 2.3V20a1.5 1.5 0 0 1-1.5 1.5h-12A1.5 1.5 0 0 1 5 20z" }, "fill"],
        ["path", { d: "M5 17.5h15" }, "cut"],
        ["path", { d: "M6 6.5h7" }, "cut"],
    ],

    "high-heel": [
        ["path", { d: "M2.5 18.5V17c0-1.5 1-2.5 3-3 3.5-.8 5.5-2.5 7.5-5.5 1.5-2 4.5-2.3 6.5-.5 1.2 1 2 2.5 2 4V14h-2c-2.5 0-5 4.5-8.5 4.5z" }, "fill"],
        ["path", { d: "M19.5 14v7.5" }],
    ],

    hat: [
        ["path", { d: "M2.5 15.5c2 1.5 5 2.5 9.5 2.5s7.5-1 9.5-2.5" }],
        ["path", { d: "M6 16.5 7 8c.2-1.5 1.5-2.5 3-2l2 .5 2-.5c1.5-.5 2.8.5 3 2l1 8.5" }],
        ["path", { d: "M6.4 13h11.2" }],
    ],

    "baseball-cap": [
        ["path", { d: "M3 16v-2a7.5 7.5 0 0 1 15 0v2z" }, "fill"],
        ["path", { d: "M18 16h2a1.5 1.5 0 0 0 1.5-1.5" }],
        ["path", { d: "M10.5 6.5v9.5" }, "cut"],
        ["path", { d: "M10.5 5.5h.01" }],
    ],

    sunglasses: [
        ["path", { d: "M2.5 8h19" }],
        ["path", { d: "M3 8h8v3.5a4 4 0 0 1-8 0z" }, "fill"],
        ["path", { d: "M13 8h8v3.5a4 4 0 0 1-8 0z" }, "fill"],
    ],

    tie: [
        ["path", { d: "M9.5 2.5h5l-1.5 3.5h-2z" }, "fill"],
        ["path", { d: "M11 6 9 16.5l3 5 3-5-2-10.5" }],
    ],

    "bow-tie": [
        ["path", { d: "M10 10.3 3.5 7v10l6.5-3.3" }],
        ["path", { d: "M14 10.3 20.5 7v10L14 13.7" }],
        ["rect", { x: 10, y: 10, width: 4, height: 4, rx: 1 }, "fill"],
    ],

    sock: [
        ["path", { d: "M8 2.5h8v10l-4.2 7.2a3.6 3.6 0 0 1-6.3-3.5L8 12z" }, "fill"],
        ["path", { d: "M8 6.5h8" }, "cut"],
    ],

    mitten: [
        ["path", { d: "M8 17.5 5 11.5a2 2 0 0 1 3.5-2l1 1.5V7a4.5 4.5 0 0 1 9 0v10.5z" }, "fill"],
        ["path", { d: "M7.5 17.5h11.5v4H7.5z" }, "fill"],
    ],

    handbag: [
        ["path", { d: "M5 9h14l2.5 11a1 1 0 0 1-1 1.5h-17a1 1 0 0 1-1-1.5z" }, "fill"],
        ["path", { d: "M8 9V7a4 4 0 0 1 8 0v2" }],
        ["path", { d: "M12 13h.01", strokeWidth: 2.5 }, "cut"],
    ],

    ring: [
        ["circle", { cx: 12, cy: 15, r: 6.5 }, "fill"],
        ["path", { d: "M9.5 8.5 7.5 6 9.5 3h5l2 3-2 2.5" }],
        ["path", { d: "M7.5 6h9" }],
    ],

    necklace: [
        ["path", { d: "M4 2.5c0 7 3.5 11 8 11s8-4 8-11" }],
        ["path", { d: "M12 13.5l-2.5 3.5 2.5 4 2.5-4z" }, "fill"],
    ],

    hanger: [
        ["path", { d: "M10 6.5a2 2 0 1 1 2 2V10" }],
        ["path", { d: "M12 10 2.8 16.7a1 1 0 0 0 .6 1.8h17.2a1 1 0 0 0 .6-1.8z" }, "fill"],
    ],

    spool: [
        ["path", { d: "M5.5 3h13" }],
        ["path", { d: "M5.5 21h13" }],
        ["path", { d: "M7.5 3v18" }],
        ["path", { d: "M16.5 3v18" }],
        ["path", { d: "M7.5 8 16.5 6" }],
        ["path", { d: "M7.5 12.5l9-2" }],
        ["path", { d: "M7.5 17l9-2" }],
    ],

    hoodie: [
        ["path", { d: "M8 5c0-2 2-2.5 4-2.5s4 .5 4 2.5l5.5 3L20 19h-3v2.5H7V19H4L2.5 8z" }, "fill"],
        ["path", { d: "M8 5c0 3 2 4.5 4 4.5s4-1.5 4-4.5" }, "cut"],
        ["path", { d: "M9.5 17.5l1-3h3l1 3" }, "cut"],
    ],

    sweater: [
        ["path", { d: "M8 3 2.5 6l1 13h3v2.5h11V19h3l1-13L16 3c-1 2-7 2-8 0z" }, "fill"],
        ["path", { d: "M6.5 11h11" }, "cut"],
        ["path", { d: "M6.5 14.5h11" }, "cut"],
    ],

    vest: [
        ["path", { d: "M7 2.5 12 11l5-8.5L20 5l-1.5 5 1 9.5L15 21.5l-3-2-3 2-4.5-2 1-9.5L4 5z" }, "fill"],
        ["path", { d: "M12 11v8.5" }, "cut"],
        ["path", { d: "M14.5 13.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M14.5 17h.01", strokeWidth: 2.4 }, "cut"],
    ],

    coat: [
        ["path", { d: "M8 3 3 6v13h3v2.5h12V19h3V6l-5-3-4 5z" }, "fill"],
        ["path", { d: "M12 8v13.5" }, "cut"],
        ["path", { d: "M9.5 12h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M9.5 16h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M15 15h1.5" }, "cut"],
    ],

    underwear: [
        ["path", { d: "M2.5 6h19v3.5c-4 0-6.5 3-7 7.5h-5c-.5-4.5-3-7.5-7-7.5z" }, "fill"],
        ["path", { d: "M2.5 9h19" }, "cut"],
    ],

    boxers: [
        ["path", { d: "M4 4.5h16l1 14.5h-7L12 13l-2 6H3z" }, "fill"],
        ["path", { d: "M4 8h16" }, "cut"],
    ],

    bikini: [
        ["path", { d: "M5 9.5c0-2 1.5-4.5 3-4.5s3 2.5 3 4.5z" }, "fill"],
        ["path", { d: "M13 9.5c0-2 1.5-4.5 3-4.5s3 2.5 3 4.5z" }, "fill"],
        ["path", { d: "M11 9.5h2" }],
        ["path", { d: "M4.5 14.5h15L12 21.5z" }, "fill"],
        ["path", { d: "M8 5V2.5" }],
        ["path", { d: "M16 5V2.5" }],
    ],

    swimsuit: [
        ["path", { d: "M8 2.5c0 3 1.5 4.5 4 4.5s4-1.5 4-4.5c0 4.5-1 7 .5 10S18 18 18.5 19c-3-.5-4.5.5-5 2.5h-3c-.5-2-2-3-5-2.5.5-1 .5-3.5 2-6.5S8 7 8 2.5z" }, "fill"],
    ],

    suit: [
        ["path", { d: "M7.5 3 3 5.5v16h18v-16L16.5 3 12 11z" }, "fill"],
        ["path", { d: "M12 11v10.5" }, "cut"],
        ["path", { d: "M10 3h4l-1 3 1.5 3L12 12l-2.5-3L11 6z" }],
        ["path", { d: "M16 14.5h2" }, "cut"],
    ],

    scarf: [
        ["path", { d: "M5 5c4 2 10 2 14 0v4.5c-4 2-10 2-14 0z" }, "fill"],
        ["path", { d: "M13 10.5h5V21.5h-5z" }, "fill"],
        ["path", { d: "M13 17.5h5" }, "cut"],
    ],

    beanie: [
        ["path", { d: "M4 15.5V13a8 8 0 0 1 16 0v2.5z" }, "fill"],
        ["rect", { x: 3, y: 15.5, width: 18, height: 5, rx: 1.5 }, "fill"],
        ["path", { d: "M12 3.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M9 9v6.5" }, "cut"],
        ["path", { d: "M15 9v6.5" }, "cut"],
    ],

    "cowboy-hat": [
        ["path", { d: "M7 13.5C7 9 7.5 5 9.5 5c1 0 1.5 1 2.5 1s1.5-1 2.5-1C16.5 5 17 9 17 13.5z" }, "fill"],
        ["path", { d: "M2 11.5c1.5 2 4 3 10 3s8.5-1 10-3c0 5-4 7.5-10 7.5S2 16.5 2 11.5z" }, "fill"],
    ],

    "top-hat": [
        ["path", { d: "M6.5 3.5h11L16.5 18h-9z" }, "fill"],
        ["path", { d: "M2.5 18h19" }],
        ["path", { d: "M7 13.5h10" }, "cut"],
    ],

    sandal: [
        ["path", { d: "M2.5 18.5h19" }],
        ["path", { d: "M2.5 15.5c5 0 7-1 10-3.5 3 2.5 6 3 9 3.5v3h-19z" }, "fill"],
        ["path", { d: "M12.5 12 16 6.5" }],
        ["path", { d: "M6 14.5 9.5 8" }],
    ],

    slippers: [
        ["path", { d: "M2.5 12c3 0 5-2 8-2s5 2 5 4.5V16h-13z" }, "fill"],
        ["path", { d: "M9 19c3 0 5-1 7-1s5 .5 5 3.5H9z" }, "fill"],
    ],

    gloves: [
        ["path", { d: "M7 21.5v-7L3.5 11a1.6 1.6 0 0 1 2.5-2l2 2V4.5a1.5 1.5 0 0 1 3 0V3.5a1.5 1.5 0 0 1 3 0v1a1.5 1.5 0 0 1 3 0V7a1.5 1.5 0 0 1 3 0v7c0 2.5-1.5 4-2 5v2.5z" }, "fill"],
        ["path", { d: "M7 17.5h11" }, "cut"],
    ],

    belt: [
        ["path", { d: "M2 9.5h20v5H2z" }, "fill"],
        ["rect", { x: 8, y: 7.5, width: 8, height: 9, rx: 1.5 }, "fill"],
        ["rect", { x: 10.5, y: 10, width: 3, height: 4, rx: 0.5 }, "cut"],
        ["path", { d: "M19 12h.01", strokeWidth: 2.4 }, "cut"],
    ],

    button: [
        ["circle", { cx: 12, cy: 12, r: 9.5 }, "fill"],
        ["path", { d: "M9.7 9.7h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M14.3 9.7h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M9.7 14.3h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M14.3 14.3h.01", strokeWidth: 2.4 }, "cut"],
    ],

    yarn: [
        ["circle", { cx: 11, cy: 11, r: 8.5 }, "fill"],
        ["path", { d: "M4 8c5-1 10 2 12 9.5" }, "cut"],
        ["path", { d: "M8.5 3.5c5 1 9 4.5 10.5 9" }, "cut"],
        ["path", { d: "M3 13.5c4-1 8 1 9.5 5.5" }, "cut"],
        ["path", { d: "M17 17.5c2 3 3.5 4 5 3.5" }],
    ],

    earrings: [
        ["path", { d: "M5.5 7.5V5a2 2 0 0 1 3-1.7" }],
        ["path", { d: "M15.5 7.5V5a2 2 0 0 1 3-1.7" }],
        ["path", { d: "M5.5 7.5 9 13.5l-3.5 6-3.5-6z" }, "fill"],
        ["path", { d: "M15.5 7.5l3.5 6-3.5 6-3.5-6z" }, "fill"],
    ],

    bracelet: [
        ["circle", { cx: 12, cy: 11.5, r: 8.5 }],
        ["path", { d: "M5 17h.01", strokeWidth: 2.4 }],
        ["path", { d: "M8 19.8h.01", strokeWidth: 2.4 }],
        ["path", { d: "M12 20.7h.01", strokeWidth: 2.4 }],
        ["path", { d: "M16 19.8h.01", strokeWidth: 2.4 }],
        ["path", { d: "M19 17h.01", strokeWidth: 2.4 }],
    ],

    "fanny-pack": [
        ["path", { d: "M5 9.5h14l1.5 5a5 5 0 0 1-5 6h-7a5 5 0 0 1-5-6z" }, "fill"],
        ["path", { d: "M5 9.5C3.5 8.5 2.5 7 2.5 5" }],
        ["path", { d: "M19 9.5c1.5-1 2.5-2.5 2.5-4.5" }],
        ["path", { d: "M8 13.5h8" }, "cut"],
    ],

    monocle: [
        ["circle", { cx: 12, cy: 9, r: 6 }],
        ["path", { d: "M18 9c1.5 4 0 7-1 9s0 3.5 2 3.5" }],
        ["path", { d: "M9.5 8.5 12 6.5" }, "cut"],
    ],

    mustache: [
        ["path", { d: "M12 9.5c1.5-2 5-2 6.5.500s2.5 2.5 4 1.5c-.5 4-4 5.5-7 5-2-.3-3-1.5-3.5-2.5-.5 1-1.5 2.2-3.5 2.5-3 .5-6.5-1-7-5 1.5 1 2.5 1 4-1.5S10.5 7.5 12 9.5z" }, "fill"],
    ],

    lipstick: [
        ["path", { d: "M9 9.5V5l5.5-2.5V9.5z" }, "fill"],
        ["rect", { x: 7.5, y: 9.5, width: 9, height: 5, rx: 0.5 }, "fill"],
        ["rect", { x: 6.5, y: 14.5, width: 11, height: 7, rx: 1 }, "fill"],
    ],

    "nail-polish": [
        ["rect", { x: 9, y: 2.5, width: 6, height: 8.5, rx: 1.5 }, "fill"],
        ["path", { d: "M7.5 11h9a2.5 2.5 0 0 1 2.5 2.5v6a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-6A2.5 2.5 0 0 1 7.5 11z" }, "fill"],
        ["path", { d: "M5 16h14" }, "cut"],
    ],

    perfume: [
        ["rect", { x: 4.5, y: 10, width: 15, height: 11.5, rx: 2.5 }, "fill"],
        ["rect", { x: 9, y: 6.5, width: 6, height: 3.5 }, "fill"],
        ["path", { d: "M10 6.5V3h4v3.5" }],
        ["path", { d: "M18 3.5v.01", strokeWidth: 2 }],
        ["path", { d: "M21 2.5v.01", strokeWidth: 2 }],
        ["path", { d: "M21 5v.01", strokeWidth: 2 }],
        ["path", { d: "M4.5 15.5h15" }, "cut"],
    ],

    "makeup-brush": [
        ["path", { d: "M9 9C6.5 7 7 4 9 2.5c3 .5 5 0 6 0 2 1.5 2.5 4.5 0 6.5z" }, "fill"],
        ["path", { d: "M9.5 9h5v3.5h-5z" }, "fill"],
        ["path", { d: "M12 12.5V21.5" }],
    ],

    "hair-bow": [
        ["path", { d: "M10 9.5C7 6 4 5 2.5 6v11c1.5 1 4.5 0 7.5-3.5z" }, "fill"],
        ["path", { d: "M14 9.5C17 6 20 5 21.5 6v11c-1.5 1-4.5 0-7.5-3.5z" }, "fill"],
        ["rect", { x: 9.5, y: 8.5, width: 5, height: 6, rx: 1.5 }, "fill"],
    ],
});

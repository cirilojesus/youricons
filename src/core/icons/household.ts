import { defineIcons } from "./types.ts";

export const household = defineIcons({
    sofa: [
        ["path", { d: "M5 10.5V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v2.5" }],
        ["path", { d: "M5 10.5a2 2 0 0 0-3 1.7V17a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-4.8a2 2 0 0 0-3-1.7V14H5z" }, "fill"],
        ["path", { d: "M5.5 18v2" }],
        ["path", { d: "M18.5 18v2" }],
    ],

    armchair: [
        ["path", { d: "M6 10.5V7a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v3.5" }],
        ["path", { d: "M6 10.5a2 2 0 0 0-3 1.7V17a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-4.8a2 2 0 0 0-3-1.7V14H6z" }, "fill"],
        ["path", { d: "M6 18v2" }],
        ["path", { d: "M18 18v2" }],
    ],

    bed: [
        ["path", { d: "M3 19V6" }],
        ["path", { d: "M3 15h18v4" }],
        ["path", { d: "M3 11h14a4 4 0 0 1 4 4" }],
        ["path", { d: "M7 11V9" }],
    ],

    lamp: [
        ["path", { d: "M8 3h8l3 8H5z" }, "fill"],
        ["path", { d: "M12 11v8" }],
        ["path", { d: "M8 21h8" }],
    ],

    door: [
        ["path", { d: "M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17" }, "fill"],
        ["path", { d: "M3 21h18" }],
        ["path", { d: "M15 12.5h.01", strokeWidth: 2.5 }, "cut"],
    ],

    bath: [
        ["path", { d: "M2.5 12h19" }],
        ["path", { d: "M4 12v3.5a4.5 4.5 0 0 0 4.5 4.5h7a4.5 4.5 0 0 0 4.5-4.5V12" }],
        ["path", { d: "M6 12V5.5a2.5 2.5 0 0 1 4.8-1" }],
        ["path", { d: "M7 20l-1 1.5" }],
        ["path", { d: "M17 20l1 1.5" }],
    ],

    shower: [
        ["path", { d: "M4 21V7a4 4 0 0 1 7.5-2" }],
        ["path", { d: "M9 7.5a4 4 0 0 1 7 0z" }, "fill"],
        ["path", { d: "M10 12h.01", strokeWidth: 2.5 }],
        ["path", { d: "M12.5 11h.01", strokeWidth: 2.5 }],
        ["path", { d: "M15 12h.01", strokeWidth: 2.5 }],
        ["path", { d: "M11 15h.01", strokeWidth: 2.5 }],
        ["path", { d: "M14 15h.01", strokeWidth: 2.5 }],
        ["path", { d: "M12.5 18h.01", strokeWidth: 2.5 }],
    ],

    refrigerator: [
        ["rect", { x: 5, y: 2.5, width: 14, height: 19, rx: 2 }, "fill"],
        ["path", { d: "M5 10h14" }, "cut"],
        ["path", { d: "M9 6v1.5" }, "cut"],
        ["path", { d: "M9 13v3" }, "cut"],
    ],

    "washing-machine": [
        ["rect", { x: 4, y: 2.5, width: 16, height: 19, rx: 2 }, "fill"],
        ["path", { d: "M4 7h16" }, "cut"],
        ["path", { d: "M7.5 4.75h.01" }, "cut"],
        ["path", { d: "M10.5 4.75h.01" }, "cut"],
        ["circle", { cx: 12, cy: 14, r: 4.5 }, "cut"],
    ],

    "plant-pot": [
        ["path", { d: "M6 14h12l-1.5 7.5h-9z" }, "fill"],
        ["path", { d: "M12 14V9" }, "cut"],
        ["path", { d: "M12 9C12 6 10 4 6.5 4c0 3 2 5 5.5 5z" }, "fill"],
        ["path", { d: "M12 10.5c0-2.5 1.7-4.5 5-4.5 0 2.5-1.7 4.5-5 4.5z" }, "fill"],
    ],

    broom: [
        ["path", { d: "M20.5 3.5 12 12" }],
        ["path", { d: "M12.5 11.5a3 3 0 0 0-4.2 0L6.5 13.3 10.7 17.5l1.8-1.8a3 3 0 0 0 0-4.2z" }, "fill"],
        ["path", { d: "M6.5 13.3c-1.5 1.5-3 2-4 2 0 3 2 5.5 5.5 6.2 0-1.5.8-2.8 2.7-4" }],
    ],

    toilet: [
        ["path", { d: "M5 3h5a1 1 0 0 1 1 1v7H4V4a1 1 0 0 1 1-1z" }, "fill"],
        ["path", { d: "M4 11h16a1 1 0 0 1 1 1 7 7 0 0 1-5 6.7V21.5H8v-2.8A7 7 0 0 1 3 12a1 1 0 0 1 1-1z" }, "fill"],
    ],

    sink: [
        ["path", { d: "M3 12h18v1a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6z" }, "fill"],
        ["path", { d: "M10 12V5.5a3 3 0 0 1 6 0V7" }],
        ["path", { d: "M12 19v2.5" }],
        ["path", { d: "M6.5 8.5h1" }],
    ],

    "desk-lamp": [
        ["path", { d: "M5 21.5h9" }],
        ["path", { d: "M9.5 21.5 6.5 14l5.5-5.5" }],
        ["path", { d: "M11 5 14.5 2.5l6 6L18 12z" }, "fill"],
        ["path", { d: "M15 11.5a2.5 2.5 0 0 0 3.5 3.5" }],
    ],

    "pendant-lamp": [
        ["path", { d: "M12 2v5" }],
        ["path", { d: "M4.5 15a7.5 7.5 0 0 1 15 0z" }, "fill"],
        ["path", { d: "M9.5 15a2.5 2.5 0 0 0 5 0" }],
        ["path", { d: "M12 20.5V22" }],
        ["path", { d: "M6 19.5 5 20.5" }],
        ["path", { d: "M18 19.5l1 1" }],
    ],

    fan: [
        ["circle", { cx: 12, cy: 10, r: 7.5 }, "fill"],
        ["path", { d: "M12 10h.01" }, "cut"],
        ["path", { d: "M12,8c0,-2 1,-3.5 3,-3.5c0.5,1.5 -0.5,3 -3,3.5z" }, "cut"],
        ["path", { d: "M13.732,11c1.732,1 2.531,2.616 1.531,4.348c-1.549,-0.317 -2.348,-1.933 -1.531,-4.348z" }, "cut"],
        ["path", { d: "M10.268,11c-1.732,1 -3.531,0.884 -4.531,-0.848c1.049,-1.183 2.848,-1.067 4.531,0.848z" }, "cut"],
        ["path", { d: "M12 17.5v3" }],
        ["path", { d: "M8 21.5h8" }],
    ],

    "air-conditioner": [
        ["rect", { x: 2, y: 3.5, width: 20, height: 10, rx: 2 }, "fill"],
        ["path", { d: "M5.5 10h13" }, "cut"],
        ["path", { d: "M17.5 6.75h.01" }, "cut"],
        ["path", { d: "M8 16.5c0 1.5-1 2-1 3.5" }],
        ["path", { d: "M12 16.5c0 1.5-1 2-1 3.5" }],
        ["path", { d: "M16 16.5c0 1.5-1 2-1 3.5" }],
    ],

    iron: [
        ["path", { d: "M2.5 18 5.5 12a3 3 0 0 1 2.7-1.5H19a2 2 0 0 1 2 2V18z" }, "fill"],
        ["path", { d: "M10 10.5V7.5a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1V10.5" }],
        ["path", { d: "M2.5 21h18.5" }],
    ],

    vacuum: [
        ["path", { d: "M2.5 21.5h5" }],
        ["path", { d: "M5 21.5 9 5" }],
        ["path", { d: "M9 5c4-2 8.5-1 8.5 6" }],
        ["path", { d: "M12 21.5V15a4 4 0 0 1 4-4h2a3.5 3.5 0 0 1 3.5 3.5v7z" }, "fill"],
        ["path", { d: "M16.5 17.5h.01" }, "cut"],
    ],

    bucket: [
        ["path", { d: "M4.5 9h15l-1.6 11.2a1.5 1.5 0 0 1-1.5 1.3H7.6a1.5 1.5 0 0 1-1.5-1.3z" }, "fill"],
        ["path", { d: "M3 9h18" }, "cut"],
        ["path", { d: "M5.5 9c0-4 3-6.5 6.5-6.5s6.5 2.5 6.5 6.5" }],
    ],

    window: [
        ["rect", { x: 4, y: 2.5, width: 16, height: 17, rx: 1.5 }, "fill"],
        ["path", { d: "M12 2.5v17" }, "cut"],
        ["path", { d: "M4 11h16" }, "cut"],
        ["path", { d: "M2.5 21.5h19" }],
    ],

    "door-open": [
        ["path", { d: "M14.5 3H18a1 1 0 0 1 1 1v17.5" }],
        ["path", { d: "M5 21.5V4.2a1 1 0 0 1 1.2-1L13 4.6V20z" }, "fill"],
        ["path", { d: "M2.5 21.5h19" }],
        ["path", { d: "M10.5 12.5h.01" }, "cut"],
    ],

    "skeleton-key": [
        ["circle", { cx: 6, cy: 12, r: 3.5 }, "fill"],
        ["path", { d: "M9.5 12H21.5" }],
        ["path", { d: "M17 12v3.5" }],
        ["path", { d: "M20.5 12v3" }],
    ],

    mirror: [
        ["path", { d: "M18 9.5A6 7.5 0 1 1 6 9.5A6 7.5 0 1 1 18 9.5Z" }, "fill"],
        ["path", { d: "M12 17v4.5" }],
        ["path", { d: "M8 21.5h8" }],
        ["path", { d: "M9 8a3 3 0 0 1 2-3" }, "cut"],
    ],

    shelf: [
        ["path", { d: "M4 2.5v19" }],
        ["path", { d: "M20 2.5v19" }],
        ["path", { d: "M4 11h16" }],
        ["path", { d: "M4 19h16" }],
        ["path", { d: "M7.5 11V6" }],
        ["path", { d: "M10.5 11V6" }],
        ["path", { d: "M13 11l1.5-5" }],
        ["path", { d: "M8 19v-3.5h4.5V19" }],
        ["path", { d: "M16 19v-2" }],
    ],

    wardrobe: [
        ["rect", { x: 4, y: 2.5, width: 16, height: 17, rx: 2 }, "fill"],
        ["path", { d: "M12 2.5v17" }, "cut"],
        ["path", { d: "M10 9.5v2.5" }, "cut"],
        ["path", { d: "M14 9.5v2.5" }, "cut"],
        ["path", { d: "M6.5 19.5v2" }],
        ["path", { d: "M17.5 19.5v2" }],
    ],

    chair: [
        ["rect", { x: 6.5, y: 2.5, width: 11, height: 8.5, rx: 2 }, "fill"],
        ["rect", { x: 5, y: 13.5, width: 14, height: 3.5, rx: 1 }, "fill"],
        ["path", { d: "M8 11v2.5" }],
        ["path", { d: "M16 11v2.5" }],
        ["path", { d: "M6.5 17v4.5" }],
        ["path", { d: "M17.5 17v4.5" }],
    ],

    "dining-table": [
        ["path", { d: "M2.5 8.5h19" }],
        ["path", { d: "M5 8.5V20" }],
        ["path", { d: "M19 8.5V20" }],
        ["path", { d: "M5 13h14" }],
    ],

    "power-outlet": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 4 }, "fill"],
        ["circle", { cx: 12, cy: 12, r: 5.5 }, "cut"],
        ["path", { d: "M10 12h.01" }, "cut"],
        ["path", { d: "M14 12h.01" }, "cut"],
    ],

    radiator: [
        ["rect", { x: 3, y: 5, width: 18, height: 13, rx: 2 }, "fill"],
        ["path", { d: "M7.5 5v13" }, "cut"],
        ["path", { d: "M12 5v13" }, "cut"],
        ["path", { d: "M16.5 5v13" }, "cut"],
        ["path", { d: "M5.5 18v2.5" }],
        ["path", { d: "M18.5 18v2.5" }],
    ],

    "laundry-basket": [
        ["path", { d: "M3.5 10h17l-2 10.5a1.5 1.5 0 0 1-1.5 1H7a1.5 1.5 0 0 1-1.5-1z" }, "fill"],
        ["path", { d: "M5 14.5h14" }, "cut"],
        ["path", { d: "M9 14.5v7" }, "cut"],
        ["path", { d: "M15 14.5v7" }, "cut"],
        ["path", { d: "M7 10c.5-3 3-4.5 5.5-3.5S16 7 17.5 5" }],
    ],

    vase: [
        ["path", { d: "M9 2.5h6" }],
        ["path", { d: "M10 2.5v3C10 7 5.5 9 5.5 14a7.5 7.5 0 0 0 2.5 7.5h8a7.5 7.5 0 0 0 2.5-7.5C18.5 9 14 7 14 5.5v-3" }],
    ],

    curtains: [
        ["path", { d: "M2.5 3.5h19" }],
        ["path", { d: "M4 3.5h7c0 6-2.5 10-7 11z" }, "fill"],
        ["path", { d: "M20 3.5h-7c0 6 2.5 10 7 11z" }, "fill"],
        ["path", { d: "M4 14.5v7h3.5v-8" }],
        ["path", { d: "M20 14.5v7h-3.5v-8" }],
    ],

    blinds: [
        ["path", { d: "M2.5 3.5h19" }],
        ["path", { d: "M4.5 3.5h15v13h-15z" }, "fill"],
        ["path", { d: "M4.5 7.5h15" }, "cut"],
        ["path", { d: "M4.5 12h15" }, "cut"],
        ["path", { d: "M12 16.5v3" }],
        ["path", { d: "M12 21h.01", strokeWidth: 2.4 }],
    ],

    rug: [
        ["rect", { x: 4, y: 5, width: 16, height: 14 }, "fill"],
        ["rect", { x: 8, y: 9, width: 8, height: 6, rx: 0.5 }, "cut"],
        ["path", { d: "M6.5 2v1" }],
        ["path", { d: "M12 2v1" }],
        ["path", { d: "M17.5 2v1" }],
        ["path", { d: "M6.5 21v1" }],
        ["path", { d: "M12 21v1" }],
        ["path", { d: "M17.5 21v1" }],
    ],

    fireplace: [
        ["path", { d: "M3 4h18v4h-1.5v13h-15V8H3z" }, "fill"],
        ["path", { d: "M8 21v-7a4 4 0 0 1 8 0v7z" }, "cut"],
        ["path", { d: "M3.5 8h17" }, "cut"],
    ],

    "sewing-machine": [
        ["path", { d: "M3 17h18v4H3z" }, "fill"],
        ["path", { d: "M5 5h12a4 4 0 0 1 4 4v8h-4.5v-6.5H10V13H5z" }, "fill"],
        ["path", { d: "M7.5 13v2.5" }],
        ["path", { d: "M17.5 5V3" }],
        ["path", { d: "M17.5 8.5h.01", strokeWidth: 2.4 }, "cut"],
    ],

    clothesline: [
        ["path", { d: "M2 5c6 2.5 14 2.5 20 0" }],
        ["path", { d: "M5 6.5h5.5V15H5z" }, "fill"],
        ["path", { d: "M13.5 7h5.5l-.5 11h-4.5z" }, "fill"],
        ["path", { d: "M7.7 5v3" }],
        ["path", { d: "M16.2 5v3" }],
    ],

    clothespin: [
        ["path", { d: "M8 2.5h3.5V21.5H8L6 14l1.5-3z" }, "fill"],
        ["path", { d: "M16 2.5h-3.5V21.5H16L18 14l-1.5-3z" }, "fill"],
        ["path", { d: "M7.5 9h9" }, "cut"],
    ],

    detergent: [
        ["path", { d: "M5 8.5h9l4.5 4v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" }, "fill"],
        ["path", { d: "M7 8.5V4h5v4.5" }, "fill"],
        ["path", { d: "M14 10.5h2.5a3 3 0 0 1 3 3V16" }],
        ["circle", { cx: 11, cy: 15.5, r: 2.2 }, "cut"],
    ],

    sponge: [
        ["path", { d: "M3 9h18v6H3z" }, "fill"],
        ["path", { d: "M3 15v3a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3" }],
        ["path", { d: "M7 12h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M11.5 11.3h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M16.5 12.3h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M8 5.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M13 4h.01", strokeWidth: 2.4 }],
    ],

    "spray-bottle": [
        ["path", { d: "M7.5 10.5h7.5l2 4v5a2 2 0 0 1-2 2H8.5a2 2 0 0 1-2-2v-6z" }, "fill"],
        ["path", { d: "M7 3.5h8V7h-3v3.5H8.5V7L7 6z" }, "fill"],
        ["path", { d: "M15 5h2" }],
        ["path", { d: "M20 3v.01" }],
        ["path", { d: "M20 5.2v.01" }],
        ["path", { d: "M20 7.4v.01" }],
        ["path", { d: "M12 7c1.5 0 2.5.5 3 2" }],
    ],

    mop: [
        ["path", { d: "M12 2.5V12" }],
        ["path", { d: "M8 12h8v3H8z" }, "fill"],
        ["path", { d: "M8 15c0 3-1.5 4-2.5 6.5" }],
        ["path", { d: "M12 15v6.5" }],
        ["path", { d: "M16 15c0 3 1.5 4 2.5 6.5" }],
        ["path", { d: "M10 15v6" }],
        ["path", { d: "M14 15v6" }],
    ],

    dustpan: [
        ["path", { d: "M4 12h16l-1.5 8a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 20z" }, "fill"],
        ["path", { d: "M10 12V4.5a2 2 0 0 1 4 0V12" }, "fill"],
        ["path", { d: "M8 16.5h8" }, "cut"],
    ],

    plunger: [
        ["path", { d: "M12 2.5V11" }],
        ["path", { d: "M5.5 18.5a6.5 7.5 0 0 1 13 0z" }, "fill"],
        ["path", { d: "M4.5 21.5h15" }],
    ],

    "toilet-paper": [
        ["path", { d: "M12.5 8A4.5 5.5 0 1 1 3.5 8A4.5 5.5 0 1 1 12.5 8Z" }, "fill"],
        ["path", { d: "M8 2.5h8c2.5 0 4.5 2.5 4.5 5.5v13.5h-9V13" }],
        ["path", { d: "M8 8h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M15 16h.01" }],
        ["path", { d: "M17.5 16h.01" }],
    ],

    toothbrush: [
        ["path", { d: "M3.5 20.5 15 9" }],
        ["path", { d: "M14.5 9.5l5-5a2 2 0 0 1 0 5l-2.5 2.5z" }, "fill"],
        ["path", { d: "M10.5 7.5l2 2" }],
        ["path", { d: "M12.7 5.3l2 2" }],
        ["path", { d: "M14.9 3.1l2 2" }],
    ],

    toothpaste: [
        ["path", { d: "M4 3h16l-3 13H7z" }, "fill"],
        ["rect", { x: 8.5, y: 16, width: 7, height: 5.5, rx: 1 }, "fill"],
        ["path", { d: "M6 7.5h12" }, "cut"],
        ["path", { d: "M9 11.5h6" }, "cut"],
    ],

    soap: [
        ["rect", { x: 2.5, y: 11, width: 19, height: 9.5, rx: 4 }, "fill"],
        ["path", { d: "M8 15.7h8" }, "cut"],
        ["circle", { cx: 8, cy: 5.5, r: 2 }],
        ["circle", { cx: 14.5, cy: 6.5, r: 1.5 }],
        ["path", { d: "M12 3h.01", strokeWidth: 2.4 }],
    ],

    shampoo: [
        ["rect", { x: 6, y: 9, width: 12, height: 12.5, rx: 2 }, "fill"],
        ["path", { d: "M9.5 9V6h5v3" }, "fill"],
        ["path", { d: "M12 6V3h5" }],
        ["path", { d: "M6 13h12" }, "cut"],
        ["path", { d: "M6 17.5h12" }, "cut"],
    ],

    "hair-dryer": [
        ["path", { d: "M3 4.5 13 3a5.5 5.5 0 0 1 0 11L3 12.5z" }, "fill"],
        ["path", { d: "M11 14l1 7.5h4L15.5 13" }, "fill"],
        ["circle", { cx: 13, cy: 8.5, r: 1.8 }, "cut"],
    ],

    comb: [
        ["path", { d: "M2.5 6h19v5h-19z" }, "fill"],
        ["path", { d: "M4 11v7" }],
        ["path", { d: "M7.2 11v7" }],
        ["path", { d: "M10.4 11v7" }],
        ["path", { d: "M13.6 11v7" }],
        ["path", { d: "M16.8 11v7" }],
        ["path", { d: "M20 11v7" }],
    ],

    razor: [
        ["rect", { x: 5, y: 3, width: 14, height: 5.5, rx: 1.5 }, "fill"],
        ["path", { d: "M8 5.7h8" }, "cut"],
        ["path", { d: "M12 8.5v3" }],
        ["rect", { x: 10, y: 11.5, width: 4, height: 10, rx: 2 }, "fill"],
    ],

    towel: [
        ["path", { d: "M2.5 4.5h19" }],
        ["path", { d: "M6 4.5h12v16H6z" }, "fill"],
        ["path", { d: "M6 14h12" }, "cut"],
        ["path", { d: "M6 17h12" }, "cut"],
    ],

    faucet: [
        ["path", { d: "M9 9h6v3h1.5A4.5 4.5 0 0 1 21 16.5V18h-5v-1H3v-5h6z" }, "fill"],
        ["path", { d: "M12 9V5" }],
        ["path", { d: "M8 4h8" }],
        ["path", { d: "M18.5 21v.01" }],
    ],

    "light-switch": [
        ["rect", { x: 5, y: 2.5, width: 14, height: 19, rx: 2.5 }, "fill"],
        ["rect", { x: 9.5, y: 7.5, width: 5, height: 9, rx: 1 }, "cut"],
        ["path", { d: "M9.5 12h5" }, "cut"],
    ],

    doorbell: [
        ["rect", { x: 6.5, y: 2.5, width: 11, height: 19, rx: 3 }, "fill"],
        ["circle", { cx: 12, cy: 14.5, r: 2.5 }, "cut"],
        ["path", { d: "M12 7h.01", strokeWidth: 2.4 }, "cut"],
    ],

    bookshelf: [
        ["rect", { x: 3.5, y: 2.5, width: 17, height: 19, rx: 1 }, "fill"],
        ["path", { d: "M3.5 12h17" }, "cut"],
        ["path", { d: "M7.5 6v6" }, "cut"],
        ["path", { d: "M11 5v7" }, "cut"],
        ["path", { d: "M14.5 12l2.5-6" }, "cut"],
        ["path", { d: "M8 21.5v-5.5" }, "cut"],
        ["path", { d: "M12 16v5.5" }, "cut"],
        ["path", { d: "M16 15v6.5" }, "cut"],
    ],

    nightstand: [
        ["rect", { x: 3.5, y: 5, width: 17, height: 13.5, rx: 1.5 }, "fill"],
        ["path", { d: "M3.5 11.7h17" }, "cut"],
        ["path", { d: "M11 8.3h2" }, "cut"],
        ["path", { d: "M11 15h2" }, "cut"],
        ["path", { d: "M6 18.5v3" }],
        ["path", { d: "M18 18.5v3" }],
    ],

    dresser: [
        ["rect", { x: 2.5, y: 4, width: 19, height: 14.5, rx: 1.5 }, "fill"],
        ["path", { d: "M2.5 8.8h19" }, "cut"],
        ["path", { d: "M2.5 13.7h19" }, "cut"],
        ["path", { d: "M12 4v14.5" }, "cut"],
        ["path", { d: "M5.5 18.5v3" }],
        ["path", { d: "M18.5 18.5v3" }],
    ],

    "bunk-bed": [
        ["path", { d: "M3.5 2.5v19" }],
        ["path", { d: "M20.5 2.5v19" }],
        ["path", { d: "M3.5 7h17v3.5h-17z" }, "fill"],
        ["path", { d: "M3.5 15h17v3.5h-17z" }, "fill"],
        ["path", { d: "M13 7V4.5h7.5" }],
        ["path", { d: "M13 15v-2.5h7.5" }],
    ],

    crib: [
        ["path", { d: "M3 5v16.5" }],
        ["path", { d: "M21 5v16.5" }],
        ["path", { d: "M3 7.5h18" }],
        ["path", { d: "M3 15h18v3.5H3z" }, "fill"],
        ["path", { d: "M7.5 7.5V15" }],
        ["path", { d: "M12 7.5V15" }],
        ["path", { d: "M16.5 7.5V15" }],
    ],

    pillow: [
        ["path", { d: "M4 5c5 1.5 11 1.5 16 0 1.5 0 2 1 1.5 2.5-1 3-1 6 0 9 .5 1.5 0 2.5-1.5 2.5-5-1.5-11-1.5-16 0-1.5 0-2-1-1.5-2.5 1-3 1-6 0-9C2 6 2.5 5 4 5z" }, "fill"],
        ["path", { d: "M7 9.5c1.5 1 2 1.5 2 3" }, "cut"],
    ],

    "picture-frame": [
        ["path", { d: "M8 6l4-3.5L16 6" }],
        ["rect", { x: 2.5, y: 6, width: 19, height: 15.5, rx: 1.5 }, "fill"],
        ["path", { d: "M6.5 17.5l3.5-4.5 3 3 2-2 2.5 3.5" }, "cut"],
        ["path", { d: "M15.5 10.5h.01", strokeWidth: 2.4 }, "cut"],
    ],

    stool: [
        ["rect", { x: 5, y: 4, width: 14, height: 3.5, rx: 1.5 }, "fill"],
        ["path", { d: "M7.5 7.5 5.5 21.5" }],
        ["path", { d: "M16.5 7.5l2 14" }],
        ["path", { d: "M6.5 15h11" }],
    ],

    "recycling-bin": [
        ["path", { d: "M5 8h14l-1.3 12a1.7 1.7 0 0 1-1.7 1.5H8A1.7 1.7 0 0 1 6.3 20z" }, "fill"],
        ["path", { d: "M3 8h18" }],
        ["path", { d: "M8 8V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3" }],
        ["path", { d: "M14.72 13.68a2.89 2.89 0 0 0-5.185-.425" }, "cut"],
        ["path", { d: "M9.28 11.47v1.955h1.955" }, "cut"],
        ["path", { d: "M9.28 15.72a2.89 2.89 0 0 0 5.185.425" }, "cut"],
        ["path", { d: "M14.72 17.93v-1.955h-1.955" }, "cut"],
    ],

    "trash-bin": [
        ["path", { d: "M5.5 7.5h13V19a2.5 2.5 0 0 1-2.5 2.5H8A2.5 2.5 0 0 1 5.5 19z" }, "fill"],
        ["path", { d: "M3.5 7.5a8.5 5 0 0 1 17 0z" }, "fill"],
        ["path", { d: "M10 11.5v6" }, "cut"],
        ["path", { d: "M14 11.5v6" }, "cut"],
    ],

    dishwasher: [
        ["rect", { x: 3.5, y: 2.5, width: 17, height: 19, rx: 2 }, "fill"],
        ["path", { d: "M3.5 7.5h17" }, "cut"],
        ["path", { d: "M7 5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M13 5h4" }, "cut"],
        ["circle", { cx: 12, cy: 14.5, r: 3.5 }, "cut"],
        ["path", { d: "M12 14.5h.01", strokeWidth: 2.4 }, "cut"],
    ],

    "water-heater": [
        ["rect", { x: 5, y: 2.5, width: 14, height: 15.5, rx: 3 }, "fill"],
        ["circle", { cx: 12, cy: 10, r: 2.8 }, "cut"],
        ["path", { d: "M12 10l1-1" }, "cut"],
        ["path", { d: "M9 18v3.5" }],
        ["path", { d: "M15 18v3.5" }],
    ],

    thermostat: [
        ["circle", { cx: 12, cy: 12, r: 9.5 }, "fill"],
        ["path", { d: "M8 16a5.5 5.5 0 1 1 8 0" }, "cut"],
        ["path", { d: "M12 12l2-2.5" }, "cut"],
        ["path", { d: "M12 17.5h.01", strokeWidth: 2.4 }, "cut"],
    ],

    "smoke-detector": [
        ["path", { d: "M3 4h18v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z" }, "fill"],
        ["path", { d: "M8.5 7.5h7" }, "cut"],
        ["path", { d: "M9 14c-1.5 1.7 1.5 3.3 0 5" }],
        ["path", { d: "M15 14c-1.5 1.7 1.5 3.3 0 5" }],
        ["path", { d: "M12 16c-1.5 1.7 1.5 3.3 0 5" }],
    ],

    "floor-lamp": [
        ["path", { d: "M8.5 2.5h7L18.5 9h-13z" }, "fill"],
        ["path", { d: "M12 9v12" }],
        ["path", { d: "M8 21.5h8" }],
    ],

    "ceiling-fan": [
        ["path", { d: "M12 2.5V9" }],
        ["circle", { cx: 12, cy: 11, r: 2 }, "fill"],
        ["path", { d: "M10 11C6.5 8 3 8.5 2 10.5s3 3.5 8 1.5z" }, "fill"],
        ["path", { d: "M14 11c3.5-3 7-2.5 8-.5s-3 3.5-8 1.5z" }, "fill"],
        ["path", { d: "M10.7 12.8c-1.5 4-.5 7.2 1.3 7.2s2.8-3.2 1.3-7.2z" }, "fill"],
    ],

    "coat-rack": [
        ["path", { d: "M12 2.5v19" }],
        ["path", { d: "M7 21.5l5-3 5 3" }],
        ["path", { d: "M12 9C8 9 6 7.5 6 4.5" }],
        ["path", { d: "M12 9c4 0 6-1.5 6-4.5" }],
        ["path", { d: "M12 13.5c-3 0-4.5-1-4.5-3" }],
        ["path", { d: "M12 13.5c3 0 4.5-1 4.5-3" }],
    ],

    stairs: [
        ["path", { d: "M2.5 20h4.75v-4H12v-4h4.75V8h4.75V4" }],
    ],

    elevator: [
        ["rect", { x: 3.5, y: 2.5, width: 17, height: 19, rx: 2 }, "fill"],
        ["path", { d: "M12 2.5v19" }, "cut"],
        ["path", { d: "M6 13.5l2-2.5 2 2.5z", strokeWidth: 1.5 }, "cut"],
        ["path", { d: "M14 11l2 2.5 2-2.5z", strokeWidth: 1.5 }, "cut"],
    ],

    escalator: [
        ["path", { d: "M2.5 17h4L16 7h5.5v4H18L8.5 21h-6z" }, "fill"],
        ["circle", { cx: 9, cy: 5.5, r: 2 }],
        ["path", { d: "M9 10v1.5" }],
    ],

    fence: [
        ["path", { d: "M4 21.5V7l2-2.5L8 7v14.5z" }, "fill"],
        ["path", { d: "M16 21.5V7l2-2.5L20 7v14.5z" }, "fill"],
        ["path", { d: "M10 21.5V7l2-2.5L14 7v14.5z" }, "fill"],
        ["path", { d: "M2 11h2" }],
        ["path", { d: "M8 11h2" }],
        ["path", { d: "M14 11h2" }],
        ["path", { d: "M20 11h2" }],
        ["path", { d: "M2 17h2" }],
        ["path", { d: "M8 17h2" }],
        ["path", { d: "M14 17h2" }],
        ["path", { d: "M20 17h2" }],
    ],

    "garden-gate": [
        ["path", { d: "M3 21.5V4" }],
        ["path", { d: "M21 21.5V4" }],
        ["path", { d: "M3 9c3-4 15-4 18 0" }],
        ["path", { d: "M3 18h18" }],
        ["path", { d: "M7.5 6.8V18" }],
        ["path", { d: "M12 6v12" }],
        ["path", { d: "M16.5 6.8V18" }],
    ],

    "garden-hose": [
        ["circle", { cx: 10, cy: 13, r: 7.5 }],
        ["circle", { cx: 10, cy: 13, r: 3.5 }],
        ["path", { d: "M17.5 13V6.5a3 3 0 0 1 3-3h1" }],
        ["path", { d: "M21.5 2v3" }],
    ],

    "watering-can": [
        ["path", { d: "M7 9h11v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z" }, "fill"],
        ["path", { d: "M7 14 3.5 7.5" }],
        ["path", { d: "M2 8.5l3-2" }],
        ["path", { d: "M9.5 9V7a4 4 0 0 1 4-4c5 0 7.5 3 7.5 7 0 3-1.5 4.5-3 5" }],
    ],

    "lawn-mower": [
        ["path", { d: "M9 12h9a3 3 0 0 1 3 3v2H7v-3a2 2 0 0 1 2-2z" }, "fill"],
        ["circle", { cx: 9, cy: 19, r: 2.3 }],
        ["circle", { cx: 18.5, cy: 19, r: 2.3 }],
        ["path", { d: "M8 12.5 3.5 4H2" }],
        ["path", { d: "M12 12V9h4v3" }, "fill"],
    ],

    "moving-boxes": [
        ["rect", { x: 2.5, y: 12, width: 10, height: 9.5, rx: 1 }, "fill"],
        ["rect", { x: 12.5, y: 12, width: 9, height: 9.5, rx: 1 }, "fill"],
        ["rect", { x: 6.5, y: 2.5, width: 10, height: 9.5, rx: 1 }, "fill"],
        ["path", { d: "M7.5 12v3" }, "cut"],
        ["path", { d: "M17 12v3" }, "cut"],
        ["path", { d: "M11.5 2.5v3" }, "cut"],
    ],

    "air-purifier": [
        ["rect", { x: 5.5, y: 2.5, width: 13, height: 19, rx: 3 }, "fill"],
        ["path", { d: "M9 7h6" }, "cut"],
        ["path", { d: "M9 10h6" }, "cut"],
        ["circle", { cx: 12, cy: 16, r: 2 }, "cut"],
    ],

    humidifier: [
        ["path", { d: "M6 12h12l1.5 7a2 2 0 0 1-2 2.5h-11a2 2 0 0 1-2-2.5z" }, "fill"],
        ["path", { d: "M12 17h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M9 9C7.5 7 10.5 5 9 3" }],
        ["path", { d: "M15 9c-1.5-2 1.5-4 0-6" }],
    ],

    "floor-plan": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 1 }, "fill"],
        ["path", { d: "M3 11.5h5.5" }, "cut"],
        ["path", { d: "M12 3v8.5h3" }, "cut"],
        ["path", { d: "M18.5 11.5H21" }, "cut"],
        ["path", { d: "M12 15v6" }, "cut"],
    ],
});

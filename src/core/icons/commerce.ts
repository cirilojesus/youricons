import { defineIcons } from "./types.ts";

export const commerce = defineIcons({
    "cart-plus": [
        ["path", { d: "M2 3h3l2.7 12.4a1.5 1.5 0 0 0 1.5 1.1h9.3a1.5 1.5 0 0 0 1.5-1.1L22 7H6" }],
        ["path", { d: "M9.5 20.5h.01", strokeWidth: 3 }],
        ["path", { d: "M18 20.5h.01", strokeWidth: 3 }],
        ["path", { d: "M14 9.5v4.5" }],
        ["path", { d: "M11.75 11.75h4.5" }],
    ],

    "cart-minus": [
        ["path", { d: "M2 3h3l2.7 12.4a1.5 1.5 0 0 0 1.5 1.1h9.3a1.5 1.5 0 0 0 1.5-1.1L22 7H6" }],
        ["path", { d: "M9.5 20.5h.01", strokeWidth: 3 }],
        ["path", { d: "M18 20.5h.01", strokeWidth: 3 }],
        ["path", { d: "M11.5 11.75h5" }],
    ],

    "cart-check": [
        ["path", { d: "M2 3h3l2.7 12.4a1.5 1.5 0 0 0 1.5 1.1h9.3a1.5 1.5 0 0 0 1.5-1.1L22 7H6" }],
        ["path", { d: "M9.5 20.5h.01", strokeWidth: 3 }],
        ["path", { d: "M18 20.5h.01", strokeWidth: 3 }],
        ["path", { d: "M11.25 11.75l1.75 1.75 3.5-3.75" }],
    ],

    "cart-x": [
        ["path", { d: "M2 3h3l2.7 12.4a1.5 1.5 0 0 0 1.5 1.1h9.3a1.5 1.5 0 0 0 1.5-1.1L22 7H6" }],
        ["path", { d: "M9.5 20.5h.01", strokeWidth: 3 }],
        ["path", { d: "M18 20.5h.01", strokeWidth: 3 }],
        ["path", { d: "M12 9.75l4 4" }],
        ["path", { d: "M16 9.75l-4 4" }],
    ],

    "cart-arrow-down": [
        ["path", { d: "M2 3h3l2.7 12.4a1.5 1.5 0 0 0 1.5 1.1h9.3a1.5 1.5 0 0 0 1.5-1.1L22 7H6" }],
        ["path", { d: "M9.5 20.5h.01", strokeWidth: 3 }],
        ["path", { d: "M18 20.5h.01", strokeWidth: 3 }],
        ["path", { d: "M14 9v5" }],
        ["path", { d: "M11.75 11.75 14 14l2.25-2.25" }],
    ],

    "shopping-basket": [
        ["path", { d: "M2.5 9.5h19l-1.6 9.6a2 2 0 0 1-2 1.7H6.1a2 2 0 0 1-2-1.7z" }, "fill"],
        ["path", { d: "M7 9.5l3.5-6" }],
        ["path", { d: "M17 9.5l-3.5-6" }],
        ["path", { d: "M8.5 13v4" }, "cut"],
        ["path", { d: "M12 13v4" }, "cut"],
        ["path", { d: "M15.5 13v4" }, "cut"],
    ],

    "bag-plus": [
        ["path", { d: "M6 2.5 3.5 6v13.5a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2V6L18 2.5z" }, "fill"],
        ["path", { d: "M3.5 6h17" }, "cut"],
        ["path", { d: "M12 10.5v7" }, "cut"],
        ["path", { d: "M8.5 14h7" }, "cut"],
    ],

    "bag-check": [
        ["path", { d: "M6 2.5 3.5 6v13.5a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2V6L18 2.5z" }, "fill"],
        ["path", { d: "M3.5 6h17" }, "cut"],
        ["path", { d: "M8.5 14l2.5 2.5 4.5-5" }, "cut"],
    ],

    "bag-heart": [
        ["path", { d: "M6 2.5 3.5 6v13.5a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2V6L18 2.5z" }, "fill"],
        ["path", { d: "M3.5 6h17" }, "cut"],
        ["path", { d: "M12 18 8.7 14.8a2.1 2.1 0 0 1 3.3-2.6 2.1 2.1 0 0 1 3.3 2.6z" }, "cut"],
    ],

    "tote-bag": [
        ["path", { d: "M4 8.5h16l-1.1 11.6a1.6 1.6 0 0 1-1.6 1.4H6.7a1.6 1.6 0 0 1-1.6-1.4z" }, "fill"],
        ["path", { d: "M8.5 8.5V7a3.5 3.5 0 0 1 7 0v1.5" }],
    ],

    "coin-purse": [
        ["path", { d: "M3.5 11a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2l-1 7.5a3 3 0 0 1-3 2.5h-9a3 3 0 0 1-3-2.5z" }, "fill"],
        ["path", { d: "M10.6 4.5h.01", strokeWidth: 3 }],
        ["path", { d: "M13.4 4.5h.01", strokeWidth: 3 }],
        ["path", { d: "M10.5 5.5 6.5 9" }],
        ["path", { d: "M13.5 5.5l4 3.5" }],
    ],

    "receipt-percent": [
        ["path", { d: "M5 2.5v19l2.33-1.5 2.34 1.5L12 20l2.33 1.5 2.34-1.5L19 21.5v-19l-2.33 1.5-2.34-1.5L12 4 9.67 2.5 7.33 4z" }, "fill"],
        ["path", { d: "M14.5 8.5l-5 7" }, "cut"],
        ["path", { d: "M9.5 9.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M14.5 14.5h.01", strokeWidth: 2.5 }, "cut"],
    ],

    "receipt-dollar": [
        ["path", { d: "M5 2.5v19l2.33-1.5 2.34 1.5L12 20l2.33 1.5 2.34-1.5L19 21.5v-19l-2.33 1.5-2.34-1.5L12 4 9.67 2.5 7.33 4z" }, "fill"],
        ["path", { d: "M12 7.300000000000001v9.4" }, "cut"],
        ["path", { d: "M14.75 8.8h-2.75a1.6 1.6 0 0 0 0 3.2h0a1.6 1.6 0 0 1 0 3.2h-2.75" }, "cut"],
    ],

    "receipt-refund": [
        ["path", { d: "M5 2.5v19l2.33-1.5 2.34 1.5L12 20l2.33 1.5 2.34-1.5L19 21.5v-19l-2.33 1.5-2.34-1.5L12 4 9.67 2.5 7.33 4z" }, "fill"],
        ["path", { d: "M9.5 10.5h4a2.5 2.5 0 0 1 0 5H11" }, "cut"],
        ["path", { d: "M11.5 8.5l-2 2 2 2" }, "cut"],
    ],

    invoice: [
        ["path", { d: "M14 2.5H6a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.5z" }, "fill"],
        ["path", { d: "M14 2.5v6h6" }, "cut"],
        ["path", { d: "M12 10.7v8.6" }, "cut"],
        ["path", { d: "M14.5 12.2h-2.5a1.4 1.4 0 0 0 0 2.8h0a1.4 1.4 0 0 1 0 2.8h-2.5" }, "cut"],
    ],

    tax: [
        ["path", { d: "M14 2.5H6a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.5z" }, "fill"],
        ["path", { d: "M14 2.5v6h6" }, "cut"],
        ["path", { d: "M15 11.5l-6 7" }, "cut"],
        ["path", { d: "M9.25 12.25h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M14.75 17.75h.01", strokeWidth: 2.5 }, "cut"],
    ],

    coupon: [
        ["path", { d: "M2.5 7a2 2 0 0 1 2-2H7a2 2 0 0 0 4 0h8.5a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H11a2 2 0 0 0-4 0H4.5a2 2 0 0 1-2-2z" }, "fill"],
        ["path", { d: "M9 10.25h.01", strokeWidth: 1.8 }, "cut"],
        ["path", { d: "M9 13.75h.01", strokeWidth: 1.8 }, "cut"],
        ["path", { d: "M18.5 9l-5 6" }, "cut"],
        ["path", { d: "M13.75 9.75h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M18.25 14.25h.01", strokeWidth: 2.5 }, "cut"],
    ],

    "tag-percent": [
        ["path", { d: "M2.5 4.5v6.2a2 2 0 0 0 .6 1.4l9.3 9.3a2 2 0 0 0 2.8 0l6.2-6.2a2 2 0 0 0 0-2.8L12.1 3.1a2 2 0 0 0-1.4-.6H4.5a2 2 0 0 0-2 2z" }, "fill"],
        ["path", { d: "M7 7h.01", strokeWidth: 3 }, "cut"],
        ["path", { d: "M16 11l-5 5" }, "cut"],
        ["path", { d: "M11.5 11.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M15.5 15.5h.01", strokeWidth: 2.5 }, "cut"],
    ],

    "tag-dollar": [
        ["path", { d: "M2.5 4.5v6.2a2 2 0 0 0 .6 1.4l9.3 9.3a2 2 0 0 0 2.8 0l6.2-6.2a2 2 0 0 0 0-2.8L12.1 3.1a2 2 0 0 0-1.4-.6H4.5a2 2 0 0 0-2 2z" }, "fill"],
        ["path", { d: "M7 7h.01", strokeWidth: 3 }, "cut"],
        ["path", { d: "M13 8.7v8.6" }, "cut"],
        ["path", { d: "M15.25 10.2h-2.25a1.4 1.4 0 0 0 0 2.8h0a1.4 1.4 0 0 1 0 2.8h-2.25" }, "cut"],
    ],

    tags: [
        ["path", { d: "M2.5 6.5v5.2a2 2 0 0 0 .6 1.4l7.8 7.8a2 2 0 0 0 2.8 0l4.7-4.7a2 2 0 0 0 0-2.8L10.6 5.1a2 2 0 0 0-1.4-.6H4.5a2 2 0 0 0-2 2z" }, "fill"],
        ["path", { d: "M6.5 8.5h.01", strokeWidth: 3 }, "cut"],
        ["path", { d: "M13.5 3.5l7 7a2 2 0 0 1 0 2.8L16 17.8" }],
    ],

    "badge-dollar": [
        ["path", { d: "M12 2.5l2.4 1.8 3-.2.9 2.8 2.5 1.7-.9 2.9.9 2.9-2.5 1.7-.9 2.8-3-.2L12 21.5l-2.4-1.8-3 .2-.9-2.8-2.5-1.7.9-2.9-.9-2.9 2.5-1.7.9-2.8 3 .2z" }, "fill"],
        ["path", { d: "M12 7.300000000000001v9.4" }, "cut"],
        ["path", { d: "M14.75 8.8h-2.75a1.6 1.6 0 0 0 0 3.2h0a1.6 1.6 0 0 1 0 3.2h-2.75" }, "cut"],
    ],

    "percent-circle": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M15.5 8.5l-7 7" }, "cut"],
        ["path", { d: "M9 9h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M15 15h.01", strokeWidth: 2.5 }, "cut"],
    ],

    "sale-sign": [
        ["path", { d: "M6 9.5 12 3l6 6.5" }],
        ["rect", { x: 3, y: 9.5, width: 18, height: 11.5, rx: 2 }, "fill"],
        ["path", { d: "M15 12.5l-6 6" }, "cut"],
        ["path", { d: "M9.25 13h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M14.75 18h.01", strokeWidth: 2.5 }, "cut"],
    ],

    "gift-card": [
        ["rect", { x: 2, y: 5, width: 20, height: 14, rx: 2 }, "fill"],
        ["path", { d: "M8 5v14" }, "cut"],
        ["path", { d: "M2 12h20" }, "cut"],
        ["path", { d: "M8 12c-1.5-3-4-3.2-4-1.6S6.5 12 8 12z" }, "cut"],
        ["path", { d: "M8 12c1.5-3 4-3.2 4-1.6S9.5 12 8 12z" }, "cut"],
    ],

    "loyalty-card": [
        ["rect", { x: 2, y: 5, width: 20, height: 14, rx: 2 }, "fill"],
        ["path", { d: "M12 7.7L13.234 10.601L16.375 10.879L13.997 12.949L14.704 16.021L12 14.4L9.296 16.021L10.003 12.949L7.625 10.879L10.766 10.601Z" }, "cut"],
    ],

    advertisement: [
        ["rect", { x: 2, y: 5, width: 20, height: 14, rx: 2 }, "fill"],
        ["path", { d: "M6 15.5 8.5 8.5l2.5 7" }, "cut"],
        ["path", { d: "M7 13h3" }, "cut"],
        ["path", { d: "M14 8.5v7h1.5a3.5 3.5 0 0 0 0-7z" }, "cut"],
    ],

    billboard: [
        ["rect", { x: 2.5, y: 3, width: 19, height: 11.5, rx: 1.5 }, "fill"],
        ["path", { d: "M7 14.5v7" }],
        ["path", { d: "M17 14.5v7" }],
        ["path", { d: "M6.5 7.5h7" }, "cut"],
        ["path", { d: "M6.5 10.5h4" }, "cut"],
    ],

    "barcode-scanner": [
        ["path", { d: "M4.5 4h10a2 2 0 0 1 2 2v2.5a2 2 0 0 1-2 2h-3L10 20.3a1 1 0 0 1-1 .7H7.5a1 1 0 0 1-1-1.2L8 10.5H4.5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" }, "fill"],
        ["path", { d: "M19.5 5l2-1" }],
        ["path", { d: "M19.5 7.25h2" }],
        ["path", { d: "M19.5 9.5l2 1" }],
    ],

    "cash-register": [
        ["rect", { x: 7.5, y: 2.5, width: 9, height: 4, rx: 1 }, "fill"],
        ["path", { d: "M12 6.5V9" }],
        ["path", { d: "M4.5 15l1-6h13l1 6" }],
        ["rect", { x: 2.5, y: 15, width: 19, height: 6, rx: 1.5 }, "fill"],
        ["path", { d: "M10 18h4" }, "cut"],
        ["path", { d: "M9 12h.01", strokeWidth: 2.2 }],
        ["path", { d: "M12 12h.01", strokeWidth: 2.2 }],
        ["path", { d: "M15 12h.01", strokeWidth: 2.2 }],
    ],

    "pos-terminal": [
        ["path", { d: "M8 7.5V3h8v4.5" }],
        ["rect", { x: 4.5, y: 7.5, width: 15, height: 14, rx: 2.5 }, "fill"],
        ["rect", { x: 7.5, y: 10, width: 9, height: 3, rx: 1 }, "cut"],
        ["path", { d: "M8.5 15.9h.01" }, "cut"],
        ["path", { d: "M12 15.9h.01" }, "cut"],
        ["path", { d: "M15.5 15.9h.01" }, "cut"],
        ["path", { d: "M8.5 18.6h.01" }, "cut"],
        ["path", { d: "M12 18.6h.01" }, "cut"],
        ["path", { d: "M15.5 18.6h.01" }, "cut"],
    ],

    "mobile-payment": [
        ["rect", { x: 3, y: 3, width: 10, height: 18, rx: 2.5 }, "fill"],
        ["path", { d: "M7 17.5h2" }, "cut"],
        ["path", { d: "M16.5 9a4 4 0 0 1 0 6" }],
        ["path", { d: "M19 6.5a7.5 7.5 0 0 1 0 11" }],
    ],

    gavel: [
        ["path", { d: "M12.2 3.4 18.6 9.8 15.8 12.6 9.4 6.2z" }, "fill"],
        ["path", { d: "M12.6 9.4 4 18" }],
        ["path", { d: "M13 21h8" }],
    ],

    "receipt-check": [
        ["path", { d: "M5 2.5v19l2.33-1.5 2.34 1.5L12 20l2.33 1.5 2.34-1.5L19 21.5v-19l-2.33 1.5-2.34-1.5L12 4 9.67 2.5 7.33 4z" }, "fill"],
        ["path", { d: "M9 12l2 2 4-4.5" }, "cut"],
    ],

    "bag-x": [
        ["path", { d: "M6 2.5 3.5 6v13.5a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2V6L18 2.5z" }, "fill"],
        ["path", { d: "M3.5 6h17" }, "cut"],
        ["path", { d: "M9.5 11.5l5 5" }, "cut"],
        ["path", { d: "M14.5 11.5l-5 5" }, "cut"],
    ],

    "vending-machine": [
        ["rect", { x: 4, y: 2.5, width: 16, height: 19, rx: 2 }, "fill"],
        ["path", { d: "M15 2.5v19" }, "cut"],
        ["path", { d: "M7 17.5h5" }, "cut"],
        ["path", { d: "M7.5 6.5h.01", strokeWidth: 2.2 }, "cut"],
        ["path", { d: "M11.5 6.5h.01", strokeWidth: 2.2 }, "cut"],
        ["path", { d: "M7.5 10h.01", strokeWidth: 2.2 }, "cut"],
        ["path", { d: "M11.5 10h.01", strokeWidth: 2.2 }, "cut"],
        ["path", { d: "M7.5 13.5h.01", strokeWidth: 2.2 }, "cut"],
        ["path", { d: "M11.5 13.5h.01", strokeWidth: 2.2 }, "cut"],
        ["path", { d: "M17.5 6.5v2" }, "cut"],
    ],

    "parcel-locker": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M12 3v18" }, "cut"],
        ["path", { d: "M3 9h9" }, "cut"],
        ["path", { d: "M3 15h9" }, "cut"],
        ["path", { d: "M12 12h9" }, "cut"],
        ["path", { d: "M9.5 6h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M9.5 12h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M9.5 18h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M18.5 7.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M18.5 16.5h.01", strokeWidth: 2.5 }, "cut"],
    ],

    pallet: [
        ["rect", { x: 3.5, y: 8, width: 8, height: 6.5, rx: 1 }, "fill"],
        ["rect", { x: 12.5, y: 4, width: 8, height: 10.5, rx: 1 }, "fill"],
        ["path", { d: "M2.5 17.5h19" }],
        ["path", { d: "M2.5 21h19" }],
        ["path", { d: "M4 17.5V21" }],
        ["path", { d: "M12 17.5V21" }],
        ["path", { d: "M20 17.5V21" }],
    ],

    "package-open": [
        ["path", { d: "M4 10v9.5a1.5 1.5 0 0 0 1.5 1.5h13a1.5 1.5 0 0 0 1.5-1.5V10z" }, "fill"],
        ["path", { d: "M4 10 2 5.5h7.5L12 10" }],
        ["path", { d: "M20 10l2-4.5h-7.5L12 10" }],
    ],

    "package-check": [
        ["path", { d: "M3.5 8.5 5.5 4h13l2 4.5V19a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" }, "fill"],
        ["path", { d: "M3.5 8.5h17" }, "cut"],
        ["path", { d: "M10.5 4l-.5 4.5" }, "cut"],
        ["path", { d: "M13.5 4l.5 4.5" }, "cut"],
        ["path", { d: "M8.5 14.5l2.5 2.5 4.5-4.5" }, "cut"],
    ],

    "package-return": [
        ["path", { d: "M3.5 8.5 5.5 4h13l2 4.5V19a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" }, "fill"],
        ["path", { d: "M3.5 8.5h17" }, "cut"],
        ["path", { d: "M9.5 12.5h4a2.25 2.25 0 0 1 0 4.5H10" }, "cut"],
        ["path", { d: "M11.5 10.5l-2 2 2 2" }, "cut"],
    ],

    "package-clock": [
        ["path", { d: "M3 8.5 5 4h10.5l2 4.5" }],
        ["path", { d: "M3 8.5V19a2 2 0 0 0 2 2h6" }],
        ["path", { d: "M3 8.5h14.5V10" }],
        ["path", { d: "M10.25 4v4.5" }],
        ["circle", { cx: 17, cy: 16.5, r: 4.5 }, "fill"],
        ["path", { d: "M17 14.5v2l1.5 1" }, "cut"],
    ],

    boxes: [
        ["rect", { x: 8, y: 3.5, width: 8, height: 7.5, rx: 1 }, "fill"],
        ["rect", { x: 2.5, y: 13.5, width: 8, height: 7.5, rx: 1 }, "fill"],
        ["rect", { x: 13.5, y: 13.5, width: 8, height: 7.5, rx: 1 }, "fill"],
        ["path", { d: "M12 3.5v2.5" }, "cut"],
        ["path", { d: "M6.5 13.5V16" }, "cut"],
        ["path", { d: "M17.5 13.5V16" }, "cut"],
    ],

    "hand-package": [
        ["rect", { x: 9, y: 2.5, width: 9, height: 8, rx: 1.5 }, "fill"],
        ["path", { d: "M13.5 2.5v3" }, "cut"],
        ["path", { d: "M2.5 15.5h3l3.5 2h3.5a1.5 1.5 0 0 0 0-3H10" }],
        ["path", { d: "M12.5 17.5l5-2.5a1.7 1.7 0 0 1 2 2.7l-5 3.8H5.5L2.5 21" }],
    ],

    "truck-fast": [
        ["path", { d: "M8 5.5a1 1 0 0 1 1-1h7.5V16H8z" }, "fill"],
        ["path", { d: "M16.5 8.5h2.5l2.5 3.5v4h-5" }],
        ["circle", { cx: 10.5, cy: 18, r: 2 }, "fill"],
        ["circle", { cx: 18.5, cy: 18, r: 2 }, "fill"],
        ["path", { d: "M2 8.5h3.5" }],
        ["path", { d: "M3 12h2.5" }],
        ["path", { d: "M4 15.5h1.5" }],
    ],

    "shopping-cart": [
        ["path", { d: "M2 3h3l2.7 12.4a1.5 1.5 0 0 0 1.5 1.1h9.3a1.5 1.5 0 0 0 1.5-1.1L22 7H6" }],
        ["path", { d: "M9.5 20.5h.01", strokeWidth: 3 }],
        ["path", { d: "M18 20.5h.01", strokeWidth: 3 }],
    ],

    "shopping-bag": [
        ["path", { d: "M6 2.5 3.5 6v13.5a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2V6L18 2.5z" }, "fill"],
        ["path", { d: "M3.5 6h17" }, "cut"],
        ["path", { d: "M16 10a4 4 0 0 1-8 0" }, "cut"],
    ],

    "credit-card": [
        ["rect", { x: 2, y: 5, width: 20, height: 14, rx: 2 }, "fill"],
        ["path", { d: "M2 10h20" }, "cut"],
        ["path", { d: "M6 15h3" }, "cut"],
    ],

    wallet: [
        ["path", { d: "M19 7V5a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v3.5" }],
        ["path", { d: "M3 6v13a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-3.5" }],
        ["path", { d: "M21 12.5h-3.5a2 2 0 0 0 0 4H21z" }, "fill"],
    ],

    "dollar-sign": [
        ["path", { d: "M12 2v20" }],
        ["path", { d: "M17 5.5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" }],
    ],

    euro: [
        ["path", { d: "M18 6.5A7 7 0 0 0 7.2 12 7 7 0 0 0 18 17.5" }],
        ["path", { d: "M4 10h10" }],
        ["path", { d: "M4 14h9" }],
    ],

    coins: [
        ["circle", { cx: 9, cy: 9, r: 6.25 }, "fill"],
        ["path", { d: "M18.4 10.4a6.25 6.25 0 1 1-8 8" }],
        ["path", { d: "M9 6.5v5" }, "cut"],
        ["path", { d: "M16.5 14.5v.01" }],
    ],

    gift: [
        ["rect", { x: 3, y: 8, width: 18, height: 4, rx: 1 }, "fill"],
        ["path", { d: "M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8" }],
        ["path", { d: "M12 8v13" }],
        ["path", { d: "M12 8H7.5a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8z" }, "fill"],
        ["path", { d: "M12 8h4.5a2.5 2.5 0 0 0 0-5C13 3 12 8 12 8z" }, "fill"],
    ],

    percent: [
        ["path", { d: "M19 5 5 19" }],
        ["circle", { cx: 6.5, cy: 6.5, r: 2.5 }, "fill"],
        ["circle", { cx: 17.5, cy: 17.5, r: 2.5 }, "fill"],
    ],

    receipt: [
        ["path", { d: "M5 2.5v19l2.33-1.5 2.34 1.5L12 20l2.33 1.5 2.34-1.5L19 21.5v-19l-2.33 1.5-2.34-1.5L12 4 9.67 2.5 7.33 4z" }, "fill"],
        ["path", { d: "M9 8.5h6" }, "cut"],
        ["path", { d: "M9 12h6" }, "cut"],
        ["path", { d: "M9 15.5h4" }, "cut"],
    ],

    store: [
        ["path", { d: "M3 9.5 4.5 4h15L21 9.5" }],
        ["path", { d: "M3 9.5a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" }],
        ["path", { d: "M4.5 12v8.5h15V12" }],
        ["path", { d: "M9.5 20.5v-5h5v5" }],
    ],

    package: [
        ["path", { d: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" }, "fill"],
        ["path", { d: "M3.3 7 12 12l8.7-5" }, "cut"],
        ["path", { d: "M12 22V12" }, "cut"],
        ["path", { d: "M7.5 4.5l9 5.2" }, "cut"],
    ],

    truck: [
        ["path", { d: "M2 5a1 1 0 0 1 1-1h11v12H2z" }, "fill"],
        ["path", { d: "M14 8h4l3.5 4v4H14" }],
        ["circle", { cx: 6.5, cy: 18, r: 2 }, "fill"],
        ["circle", { cx: 17.5, cy: 18, r: 2 }, "fill"],
    ],

    barcode: [
        ["path", { d: "M3 5v14" }],
        ["path", { d: "M7 5v14" }],
        ["path", { d: "M10.5 5v14" }],
        ["path", { d: "M14 5v14" }],
        ["path", { d: "M17 5v14" }],
        ["path", { d: "M21 5v14" }],
    ],

    "qr-code": [
        ["rect", { x: 3, y: 3, width: 7, height: 7, rx: 1 }, "fill"],
        ["rect", { x: 14, y: 3, width: 7, height: 7, rx: 1 }, "fill"],
        ["rect", { x: 3, y: 14, width: 7, height: 7, rx: 1 }, "fill"],
        ["rect", { x: 14, y: 14, width: 3, height: 3, rx: 0.5, strokeWidth: 0 }, "solid"],
        ["rect", { x: 18, y: 18, width: 3, height: 3, rx: 0.5, strokeWidth: 0 }, "solid"],
        ["rect", { x: 18, y: 13, width: 3, height: 2.5, rx: 0.5, strokeWidth: 0 }, "solid"],
        ["rect", { x: 13, y: 18.5, width: 2.5, height: 2.5, rx: 0.5, strokeWidth: 0 }, "solid"],
    ],

    "badge-percent": [
        ["path", { d: "M12 2.5l2.4 1.8 3-.2.9 2.8 2.5 1.7-.9 2.9.9 2.9-2.5 1.7-.9 2.8-3-.2L12 21.5l-2.4-1.8-3 .2-.9-2.8-2.5-1.7.9-2.9-.9-2.9 2.5-1.7.9-2.8 3 .2z" }, "fill"],
        ["path", { d: "M15 9l-6 6" }, "cut"],
        ["path", { d: "M9.25 9.25h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M14.75 14.75h.01", strokeWidth: 2.5 }, "cut"],
    ],

    "bag-minus": [
        ["path", { d: "M6 2.5 3.5 6v13.5a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2V6L18 2.5z" }, "fill"],
        ["path", { d: "M3.5 6h17" }, "cut"],
        ["path", { d: "M9.3 14.5h5.4" }, "cut"],
    ],

    "bag-star": [
        ["path", { d: "M6 2.5 3.5 6v13.5a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2V6L18 2.5z" }, "fill"],
        ["path", { d: "M3.5 6h17" }, "cut"],
        ["path", { d: "M12 11.17l.899 2.093 2.268.208-1.712 1.502.503 2.221L12 16.03l-1.957 1.164.502-2.221-1.712-1.502 2.268-.208Z" }, "cut"],
    ],

    "bag-search": [
        ["path", { d: "M6 2.5 3.5 6v13.5a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2V6L18 2.5z" }, "area"],
        ["path", { d: "M20.5 11.5L20.5 6L18 2.5L6 2.5L3.5 6L3.5 19.5C3.503 19.71 3.536 19.918 3.598 20.118C3.665 20.317 3.761 20.504 3.882 20.676C4.007 20.844 4.156 20.993 4.324 21.118C4.496 21.239 4.683 21.335 4.882 21.402C5.082 21.464 5.29 21.497 5.5 21.5L12.9 21.5" }],
        ["path", { d: "M3.5 6h17" }, "cut"],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["circle", { cx: 17.4, cy: 16.9, r: 2.8 }, "fill"],
        ["path", { d: "M19.6 19.1l2 2" }],
    ],

    "package-plus": [
        ["path", { d: "M3.5 8.5 5.5 4h13l2 4.5V19a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" }, "fill"],
        ["path", { d: "M3.5 8.5h17" }, "cut"],
        ["path", { d: "M10.5 4l-.5 4.5" }, "cut"],
        ["path", { d: "M13.5 4l.5 4.5" }, "cut"],
        ["path", { d: "M12 11.8v5.4" }, "cut"],
        ["path", { d: "M9.3 14.5h5.4" }, "cut"],
    ],

    "package-minus": [
        ["path", { d: "M3.5 8.5 5.5 4h13l2 4.5V19a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" }, "fill"],
        ["path", { d: "M3.5 8.5h17" }, "cut"],
        ["path", { d: "M10.5 4l-.5 4.5" }, "cut"],
        ["path", { d: "M13.5 4l.5 4.5" }, "cut"],
        ["path", { d: "M9.3 14.5h5.4" }, "cut"],
    ],

    "package-x": [
        ["path", { d: "M3.5 8.5 5.5 4h13l2 4.5V19a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" }, "fill"],
        ["path", { d: "M3.5 8.5h17" }, "cut"],
        ["path", { d: "M10.5 4l-.5 4.5" }, "cut"],
        ["path", { d: "M13.5 4l.5 4.5" }, "cut"],
        ["path", { d: "M9.93 12.43l4.14 4.14" }, "cut"],
        ["path", { d: "M14.07 12.43l-4.14 4.14" }, "cut"],
    ],

    "package-heart": [
        ["path", { d: "M3.5 8.5 5.5 4h13l2 4.5V19a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" }, "fill"],
        ["path", { d: "M3.5 8.5h17" }, "cut"],
        ["path", { d: "M10.5 4l-.5 4.5" }, "cut"],
        ["path", { d: "M13.5 4l.5 4.5" }, "cut"],
        ["path", { d: "M12 17.38c-1.98-1.44-3.15-2.61-3.15-3.96a1.665 1.665 0 0 1 3.15-.81 1.665 1.665 0 0 1 3.15.81c0 1.35-1.17 2.52-3.15 3.96Z" }, "cut"],
    ],

    "package-search": [
        ["path", { d: "M3.5 8.5 5.5 4h13l2 4.5V19a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" }, "area"],
        ["path", { d: "M12.5 21L5.5 21C5.29 20.997 5.082 20.964 4.882 20.902C4.683 20.835 4.496 20.739 4.324 20.618C4.156 20.493 4.007 20.344 3.882 20.176C3.761 20.004 3.665 19.817 3.598 19.618C3.536 19.418 3.503 19.21 3.5 19L3.5 8.5L5.5 4L18.5 4L20.5 8.5L20.5 11.5" }],
        ["path", { d: "M3.5 8.5h17" }, "cut"],
        ["path", { d: "M10.5 4l-.5 4.5" }, "cut"],
        ["path", { d: "M13.5 4l.5 4.5" }, "cut"],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["circle", { cx: 17.4, cy: 16.9, r: 2.8 }, "fill"],
        ["path", { d: "M19.6 19.1l2 2" }],
    ],

    "package-pin": [
        ["path", { d: "M3.5 8.5 5.5 4h13l2 4.5V19a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" }, "area"],
        ["path", { d: "M12.5 21L5.5 21C5.29 20.997 5.082 20.964 4.882 20.902C4.683 20.835 4.496 20.739 4.324 20.618C4.156 20.493 4.007 20.344 3.882 20.176C3.761 20.004 3.665 19.817 3.598 19.618C3.536 19.418 3.503 19.21 3.5 19L3.5 8.5L5.5 4L18.5 4L20.5 8.5L20.5 11.5" }],
        ["path", { d: "M3.5 8.5h17" }, "cut"],
        ["path", { d: "M10.5 4l-.5 4.5" }, "cut"],
        ["path", { d: "M13.5 4l.5 4.5" }, "cut"],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["path", { d: "M18 21.4c-2-1.9-2.9-3.3-2.9-4.6a2.9 2.9 0 0 1 5.8 0c0 1.3-.9 2.7-2.9 4.6Z" }, "fill"],
        ["path", { d: "M18 16.8h.01", strokeWidth: 2.4 }, "cut"],
    ],

    "package-shield": [
        ["path", { d: "M3.5 8.5 5.5 4h13l2 4.5V19a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" }, "area"],
        ["path", { d: "M12.5 21L5.5 21C5.29 20.997 5.082 20.964 4.882 20.902C4.683 20.835 4.496 20.739 4.324 20.618C4.156 20.493 4.007 20.344 3.882 20.176C3.761 20.004 3.665 19.817 3.598 19.618C3.536 19.418 3.503 19.21 3.5 19L3.5 8.5L5.5 4L18.5 4L20.5 8.5L20.5 11.5" }],
        ["path", { d: "M3.5 8.5h17" }, "cut"],
        ["path", { d: "M10.5 4l-.5 4.5" }, "cut"],
        ["path", { d: "M13.5 4l.5 4.5" }, "cut"],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["path", { d: "M18 13.5l-3.4 1.3v2.8c0 1.9 1.4 3.3 3.4 4.1 2-.8 3.4-2.2 3.4-4.1v-2.8Z" }, "fill"],
    ],

    "tag-plus": [
        ["path", { d: "M3 4a1 1 0 0 1 1-1h7l10 10-8 8L3 11z" }, "fill"],
        ["path", { d: "M7.5 7.5h.01", strokeWidth: 3 }, "cut"],
        ["path", { d: "M13 10.3v5.4" }, "cut"],
        ["path", { d: "M10.3 13h5.4" }, "cut"],
    ],

    "tag-minus": [
        ["path", { d: "M3 4a1 1 0 0 1 1-1h7l10 10-8 8L3 11z" }, "fill"],
        ["path", { d: "M7.5 7.5h.01", strokeWidth: 3 }, "cut"],
        ["path", { d: "M10.3 13h5.4" }, "cut"],
    ],

    "tag-x": [
        ["path", { d: "M3 4a1 1 0 0 1 1-1h7l10 10-8 8L3 11z" }, "fill"],
        ["path", { d: "M7.5 7.5h.01", strokeWidth: 3 }, "cut"],
        ["path", { d: "M10.93 10.93l4.14 4.14" }, "cut"],
        ["path", { d: "M15.07 10.93l-4.14 4.14" }, "cut"],
    ],

    "tag-check": [
        ["path", { d: "M3 4a1 1 0 0 1 1-1h7l10 10-8 8L3 11z" }, "fill"],
        ["path", { d: "M7.5 7.5h.01", strokeWidth: 3 }, "cut"],
        ["path", { d: "M10.3 13.27l1.8 1.8 3.6-4.14" }, "cut"],
    ],

    "tag-heart": [
        ["path", { d: "M3 4a1 1 0 0 1 1-1h7l10 10-8 8L3 11z" }, "fill"],
        ["path", { d: "M7.5 7.5h.01", strokeWidth: 3 }, "cut"],
        ["path", { d: "M13 15.88c-1.98-1.44-3.15-2.61-3.15-3.96a1.665 1.665 0 0 1 3.15-.81 1.665 1.665 0 0 1 3.15.81c0 1.35-1.17 2.52-3.15 3.96Z" }, "cut"],
    ],

    "tag-off": [
        ["path", { d: "M3 4a1 1 0 0 1 1-1h7l10 10-8 8L3 11z" }, "area"],
        ["path", { d: "M18.394 10.394L21 13L13 21L10.394 18.394M5.606 13.606L3 11L3 4C3.001 3.895 3.018 3.791 3.049 3.691C3.083 3.592 3.13 3.498 3.191 3.412C3.254 3.328 3.328 3.254 3.412 3.191C3.498 3.13 3.592 3.083 3.691 3.049C3.791 3.018 3.895 3.001 4 3L11 3L13.606 5.606" }],
        ["path", { d: "M7.5 7.5h.01", strokeWidth: 3 }, "cut"],
        ["path", { d: "M21 3 3 21", strokeWidth: 5 }, "gap"],
        ["path", { d: "M21 3 3 21" }],
    ],

    "cart-heart": [
        ["path", { d: "M2 3h3l2.7 12.4a1.5 1.5 0 0 0 1.5 1.1h9.3a1.5 1.5 0 0 0 1.5-1.1L22 7H6" }],
        ["path", { d: "M9.5 20.5h.01", strokeWidth: 3 }],
        ["path", { d: "M18 20.5h.01", strokeWidth: 3 }],
        ["path", { d: "M13 13.8c-1.65-1.2-2.625-2.175-2.625-3.3A1.388 1.388 0 0 1 13 9.825a1.388 1.388 0 0 1 2.625.675c0 1.125-.975 2.1-2.625 3.3Z" }],
    ],

    "cart-star": [
        ["path", { d: "M2 3h3l2.7 12.4a1.5 1.5 0 0 0 1.5 1.1h9.3a1.5 1.5 0 0 0 1.5-1.1L22 7H6" }],
        ["path", { d: "M9.5 20.5h.01", strokeWidth: 3 }],
        ["path", { d: "M18 20.5h.01", strokeWidth: 3 }],
        ["path", { d: "M13 8.625l.749 1.744 1.89.174-1.426 1.251.418 1.851-1.631-.97-1.631.97.418-1.851-1.426-1.251 1.89-.174Z" }],
    ],

    "cart-off": [
        ["path", { d: "M6.871 11.592L7.7 15.4C7.743 15.55 7.808 15.693 7.892 15.825C7.98 15.954 8.085 16.071 8.206 16.17C8.329 16.266 8.465 16.345 8.61 16.402C8.757 16.456 8.91 16.489 9.066 16.499C9.144 16.502 9.222 16.5 9.3 16.5L11.8 16.5M20.023 15.303L22 7L11.7 7" }],
        ["path", { d: "M9.5 20.5h.01", strokeWidth: 3 }],
        ["path", { d: "M3 3l18 18", strokeWidth: 5 }, "gap"],
        ["path", { d: "M3 3l18 18" }],
    ],
});

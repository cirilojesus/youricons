import { defineIcons } from "./types.ts";

export const text = defineIcons({
    subscript: [
        ["path", { d: "M3.5 5.5l8 10.5" }],
        ["path", { d: "M11.5 5.5l-8 10.5" }],
        ["path", { d: "M15.5 15.5a1.85 1.85 0 0 1 3.7.3c0 1.5-3.7 2.5-3.7 4.7h3.8", strokeWidth: 1.75 }],
    ],

    superscript: [
        ["path", { d: "M3.5 8l8 10.5" }],
        ["path", { d: "M11.5 8l-8 10.5" }],
        ["path", { d: "M15.5 4.5a1.85 1.85 0 0 1 3.7.3c0 1.5-3.7 2.5-3.7 4.7h3.8", strokeWidth: 1.75 }],
    ],

    "heading-1": [
        ["path", { d: "M3.5 6v12" }],
        ["path", { d: "M11.5 6v12" }],
        ["path", { d: "M3.5 12h8" }],
        ["path", { d: "M16 8.5l3-2.5v12" }],
    ],

    "heading-2": [
        ["path", { d: "M3.5 6v12" }],
        ["path", { d: "M11.5 6v12" }],
        ["path", { d: "M3.5 12h8" }],
        ["path", { d: "M15.5 8.5a2.6 2.6 0 0 1 5.2.5c0 3-5.2 4.5-5.2 9h5.5" }],
    ],

    "heading-3": [
        ["path", { d: "M3.5 6v12" }],
        ["path", { d: "M11.5 6v12" }],
        ["path", { d: "M3.5 12h8" }],
        ["path", { d: "M15.5 6h5l-3 4.3c2 0 3.2 1.5 3.2 3.6a3.4 3.4 0 0 1-5.8 2.6" }],
    ],

    "text-size": [
        ["path", { d: "M3 7V4.5h11V7" }],
        ["path", { d: "M8.5 4.5v15" }],
        ["path", { d: "M6.5 19.5h4" }],
        ["path", { d: "M14.5 12.5V11H21v1.5" }],
        ["path", { d: "M17.75 11v8.5" }],
        ["path", { d: "M16.5 19.5H19" }],
    ],

    "case-sensitive": [
        ["path", { d: "M2.5 18.5l4.5-12 4.5 12" }],
        ["path", { d: "M4.3 14.5h5.4" }],
        ["path", { d: "M20.25 15.25a3.25 3.25 0 1 0-6.5 0 3.25 3.25 0 1 0 6.5 0M20.25 11.5v7" }],
    ],

    "text-color": [
        ["path", { d: "M6.5 15 12 3.5 17.5 15" }],
        ["path", { d: "M8.5 11h7" }],
        ["rect", { x: 4.5, y: 19.5, width: 15, height: 1 }, "solid"],
    ],

    "remove-formatting": [
        ["path", { d: "M4 7V4.5h13V7" }],
        ["path", { d: "M10.5 4.5v15" }],
        ["path", { d: "M8.5 19.5h4" }],
        ["path", { d: "M15.5 14.5l5 5" }],
        ["path", { d: "M20.5 14.5l-5 5" }],
    ],

    "text-wrap": [
        ["path", { d: "M3 5.5h18" }],
        ["path", { d: "M3 12h14.5a3.25 3.25 0 0 1 0 6.5H13" }],
        ["path", { d: "M15.5 16 13 18.5l2.5 2.5" }],
        ["path", { d: "M3 18.5h6" }],
    ],

    "line-height": [
        ["path", { d: "M6 4v16" }],
        ["path", { d: "M3 7l3-3 3 3" }],
        ["path", { d: "M3 17l3 3 3-3" }],
        ["path", { d: "M12.5 6h8.5" }],
        ["path", { d: "M12.5 12h8.5" }],
        ["path", { d: "M12.5 18h8.5" }],
    ],

    "letter-spacing": [
        ["path", { d: "M7 14 12 3l5 11" }],
        ["path", { d: "M8.8 10h6.4" }],
        ["path", { d: "M3 19.5h18" }],
        ["path", { d: "M5.5 17 3 19.5 5.5 22" }],
        ["path", { d: "M18.5 17l2.5 2.5-2.5 2.5" }],
    ],

    blockquote: [
        ["path", { d: "M3.5 5v14" }],
        ["path", { d: "M8 6h13" }],
        ["path", { d: "M8 12h13" }],
        ["path", { d: "M8 18h8.5" }],
    ],

    "list-tree": [
        ["path", { d: "M3 5h11" }],
        ["path", { d: "M6 5v11.5A2.5 2.5 0 0 0 8.5 19H10" }],
        ["path", { d: "M6 12h4" }],
        ["path", { d: "M14 12h7" }],
        ["path", { d: "M14 19h7" }],
    ],

    "list-plus": [
        ["path", { d: "M3 5.5h18" }],
        ["path", { d: "M3 12h10" }],
        ["path", { d: "M3 18.5h8" }],
        ["path", { d: "M18 13.5v8" }],
        ["path", { d: "M14 17.5h8" }],
    ],

    "text-columns": [
        ["path", { d: "M3 5h7" }],
        ["path", { d: "M3 10h7" }],
        ["path", { d: "M3 15h7" }],
        ["path", { d: "M3 20h5" }],
        ["path", { d: "M14 5h7" }],
        ["path", { d: "M14 10h7" }],
        ["path", { d: "M14 15h7" }],
        ["path", { d: "M14 20h4" }],
    ],

    "text-bold": [
        ["path", { d: "M7 4h6a4 4 0 0 1 0 8H7z" }, "fill"],
        ["path", { d: "M7 12h7.5a4 4 0 0 1 0 8H7z" }, "fill"],
    ],

    italic: [
        ["path", { d: "M10 4h9" }],
        ["path", { d: "M5 20h9" }],
        ["path", { d: "M15 4 9 20" }],
    ],

    underline: [
        ["path", { d: "M6 3.5V10a6 6 0 0 0 12 0V3.5" }],
        ["path", { d: "M4 21h16" }],
    ],

    strikethrough: [
        ["path", { d: "M16 6.5c-.8-1.3-2.3-2-4-2-2.5 0-4 1.3-4 3.2 0 1.4.8 2.4 2.5 3" }],
        ["path", { d: "M4 12h16" }],
        ["path", { d: "M8 17.5c.8 1.3 2.3 2 4 2 2.5 0 4-1.3 4-3.2 0-.9-.3-1.6-.9-2.3" }],
    ],

    heading: [
        ["path", { d: "M6 4v16" }],
        ["path", { d: "M18 4v16" }],
        ["path", { d: "M6 12h12" }],
    ],

    type: [
        ["path", { d: "M4 7V4h16v3" }],
        ["path", { d: "M12 4v16" }],
        ["path", { d: "M9 20h6" }],
    ],

    "align-left": [
        ["path", { d: "M3 6h18" }],
        ["path", { d: "M3 12h12" }],
        ["path", { d: "M3 18h15" }],
    ],

    "align-center": [
        ["path", { d: "M3 6h18" }],
        ["path", { d: "M6 12h12" }],
        ["path", { d: "M4.5 18h15" }],
    ],

    "align-right": [
        ["path", { d: "M3 6h18" }],
        ["path", { d: "M9 12h12" }],
        ["path", { d: "M6 18h15" }],
    ],

    "align-justify": [
        ["path", { d: "M3 6h18" }],
        ["path", { d: "M3 12h18" }],
        ["path", { d: "M3 18h18" }],
    ],

    "list-ordered": [
        ["path", { d: "M10 6h11" }],
        ["path", { d: "M10 12h11" }],
        ["path", { d: "M10 18h11" }],
        ["path", { d: "M4 4.5h1.25V9", strokeWidth: 1.5 }],
        ["path", { d: "M3.5 9h3.5", strokeWidth: 1.5 }],
        ["path", { d: "M3.5 14.5a1.6 1.6 0 0 1 3.2.3c0 1.2-3.2 2.2-3.2 3.7h3.4", strokeWidth: 1.5 }],
    ],

    "list-checks": [
        ["path", { d: "M3 6l1.75 1.75L8 4.5" }],
        ["path", { d: "M3 13l1.75 1.75L8 11.5" }],
        ["path", { d: "M12 6h9" }],
        ["path", { d: "M12 13h9" }],
        ["path", { d: "M12 19.5h9" }],
        ["path", { d: "M4 19.5h3" }],
    ],

    quote: [
        ["path", { d: "M10 11H5.5a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2H8a2 2 0 0 1 2 2V11c0 4.5-2 7-6 8" }],
        ["path", { d: "M20.5 11H16a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2V11c0 4.5-2 7-6 8" }],
    ],

    indent: [
        ["path", { d: "M3 5h18" }],
        ["path", { d: "M11 10h10" }],
        ["path", { d: "M11 15h10" }],
        ["path", { d: "M3 20h18" }],
        ["path", { d: "M3 9.5l3 3-3 3" }],
    ],

    outdent: [
        ["path", { d: "M3 5h18" }],
        ["path", { d: "M11 10h10" }],
        ["path", { d: "M11 15h10" }],
        ["path", { d: "M3 20h18" }],
        ["path", { d: "M7 9.5l-3 3 3 3" }],
    ],

    languages: [
        ["path", { d: "M3 5.5h9" }],
        ["path", { d: "M7.5 3v2.5" }],
        ["path", { d: "M10.5 5.5c-1 4-3.5 7-7 8.5" }],
        ["path", { d: "M5.5 9c1.5 2 3.5 3.5 6 4.5" }],
        ["path", { d: "M12.5 21l4-9 4 9" }],
        ["path", { d: "M14 18h5" }],
    ],

    eraser: [
        ["path", { d: "M7 20.5 3.2 16.7a1.5 1.5 0 0 1 0-2.1L13.6 4.2a1.5 1.5 0 0 1 2.1 0l4.1 4.1a1.5 1.5 0 0 1 0 2.1L9.7 20.5z" }, "fill"],
        ["path", { d: "M20.5 20.5H7" }],
        ["path", { d: "M8.5 9.5l6 6" }, "cut"],
    ],

    "text-cursor": [
        ["path", { d: "M9 4h1.5a1.5 1.5 0 0 1 1.5 1.5v13a1.5 1.5 0 0 1-1.5 1.5H9" }],
        ["path", { d: "M15 4h-1.5A1.5 1.5 0 0 0 12 5.5v13a1.5 1.5 0 0 0 1.5 1.5H15" }],
        ["path", { d: "M9.5 12h5" }],
    ],

    pilcrow: [
        ["path", { d: "M13 4v16" }],
        ["path", { d: "M17 4v16" }],
        ["path", { d: "M19 4H9.5a4.5 4.5 0 0 0 0 9H13" }],
    ],

    "text-direction-ltr": [
        ["path", { d: "M12 3v11" }],
        ["path", { d: "M16 3v11" }],
        ["path", { d: "M18 3H9.5a4 4 0 0 0 0 8H12" }],
        ["path", { d: "M4 19h15" }],
        ["path", { d: "M16.5 16.5 19 19l-2.5 2.5" }],
    ],

    "text-direction-rtl": [
        ["path", { d: "M12 3v11" }],
        ["path", { d: "M16 3v11" }],
        ["path", { d: "M18 3H9.5a4 4 0 0 0 0 8H12" }],
        ["path", { d: "M5 19h15" }],
        ["path", { d: "M7.5 16.5 5 19l2.5 2.5" }],
    ],

    overline: [
        ["path", { d: "M5 3.5h14" }],
        ["path", { d: "M6.5 8v6a5.5 5.5 0 0 0 11 0V8" }],
    ],

    "drop-cap": [
        ["path", { d: "M3 12l3.5-9 3.5 9" }],
        ["path", { d: "M4.2 9.5h4.6" }],
        ["path", { d: "M14 4h7" }],
        ["path", { d: "M14 9h7" }],
        ["path", { d: "M3 16h18" }],
        ["path", { d: "M3 20.5h18" }],
    ],

    "spell-check": [
        ["path", { d: "M3 13 7 3l4 10" }],
        ["path", { d: "M4.5 9.5h5" }],
        ["path", { d: "M14 3v10" }],
        ["path", { d: "M14 5.5h2.5a2.5 2.5 0 0 1 0 5H14" }],
        ["path", { d: "M11 18l3 3 7-7" }],
    ],

    "line-break": [
        ["path", { d: "M3 5h18" }],
        ["path", { d: "M3 12h15a3.5 3.5 0 0 1 0 7h-5" }],
        ["path", { d: "M15.5 16 12.5 19l3 3" }],
    ],

    "page-break": [
        ["path", { d: "M5 9V3.5h14V9" }],
        ["path", { d: "M5 15v5.5h14V15" }],
        ["path", { d: "M2 12h2.5" }],
        ["path", { d: "M8 12h2.5" }],
        ["path", { d: "M13.5 12H16" }],
        ["path", { d: "M19.5 12H22" }],
    ],

    "section-sign": [
        ["path", { d: "M16.5 6c-.5-4.5-9-4.5-9 0 0 4 9 4.5 9 9 0 2-1.5 3-3 3" }],
        ["path", { d: "M7.5 18c.5 4.5 9 4.5 9 0 0-4-9-4.5-9-9 0-2 1.5-3 3-3" }],
    ],

    ampersand: [
        ["path", { d: "M20 20.5 8 8.5C6 6 7.5 3 10.5 3S15 6.5 12.5 8.5L8 11.5c-5 3.5-3 9.5 2 9.5 4.5 0 8-3.5 8.5-8.5" }],
    ],

    uppercase: [
        ["path", { d: "M2.5 19 7 5l4.5 14" }],
        ["path", { d: "M4 14.5h6" }],
        ["path", { d: "M13 19l4.5-14L22 19" }],
        ["path", { d: "M14.5 14.5h6" }],
    ],

    lowercase: [
        ["circle", { cx: 6.5, cy: 14, r: 4 }],
        ["path", { d: "M10.5 10v8.5" }],
        ["circle", { cx: 17, cy: 14, r: 4 }],
        ["path", { d: "M21 10v8.5" }],
    ],

    "heading-4": [
        ["path", { d: "M3.5 5v14" }],
        ["path", { d: "M12 5v14" }],
        ["path", { d: "M3.5 12H12" }],
        ["path", { d: "M18 9.5l-2.5 6h6" }],
        ["path", { d: "M20 13v6" }],
    ],

    "heading-5": [
        ["path", { d: "M3 5v14" }],
        ["path", { d: "M11.5 5v14" }],
        ["path", { d: "M3 12h8.5" }],
        ["path", { d: "M20.5 9.5h-4l-.5 4c3-1 5 .5 5 2.5 0 3-4 3.5-5.5 2" }],
    ],

    "heading-6": [
        ["path", { d: "M3 5v14" }],
        ["path", { d: "M11.5 5v14" }],
        ["path", { d: "M3 12h8.5" }],
        ["circle", { cx: 18.5, cy: 16, r: 2.7 }],
        ["path", { d: "M16 15c0-3 1.5-5 4-5.5" }],
    ],

    "quote-open": [
        ["path", { d: "M10 7c-3.5 1-5.5 3.5-5.5 7.5" }],
        ["circle", { cx: 7, cy: 15, r: 2.5 }, "fill"],
        ["path", { d: "M20 7c-3.5 1-5.5 3.5-5.5 7.5" }],
        ["circle", { cx: 17, cy: 15, r: 2.5 }, "fill"],
    ],

    "list-letters": [
        ["path", { d: "M2.5 9.5 5 3l2.5 6.5" }],
        ["path", { d: "M3.5 7.5h3" }],
        ["path", { d: "M3 14v7" }],
        ["path", { d: "M3 14h2a1.7 1.7 0 0 1 0 3.5H3" }],
        ["path", { d: "M3 17.5h2.3a1.7 1.7 0 0 1 0 3.5H3" }],
        ["path", { d: "M12 6.5h9.5" }],
        ["path", { d: "M12 17.5h9.5" }],
    ],

    "text-vertical": [
        ["path", { d: "M4 8V4h10v4" }],
        ["path", { d: "M9 4v16" }],
        ["path", { d: "M7 20h4" }],
        ["path", { d: "M18.5 4v16" }],
        ["path", { d: "M16 17.5l2.5 2.5 2.5-2.5" }],
    ],

    "text-rotate": [
        ["path", { d: "M4 12 8.5 3 13 12" }],
        ["path", { d: "M5.5 9h6" }],
        ["path", { d: "M4 17c5 4 13 3.5 16-2" }],
        ["path", { d: "M20.5 19.5V15H16" }],
    ],

    "paragraph-spacing": [
        ["path", { d: "M3 4h18" }],
        ["path", { d: "M3 20h18" }],
        ["path", { d: "M12 8v8" }],
        ["path", { d: "M9.5 10 12 7.5l2.5 2.5" }],
        ["path", { d: "M9.5 14l2.5 2.5 2.5-2.5" }],
    ],

    "list-check": [
        ["path", { d: "M9 6h11" }],
        ["path", { d: "M9 12L14.6 12" }],
        ["path", { d: "M9 18L11.5 18" }],
        ["path", { d: "M4.5 6h.01", strokeWidth: 2.5 }],
        ["path", { d: "M4.5 12h.01", strokeWidth: 2.5 }],
        ["path", { d: "M4.5 18h.01", strokeWidth: 2.5 }],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["path", { d: "M15 17.8l2 2 4-4.6" }],
    ],

    "list-x": [
        ["path", { d: "M9 6h11" }],
        ["path", { d: "M9 12L14.6 12" }],
        ["path", { d: "M9 18L11.5 18" }],
        ["path", { d: "M4.5 6h.01", strokeWidth: 2.5 }],
        ["path", { d: "M4.5 12h.01", strokeWidth: 2.5 }],
        ["path", { d: "M4.5 18h.01", strokeWidth: 2.5 }],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["path", { d: "M15.7 15.2l4.6 4.6" }],
        ["path", { d: "M20.3 15.2l-4.6 4.6" }],
    ],

    "list-search": [
        ["path", { d: "M9 6h11" }],
        ["path", { d: "M9 12L14.6 12" }],
        ["path", { d: "M9 18L11.5 18" }],
        ["path", { d: "M4.5 6h.01", strokeWidth: 2.5 }],
        ["path", { d: "M4.5 12h.01", strokeWidth: 2.5 }],
        ["path", { d: "M4.5 18h.01", strokeWidth: 2.5 }],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["circle", { cx: 17.4, cy: 16.9, r: 2.8 }, "fill"],
        ["path", { d: "M19.6 19.1l2 2" }],
    ],
});

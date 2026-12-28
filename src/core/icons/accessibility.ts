import { defineIcons } from "./types.ts";

export const accessibility = defineIcons({
    wheelchair: [
        ["path", { d: "M11 4h.01", strokeWidth: 4 }],
        ["path", { d: "M11 8v6h5l2.5 5.5 2-1" }],
        ["path", { d: "M11 11h4" }],
        ["path", { d: "M7.4 11.6A5.2 5.2 0 1 0 14.3 19" }],
    ],

    "wheelchair-active": [
        ["path", { d: "M16 3.5h.01", strokeWidth: 4 }],
        ["path", { d: "M6.5 8.5l4-2.5 3.5 2.5-2.5 4.5h5l-1 6" }],
        ["path", { d: "M8 12.4A5 5 0 1 0 14.2 19" }],
    ],

    blind: [
        ["circle", { cx: 10, cy: 4.5, r: 2.25 }, "fill"],
        ["path", { d: "M10 9v6.5l-2.5 6" }],
        ["path", { d: "M10 15.5l2.5 6" }],
        ["path", { d: "M10 10.5l3.5 2.5" }],
        ["path", { d: "M13.5 13l6 8.5" }],
    ],

    ear: [
        ["path", { d: "M6.5 9.5a5.5 5.5 0 0 1 11 0c0 3-1.8 4.3-2.8 5.6-.9 1.2-1 4.4-3.7 4.4a3 3 0 0 1-3-2.5" }],
        ["path", { d: "M9.5 10a2.5 2.5 0 0 1 5 0c0 1.4-1.3 1.9-2 2.6" }],
    ],

    "ear-off": [
        ["path", { d: "M9.44 4.632C10.223 4.221 11.1 4 12 4C13.459 4 14.858 4.579 15.889 5.611C16.921 6.642 17.5 8.041 17.5 9.5C17.5 10.565 17.273 11.415 16.936 12.128M13.318 18.127C12.848 18.902 12.167 19.5 11 19.5C10.284 19.51 9.588 19.263 9.038 18.805C8.487 18.346 8.119 17.706 8 17" }],
        ["path", { d: "M12.33 7.522C12.871 7.594 13.377 7.842 13.768 8.232C14.158 8.623 14.406 9.129 14.478 9.67" }],
        ["path", { d: "M3 3l18 18", strokeWidth: 5 }, "gap"],
        ["path", { d: "M3 3l18 18" }],
    ],

    "ear-hearing": [
        ["path", { d: "M3.5 9.5a5.5 5.5 0 0 1 11 0c0 3-1.8 4.3-2.8 5.6-.9 1.2-1 4.4-3.7 4.4a3 3 0 0 1-3-2.5" }],
        ["path", { d: "M6.5 10a2.5 2.5 0 0 1 5 0c0 1.4-1.3 1.9-2 2.6" }],
        ["path", { d: "M17.5 7a5 5 0 0 1 0 6" }],
        ["path", { d: "M20.5 4.5a9 9 0 0 1 0 11" }],
    ],

    braille: [
        ["circle", { cx: 5.5, cy: 6, r: 0.75 }, "solid"],
        ["circle", { cx: 10, cy: 6, r: 1, strokeWidth: 1 }, "fill"],
        ["circle", { cx: 5.5, cy: 12, r: 0.75 }, "solid"],
        ["circle", { cx: 10, cy: 12, r: 0.75 }, "solid"],
        ["circle", { cx: 5.5, cy: 18, r: 1, strokeWidth: 1 }, "fill"],
        ["circle", { cx: 10, cy: 18, r: 1, strokeWidth: 1 }, "fill"],
        ["circle", { cx: 14.5, cy: 6, r: 0.75 }, "solid"],
        ["circle", { cx: 19, cy: 6, r: 0.75 }, "solid"],
        ["circle", { cx: 14.5, cy: 12, r: 1, strokeWidth: 1 }, "fill"],
        ["circle", { cx: 19, cy: 12, r: 0.75 }, "solid"],
        ["circle", { cx: 14.5, cy: 18, r: 0.75 }, "solid"],
        ["circle", { cx: 19, cy: 18, r: 1, strokeWidth: 1 }, "fill"],
    ],

    "accessibility-circle": [
        ["circle", { cx: 12, cy: 12, r: 9.5 }, "fill"],
        ["path", { d: "M12 7h.01", strokeWidth: 3 }, "cut"],
        ["path", { d: "M7.5 9.7l4.5 1 4.5-1" }, "cut"],
        ["path", { d: "M12 10.7v3" }, "cut"],
        ["path", { d: "M12 13.7l-2.2 3.8" }, "cut"],
        ["path", { d: "M12 13.7l2.2 3.8" }, "cut"],
    ],
});

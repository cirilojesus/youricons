import { defineIcons } from "./types.ts";

export const base = defineIcons({
    home: [
        ["path", { d: "m3 10 9-7 9 7" }, "fill"],
        ["path", { d: "M5 9v12h14V9" }, "fill"],
        ["path", { d: "M9.5 21v-6a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v6" }, "cut"],
    ],

    user: [
        ["circle", { cx: 12, cy: 8, r: 4 }, "fill"],
        ["path", { d: "M5 21a7 7 0 0 1 14 0" }, "fill"],
    ],

    search: [
        ["circle", { cx: 11, cy: 11, r: 8 }, "fill"],
        ["path", { d: "m21 21-4.35-4.35" }],
        ["path", { d: "M7 11a4 4 0 0 1 4-4" }, "shine"],
    ],

    "alert-triangle": [
        ["path", { d: "M12 4.5 21 20H3Z" }, "fill"],
        ["path", { d: "M12 9.5v4" }, "cut"],
        ["path", { d: "M12 17.25h.01" }, "cut"],
    ],

    heart: [
        [
            "path",
            { d: "M12 20.5C6.5 16.5 3 13 3 8.9A4.9 4.9 0 0 1 12 6.2A4.9 4.9 0 0 1 21 8.9C21 13 17.5 16.5 12 20.5Z" },
            "fill",
        ],
    ],
});

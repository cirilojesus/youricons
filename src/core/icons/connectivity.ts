import { defineIcons } from "./types.ts";

export const connectivity = defineIcons({
    broadcast: [
        ["circle", { cx: 12, cy: 12, r: 1 }, "solid"],
        ["path", { d: "M8.5 8.5a5 5 0 0 0 0 7" }],
        ["path", { d: "M15.5 8.5a5 5 0 0 1 0 7" }],
        ["path", { d: "M5.5 5.5a9.2 9.2 0 0 0 0 13" }],
        ["path", { d: "M18.5 5.5a9.2 9.2 0 0 1 0 13" }],
    ],

    "cell-tower": [
        ["path", { d: "M9.6 17h4.8" }],
        ["circle", { cx: 12, cy: 7.5, r: 0.8 }, "solid"],
        ["path", { d: "M8.2 3.5a5.5 5.5 0 0 0 0 8" }],
        ["path", { d: "M15.8 3.5a5.5 5.5 0 0 1 0 8" }],
        ["path", { d: "M12 10.5 8 21.5" }],
        ["path", { d: "M12 10.5l4 11" }],
    ],

    nfc: [
        ["path", { d: "M5 10a3 3 0 0 1 0 4" }],
        ["path", { d: "M9 7.5a7 7 0 0 1 0 9" }],
        ["path", { d: "M13 5a11 11 0 0 1 0 14" }],
        ["path", { d: "M17 2.5a15 15 0 0 1 0 19" }],
    ],

    "bluetooth-off": [
        ["path", { d: "M14.719 19.528L12 22L12 16.808M12 7.192L12 2L17.5 7L14.519 9.71M9.481 14.29L6.5 17" }],
        ["path", { d: "M3 3l18 18", strokeWidth: 5 }, "gap"],
        ["path", { d: "M3 3l18 18" }],
    ],

    "bluetooth-connected": [
        ["path", { d: "M6.5 7l11 10-5.5 5V2l5.5 5-11 10" }],
        ["path", { d: "M3 12h.01", strokeWidth: 2.5 }],
        ["path", { d: "M21 12h.01", strokeWidth: 2.5 }],
    ],

    "bluetooth-searching": [
        ["path", { d: "M4.5 7l11 10-5.5 5V2l5.5 5-11 10" }],
        ["path", { d: "M18 9.5a3.5 3.5 0 0 1 0 5" }],
        ["path", { d: "M20.5 7a7 7 0 0 1 0 10" }],
    ],

    "signal-low": [
        ["path", { d: "M4 20v-2" }],
        ["path", { d: "M9 20v-6" }],
        ["path", { d: "M14 20h.01" }],
        ["path", { d: "M19 20h.01" }],
    ],

    "signal-off": [
        ["path", { d: "M4 20v-2" }],
        ["path", { d: "M9 20v-6" }],
        ["path", { d: "M14 20L14 18.808" }],
        ["path", { d: "M19 14.192L19 4" }],
        ["path", { d: "M3 3l18 18", strokeWidth: 5 }, "gap"],
        ["path", { d: "M3 3l18 18" }],
    ],

    "wifi-low": [
        ["path", { d: "M8.5 16a5 5 0 0 1 7 0" }],
        ["path", { d: "M12 19.5h.01", strokeWidth: 2.5 }],
    ],

    "wifi-medium": [
        ["path", { d: "M5 12.5a10 10 0 0 1 14 0" }],
        ["path", { d: "M8.5 16a5 5 0 0 1 7 0" }],
        ["path", { d: "M12 19.5h.01", strokeWidth: 2.5 }],
    ],

    "satellite-dish": [
        ["path", { d: "M4.5 8.5 15.5 19.5A7.8 7.8 0 0 1 4.5 8.5z" }, "fill"],
        ["path", { d: "M10 14l4-4" }],
        ["path", { d: "M14.8 9.2h.01", strokeWidth: 3 }],
        ["path", { d: "M15.5 4a4.5 4.5 0 0 1 4.5 4.5" }],
    ],

    hotspot: [
        ["rect", { x: 8, y: 10, width: 8, height: 12, rx: 2 }, "fill"],
        ["path", { d: "M9 6.5a4.5 4.5 0 0 1 6 0" }],
        ["path", { d: "M6.5 3.5a8 8 0 0 1 11 0" }],
    ],

    "screen-share": [
        ["path", { d: "M8 21h8" }],
        ["path", { d: "M12 16.5V21" }],
        ["rect", { x: 2.5, y: 3.5, width: 19, height: 13, rx: 2 }, "fill"],
        ["path", { d: "M12 13V7.5" }, "cut"],
        ["path", { d: "M9.5 10 12 7.5l2.5 2.5" }, "cut"],
    ],

    "screen-mirror": [
        ["path", { d: "M7 17H4.5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h15a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H17" }],
        ["path", { d: "M12 15l4.5 6h-9z" }, "solid"],
    ],

    "sim-card": [
        ["path", { d: "M7 2.5h7.5l4 4v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2z" }, "fill"],
        ["rect", { x: 8.5, y: 11, width: 7, height: 7, rx: 1 }, "cut"],
        ["path", { d: "M8.5 14.5h7" }, "cut"],
    ],
});

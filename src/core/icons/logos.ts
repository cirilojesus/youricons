import { defineIcons } from "./types.ts";

export const logos = defineIcons({
    gudwy: [
        ["path", { d: "M14.586 5.55c-2.158-2.153-5.601-2.311-7.947-0.364c-2.346 1.947-2.826 5.359-1.108 7.877l4.877 7.118", strokeWidth: 2.909 }],
        ["path", { d: "M10.409 20.182l3.636-6.364l2 2.818l2.455-4.545", strokeWidth: 2.909 }],
        ["path", { d: "M15.864 9.273h.01", strokeWidth: 2.818 }],
    ],

    "gudwy-app": [
        ["rect", { x: 1.5, y: 1.5, width: 21, height: 21, rx: 4.25 }, "solid"],
        ["path", { d: "M14.393 6.57c-1.692-1.687-4.389-1.811-6.228-0.285c-1.839 1.526-2.215 4.2-0.868 6.174l3.823 5.579", strokeWidth: 2.28 }, "hole"],
        ["path", { d: "M11.119 18.038l2.85-4.988l1.567 2.209l1.924-3.562", strokeWidth: 2.28 }, "hole"],
        ["circle", { cx: 15.394, cy: 9.488, r: 1.104, strokeWidth: 0 }, "hole"],
    ],

    godex: [
        ["rect", { x: 2.5, y: 2.5, width: 19, height: 19, rx: 3.5 }, "solid"],
        ["path", { d: "M16 8.6A5.2 5.2 0 1 0 17 13.2h-4.4", strokeWidth: 2.8 }, "hole"],
    ],

    requezaft: [
        ["rect", { x: 1.5, y: 1.5, width: 21, height: 21, rx: 5 }, "solid"],
        ["path", { d: "M13.875 3l-7.5 10.125h4.875l-1.875 7.875l8.25-10.875h-4.875z", strokeWidth: 0 }, "hole"],
        ["circle", { cx: 17.625, cy: 5.625, r: 1.313, strokeWidth: 0 }, "hole"],
    ],

    itsonlypaper: [
        ["path", { d: "M4.5 5 15 3.5l5 4.5 .5 12.5-15 1.5z" }, "fill"],
        ["path", { d: "M15 3.5l.5 5 4.5-.5" }, "cut"],
        ["path", { d: "M10.5 11h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M14.5 10.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M9.5 15a4 4 0 0 0 6-.5" }, "cut"],
    ],

    logosquest: [
        ["circle", { cx: 10, cy: 14, r: 7 }, "fill"],
        ["path", { d: "M13.5 17.5l5 4.5" }],
        ["path", { d: "M13.5 3c1.5-1 3-1 4.25 0 1.25-1 2.75-1 4.25 0v4.5c-1.5-1-3-1-4.25 0-1.25-1-2.75-1-4.25 0z", strokeWidth: 1.4 }, "fill"],
        ["path", { d: "M17.75 3v4.5", strokeWidth: 1.2 }, "cut"],
    ],

    easynat: [
        ["path", { d: "M2.5 7.5h6", strokeWidth: 2.4 }],
        ["path", { d: "M2.5 12h4", strokeWidth: 2.4 }],
        ["path", { d: "M2.5 16.5h6", strokeWidth: 2.4 }],
        ["rect", { x: 11.5, y: 6, width: 8, height: 12, rx: 1, strokeWidth: 2.4 }, "fill"],
        ["path", { d: "M22 8.5v7", strokeWidth: 2.4 }],
    ],

    "epc-tracker": [
        ["circle", { cx: 10, cy: 12, r: 7 }, "solid"],
        ["path", { d: "M10 4 21.5 12 10 20z" }, "solid"],
        ["path", { d: "M6.5 12.5h7a3.5 3.5 0 1 0-1.3 2.8" }, "hole"],
    ],
});

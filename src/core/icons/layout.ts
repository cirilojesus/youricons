import { defineIcons } from "./types.ts";

export const layout = defineIcons({
    layout: [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M3 9h18" }, "cut"],
        ["path", { d: "M9 9v12" }, "cut"],
    ],

    "layout-dashboard": [
        ["rect", { x: 3, y: 3, width: 7, height: 9, rx: 1.5 }, "fill"],
        ["rect", { x: 14, y: 3, width: 7, height: 5, rx: 1.5 }, "fill"],
        ["rect", { x: 14, y: 12, width: 7, height: 9, rx: 1.5 }, "fill"],
        ["rect", { x: 3, y: 16, width: 7, height: 5, rx: 1.5 }, "fill"],
    ],

    sidebar: [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M9 3v18" }, "cut"],
    ],

    "sidebar-right": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M15 3v18" }, "cut"],
    ],

    columns: [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M12 3v18" }, "cut"],
    ],

    rows: [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M3 12h18" }, "cut"],
    ],

    "panel-top": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M3 9h18" }, "cut"],
    ],

    "panel-bottom": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M3 15h18" }, "cut"],
    ],

    "app-window": [
        ["rect", { x: 2.5, y: 4, width: 19, height: 16, rx: 2 }, "fill"],
        ["path", { d: "M2.5 9h19" }, "cut"],
        ["path", { d: "M6 6.5h.01" }, "cut"],
        ["path", { d: "M9 6.5h.01" }, "cut"],
    ],

    "picture-in-picture": [
        ["path", { d: "M21 10V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4" }],
        ["rect", { x: 13.5, y: 14, width: 7.5, height: 6, rx: 0.5 }, "solid"],
    ],

    "grid-3x3": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M9 3v18" }, "cut"],
        ["path", { d: "M15 3v18" }, "cut"],
        ["path", { d: "M3 9h18" }, "cut"],
        ["path", { d: "M3 15h18" }, "cut"],
    ],

    "sidebar-collapse": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M9 3v18" }, "cut"],
        ["path", { d: "M15.5 9.5 13 12l2.5 2.5" }, "cut"],
    ],

    "sidebar-expand": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M9 3v18" }, "cut"],
        ["path", { d: "M13 9.5l2.5 2.5-2.5 2.5" }, "cut"],
    ],

    "columns-3": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M9 3v18" }, "cut"],
        ["path", { d: "M15 3v18" }, "cut"],
    ],

    "rows-3": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M3 9h18" }, "cut"],
        ["path", { d: "M3 15h18" }, "cut"],
    ],

    "layout-list": [
        ["rect", { x: 3, y: 3.5, width: 7, height: 7, rx: 1.5 }, "fill"],
        ["path", { d: "M13.5 5h7.5" }],
        ["path", { d: "M13.5 9h4.5" }],
        ["rect", { x: 3, y: 13.5, width: 7, height: 7, rx: 1.5 }, "fill"],
        ["path", { d: "M13.5 15h7.5" }],
        ["path", { d: "M13.5 19h4.5" }],
    ],

    "layout-template": [
        ["rect", { x: 3, y: 3, width: 18, height: 7, rx: 1.5 }, "fill"],
        ["rect", { x: 3, y: 13, width: 8, height: 8, rx: 1.5 }, "fill"],
        ["rect", { x: 14, y: 13, width: 7, height: 8, rx: 1.5 }, "fill"],
    ],

    "gallery-horizontal": [
        ["rect", { x: 6.5, y: 4, width: 11, height: 16, rx: 2 }, "fill"],
        ["path", { d: "M3 6.5v11" }],
        ["path", { d: "M21 6.5v11" }],
    ],

    "gallery-vertical": [
        ["rect", { x: 4, y: 6.5, width: 16, height: 11, rx: 2 }, "fill"],
        ["path", { d: "M6.5 3h11" }],
        ["path", { d: "M6.5 21h11" }],
    ],

    "align-objects-left": [
        ["path", { d: "M3.5 3v18" }],
        ["rect", { x: 7, y: 5, width: 13.5, height: 5, rx: 1.5 }, "fill"],
        ["rect", { x: 7, y: 14, width: 8.5, height: 5, rx: 1.5 }, "fill"],
    ],

    "align-objects-center": [
        ["path", { d: "M12 2.5V5" }],
        ["path", { d: "M12 10v4" }, "cut"],
        ["path", { d: "M12 19v2.5" }],
        ["rect", { x: 4, y: 5, width: 16, height: 5, rx: 1.5 }, "fill"],
        ["rect", { x: 6.5, y: 14, width: 11, height: 5, rx: 1.5 }, "fill"],
    ],

    "align-objects-right": [
        ["path", { d: "M20.5 3v18" }],
        ["rect", { x: 3.5, y: 5, width: 13.5, height: 5, rx: 1.5 }, "fill"],
        ["rect", { x: 8.5, y: 14, width: 8.5, height: 5, rx: 1.5 }, "fill"],
    ],

    "align-objects-top": [
        ["path", { d: "M3 3.5h18" }],
        ["rect", { x: 5, y: 7, width: 5, height: 13.5, rx: 1.5 }, "fill"],
        ["rect", { x: 14, y: 7, width: 5, height: 8.5, rx: 1.5 }, "fill"],
    ],

    "align-objects-middle": [
        ["path", { d: "M2.5 12H5" }],
        ["path", { d: "M10 12h4" }, "cut"],
        ["path", { d: "M19 12h2.5" }],
        ["rect", { x: 5, y: 4, width: 5, height: 16, rx: 1.5 }, "fill"],
        ["rect", { x: 14, y: 6.5, width: 5, height: 11, rx: 1.5 }, "fill"],
    ],

    "align-objects-bottom": [
        ["path", { d: "M3 20.5h18" }],
        ["rect", { x: 5, y: 3.5, width: 5, height: 13.5, rx: 1.5 }, "fill"],
        ["rect", { x: 14, y: 8.5, width: 5, height: 8.5, rx: 1.5 }, "fill"],
    ],

    "distribute-horizontal": [
        ["path", { d: "M3.5 3v18" }],
        ["path", { d: "M20.5 3v18" }],
        ["rect", { x: 8.5, y: 6.5, width: 7, height: 11, rx: 1.5 }, "fill"],
    ],

    "distribute-vertical": [
        ["path", { d: "M3 3.5h18" }],
        ["path", { d: "M3 20.5h18" }],
        ["rect", { x: 6.5, y: 8.5, width: 11, height: 7, rx: 1.5 }, "fill"],
    ],

    "bounding-box": [
        ["rect", { x: 2.5, y: 2.5, width: 4, height: 4, rx: 1 }, "fill"],
        ["rect", { x: 17.5, y: 2.5, width: 4, height: 4, rx: 1 }, "fill"],
        ["rect", { x: 2.5, y: 17.5, width: 4, height: 4, rx: 1 }, "fill"],
        ["rect", { x: 17.5, y: 17.5, width: 4, height: 4, rx: 1 }, "fill"],
        ["path", { d: "M6.5 4.5h11" }],
        ["path", { d: "M6.5 19.5h11" }],
        ["path", { d: "M4.5 6.5v11" }],
        ["path", { d: "M19.5 6.5v11" }],
    ],

    artboard: [
        ["path", { d: "M7.5 3v18" }],
        ["path", { d: "M16.5 3v18" }],
        ["path", { d: "M3 7.5h18" }],
        ["path", { d: "M3 16.5h18" }],
    ],

    "layout-sidebar-header": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M3 8.5h18" }, "cut"],
        ["path", { d: "M15.5 8.5V21" }, "cut"],
    ],

    "layout-masonry": [
        ["rect", { x: 3, y: 3, width: 8, height: 10.5, rx: 1.5 }, "fill"],
        ["rect", { x: 3, y: 16.5, width: 8, height: 4.5, rx: 1.5 }, "fill"],
        ["rect", { x: 14, y: 3, width: 7, height: 5, rx: 1.5 }, "fill"],
        ["rect", { x: 14, y: 11, width: 7, height: 10, rx: 1.5 }, "fill"],
    ],

    "layout-bento": [
        ["rect", { x: 3, y: 3, width: 18, height: 7, rx: 1.5 }, "fill"],
        ["rect", { x: 3, y: 13, width: 7, height: 8, rx: 1.5 }, "fill"],
        ["rect", { x: 13, y: 13, width: 8, height: 8, rx: 1.5 }, "fill"],
    ],

    "layout-navbar": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M3 8.5h18" }, "cut"],
        ["path", { d: "M6.5 5.8h3" }, "cut"],
        ["path", { d: "M14.5 5.8h3" }, "cut"],
    ],

    "layout-footer": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M3 15.5h18" }, "cut"],
        ["path", { d: "M7 18.3h4" }, "cut"],
        ["path", { d: "M15 18.3h2" }, "cut"],
    ],

    "layout-split": [
        ["rect", { x: 2.5, y: 4, width: 8, height: 16, rx: 1.5 }, "fill"],
        ["rect", { x: 13.5, y: 4, width: 8, height: 16, rx: 1.5 }, "fill"],
    ],

    tabs: [
        ["path", { d: "M2.5 9h19v10a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 19z" }, "fill"],
        ["path", { d: "M2.5 9V5A1.5 1.5 0 0 1 4 3.5h5V9" }],
        ["path", { d: "M9 5.5h5.5V9" }],
        ["path", { d: "M14.5 5.5H20" }],
    ],

    breadcrumb: [
        ["path", { d: "M3 12h.01", strokeWidth: 2.4 }],
        ["path", { d: "M7.5 8l4 4-4 4" }],
        ["path", { d: "M14.5 12h.01", strokeWidth: 2.4 }],
        ["path", { d: "M18.5 8l3.5 4-3.5 4" }],
    ],

    tooltip: [
        ["path", { d: "M4.5 5h15a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H15l-3 4-3-4H4.5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" }, "fill"],
        ["path", { d: "M7 10.5h10" }, "cut"],
    ],

    modal: [
        ["rect", { x: 2.5, y: 3.5, width: 19, height: 17, rx: 2 }],
        ["rect", { x: 7, y: 8, width: 10, height: 8, rx: 1.2 }, "fill"],
    ],

    "border-all": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 0.5 }],
        ["path", { d: "M12 3v18" }],
        ["path", { d: "M3 12h18" }],
    ],

    "border-none": [
        ["path", { d: "M3.5 3.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M12 3.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M20.5 3.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M3.5 12h.01", strokeWidth: 2.4 }],
        ["path", { d: "M12 12h.01", strokeWidth: 2.4 }],
        ["path", { d: "M20.5 12h.01", strokeWidth: 2.4 }],
        ["path", { d: "M3.5 20.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M12 20.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M20.5 20.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M7.75 3.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M16.25 3.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M7.75 20.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M16.25 20.5h.01", strokeWidth: 2.4 }],
    ],

    "border-top": [
        ["path", { d: "M3 3.5h18" }],
        ["path", { d: "M3.5 12h.01", strokeWidth: 2.4 }],
        ["path", { d: "M12 12h.01", strokeWidth: 2.4 }],
        ["path", { d: "M20.5 12h.01", strokeWidth: 2.4 }],
        ["path", { d: "M3.5 20.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M12 20.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M20.5 20.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M3.5 8h.01", strokeWidth: 2.4 }],
        ["path", { d: "M20.5 8h.01", strokeWidth: 2.4 }],
        ["path", { d: "M3.5 16.25h.01", strokeWidth: 2.4 }],
        ["path", { d: "M20.5 16.25h.01", strokeWidth: 2.4 }],
    ],

    "border-bottom": [
        ["path", { d: "M3 20.5h18" }],
        ["path", { d: "M3.5 12h.01", strokeWidth: 2.4 }],
        ["path", { d: "M12 12h.01", strokeWidth: 2.4 }],
        ["path", { d: "M20.5 12h.01", strokeWidth: 2.4 }],
        ["path", { d: "M3.5 3.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M12 3.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M20.5 3.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M3.5 8h.01", strokeWidth: 2.4 }],
        ["path", { d: "M20.5 8h.01", strokeWidth: 2.4 }],
        ["path", { d: "M3.5 16.25h.01", strokeWidth: 2.4 }],
        ["path", { d: "M20.5 16.25h.01", strokeWidth: 2.4 }],
    ],

    "border-left": [
        ["path", { d: "M3.5 3v18" }],
        ["path", { d: "M12 3.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M12 12h.01", strokeWidth: 2.4 }],
        ["path", { d: "M12 20.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M20.5 3.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M20.5 12h.01", strokeWidth: 2.4 }],
        ["path", { d: "M20.5 20.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M8 3.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M16.25 3.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M8 20.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M16.25 20.5h.01", strokeWidth: 2.4 }],
    ],

    "border-right": [
        ["path", { d: "M20.5 3v18" }],
        ["path", { d: "M12 3.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M12 12h.01", strokeWidth: 2.4 }],
        ["path", { d: "M12 20.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M3.5 3.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M3.5 12h.01", strokeWidth: 2.4 }],
        ["path", { d: "M3.5 20.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M8 3.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M16.25 3.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M8 20.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M16.25 20.5h.01", strokeWidth: 2.4 }],
    ],

    padding: [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
        ["rect", { x: 8, y: 8, width: 8, height: 8, rx: 0.8 }, "fill"],
        ["path", { d: "M12 5.5h.01", strokeWidth: 1.6 }],
        ["path", { d: "M12 18.5h.01", strokeWidth: 1.6 }],
        ["path", { d: "M5.5 12h.01", strokeWidth: 1.6 }],
        ["path", { d: "M18.5 12h.01", strokeWidth: 1.6 }],
    ],

    margin: [
        ["rect", { x: 7, y: 7, width: 10, height: 10, rx: 1.2 }, "fill"],
        ["path", { d: "M3 3h3" }],
        ["path", { d: "M18 3h3v3" }],
        ["path", { d: "M3 6V3" }],
        ["path", { d: "M21 18v3h-3" }],
        ["path", { d: "M6 21H3v-3" }],
        ["path", { d: "M11 3h2" }],
        ["path", { d: "M11 21h2" }],
        ["path", { d: "M3 11v2" }],
        ["path", { d: "M21 11v2" }],
    ],

    "drag-drop": [
        ["path", { d: "M19 9V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4" }],
        ["path", { d: "M12 12l9.5 3.5-4 2-2 4z" }, "fill"],
    ],

    "scroll-page": [
        ["rect", { x: 6.5, y: 2.5, width: 11, height: 19, rx: 5.5 }, "fill"],
        ["path", { d: "M12 6.5v5" }, "cut"],
        ["path", { d: "M10 9.8l2 2 2-2" }, "cut"],
    ],

    "checkbox-list": [
        ["rect", { x: 3, y: 3.5, width: 6, height: 6, rx: 1.2 }, "fill"],
        ["rect", { x: 3, y: 14.5, width: 6, height: 6, rx: 1.2 }, "fill"],
        ["path", { d: "M4.8 6.5 5.8 7.5l1.7-2" }, "cut"],
        ["path", { d: "M13 6.5h8.5" }],
        ["path", { d: "M13 17.5h8.5" }],
    ],

    "radio-list": [
        ["circle", { cx: 6, cy: 6.5, r: 3.2 }],
        ["circle", { cx: 6, cy: 17.5, r: 3.2 }],
        ["path", { d: "M6 6.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M13 6.5h8.5" }],
        ["path", { d: "M13 17.5h8.5" }],
    ],
});

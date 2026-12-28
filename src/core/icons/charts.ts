import { defineIcons } from "./types.ts";

export const charts = defineIcons({
    "bar-chart": [
        ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }],
        ["path", { d: "M8 17v-4" }],
        ["path", { d: "M12.5 17V7" }],
        ["path", { d: "M17 17v-7" }],
    ],

    "bar-chart-horizontal": [
        ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }],
        ["path", { d: "M7 7h6" }],
        ["path", { d: "M7 11.5h11" }],
        ["path", { d: "M7 16h8" }],
    ],

    "line-chart": [
        ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }],
        ["path", { d: "M7 15l4-4.5 3 3L19.5 7" }],
    ],

    "area-chart": [
        ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }],
        ["path", { d: "M7 17v-4l3.5-4 3 3L18 7.5V17z" }, "solid"],
    ],

    "pie-chart": [
        ["path", { d: "M21 12A9 9 0 1 1 12 3" }],
        ["path", { d: "M12 3a9 9 0 0 1 9 9h-9z" }, "fill"],
    ],

    "donut-chart": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["circle", { cx: 12, cy: 12, r: 4 }, "cut"],
        ["path", { d: "M12 3v5" }, "cut"],
        ["path", { d: "M15.5 14l4.3 2.5" }, "cut"],
    ],

    "scatter-chart": [
        ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }],
        ["path", { d: "M8 15h.01", strokeWidth: 3 }],
        ["path", { d: "M11 10.5h.01", strokeWidth: 3 }],
        ["path", { d: "M15 13h.01", strokeWidth: 3 }],
        ["path", { d: "M17.5 7.5h.01", strokeWidth: 3 }],
        ["path", { d: "M13 6.5h.01", strokeWidth: 3 }],
    ],

    gauge: [
        ["path", { d: "M4 18a9 9 0 1 1 16 0" }, "fill"],
        ["path", { d: "M12 14l4-4.5" }, "cut"],
        ["path", { d: "M12 14h.01", strokeWidth: 3.5 }, "cut"],
    ],

    table: [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M3 9h18" }, "cut"],
        ["path", { d: "M3 15h18" }, "cut"],
        ["path", { d: "M9.5 9v12" }, "cut"],
    ],

    kanban: [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M8 7.5v7" }, "cut"],
        ["path", { d: "M12 7.5v4" }, "cut"],
        ["path", { d: "M16 7.5v9" }, "cut"],
    ],

    presentation: [
        ["path", { d: "M2 3h20" }],
        ["path", { d: "M3.5 3v11a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2V3" }],
        ["path", { d: "M12 16v3" }],
        ["path", { d: "M8 21l4-2 4 2" }],
        ["path", { d: "M7.5 11.5l3-3 2 2 4-4" }],
    ],

    "radar-chart": [
        ["path", { d: "M12 3L20.227 7.75L20.227 17.25L12 22L3.773 17.25L3.773 7.75Z" }, "fill"],
        ["path", { d: "M12 6L15.464 10.5L17.196 15.5L12 15.5L7.67 15L8.969 10.75Z" }, "cut"],
    ],

    "funnel-chart": [
        ["rect", { x: 2.5, y: 3, width: 19, height: 4.5, rx: 1.5 }, "fill"],
        ["rect", { x: 5.5, y: 9.75, width: 13, height: 4.5, rx: 1.5 }, "fill"],
        ["rect", { x: 8.5, y: 16.5, width: 7, height: 4.5, rx: 1.5 }, "fill"],
    ],

    "bubble-chart": [
        ["circle", { cx: 8, cy: 15, r: 5 }, "fill"],
        ["circle", { cx: 17, cy: 7.5, r: 3.5 }, "fill"],
        ["circle", { cx: 18, cy: 18, r: 2 }, "fill"],
    ],

    "bar-chart-simple": [
        ["path", { d: "M6 20v-6" }],
        ["path", { d: "M12 20V4" }],
        ["path", { d: "M18 20V10" }],
    ],

    "chart-arrow-up": [
        ["path", { d: "M5 21v-3" }],
        ["path", { d: "M10 21v-5" }],
        ["path", { d: "M15 21v-7" }],
        ["path", { d: "M20 21v-9" }],
        ["path", { d: "M3.5 12l6-6 3 3 7-6.5" }],
        ["path", { d: "M15.5 2.5h4v4" }],
    ],

    "waterfall-chart": [
        ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }],
        ["path", { d: "M7.5 17v-5" }],
        ["path", { d: "M11 12V7" }],
        ["path", { d: "M14.5 7v3.5" }],
        ["path", { d: "M18 10.5V17" }],
    ],

    "gantt-chart": [
        ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }],
        ["path", { d: "M7 6.5h5" }],
        ["path", { d: "M10 11h6" }],
        ["path", { d: "M14 15.5h5" }],
    ],

    treemap: [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M12 3v18" }, "cut"],
        ["path", { d: "M12 11h9" }, "cut"],
        ["path", { d: "M16.5 11v10" }, "cut"],
        ["path", { d: "M3 14h9" }, "cut"],
    ],

    heatmap: [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M9 3v18" }, "cut"],
        ["path", { d: "M15 3v18" }, "cut"],
        ["path", { d: "M3 9h18" }, "cut"],
        ["path", { d: "M3 15h18" }, "cut"],
        ["rect", { x: 9, y: 3, width: 6, height: 6, strokeWidth: 0 }, "inlay"],
        ["rect", { x: 3, y: 9, width: 6, height: 6, strokeWidth: 0 }, "inlay"],
        ["rect", { x: 15, y: 15, width: 6, height: 6, strokeWidth: 0 }, "inlay"],
    ],

    "line-chart-multi": [
        ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }],
        ["path", { d: "M7 11l3.5-4 3.5 3 5-5" }],
        ["path", { d: "M7 17l3.5-3 3.5 2 5-4.5" }],
    ],

    "line-chart-dots": [
        ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }],
        ["circle", { cx: 7.5, cy: 15.5, r: 1.6 }, "fill"],
        ["path", { d: "M9.164100588675687 13.00384911698647L9.835899411324313 11.99615088301353" }],
        ["circle", { cx: 11.5, cy: 9.5, r: 1.6 }, "fill"],
        ["path", { d: "M13.757730084120634 11.475513823605555L13.242269915879366 11.024486176394445" }, "cut"],
        ["circle", { cx: 15.5, cy: 13, r: 1.6 }, "fill"],
        ["path", { d: "M17.072292276993004 10.445025049886368L17.927707723006996 9.054974950113632" }],
        ["circle", { cx: 19.5, cy: 6.5, r: 1.6 }, "fill"],
    ],

    "spline-chart": [
        ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }],
        ["path", { d: "M7 16.5c2.5-9 4.5-9 6-4.5s3.5 4 6-6" }],
    ],

    poll: [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M7.5 8h5" }, "cut"],
        ["path", { d: "M7.5 12h9" }, "cut"],
        ["path", { d: "M7.5 16h3" }, "cut"],
    ],

    "bar-chart-square": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["path", { d: "M8 16.5V13" }, "cut"],
        ["path", { d: "M12 16.5v-9" }, "cut"],
        ["path", { d: "M16 16.5v-5" }, "cut"],
    ],

    analytics: [
        ["circle", { cx: 10.5, cy: 10.5, r: 7.5 }, "fill"],
        ["path", { d: "M16 16l5 5" }],
        ["path", { d: "M6.5 12.5l2.5-2.5 2 2 3-3.5" }, "cut"],
    ],

    histogram: [
        ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }],
        ["path", { d: "M7 17v-5h3V8h3V5h3v7h3v5" }],
    ],

    "box-plot": [
        ["path", { d: "M3 3v18h18" }],
        ["rect", { x: 7.5, y: 8, width: 4, height: 7, rx: 0.5 }, "fill"],
        ["path", { d: "M9.5 5v3" }],
        ["path", { d: "M9.5 15v2.5" }],
        ["rect", { x: 15, y: 6.5, width: 4, height: 6, rx: 0.5 }, "fill"],
        ["path", { d: "M17 4v2.5" }],
        ["path", { d: "M17 12.5V16" }],
        ["path", { d: "M7.5 11h4" }, "cut"],
        ["path", { d: "M15 9.5h4" }, "cut"],
    ],

    "stacked-bar-chart": [
        ["path", { d: "M3 3v18h18" }],
        ["rect", { x: 7, y: 11, width: 3.5, height: 7, rx: 0.5 }, "fill"],
        ["rect", { x: 13.5, y: 6, width: 3.5, height: 12, rx: 0.5 }, "fill"],
        ["path", { d: "M7 14.5h3.5" }, "cut"],
        ["path", { d: "M13.5 10h3.5" }, "cut"],
        ["path", { d: "M13.5 14.5h3.5" }, "cut"],
    ],

    "stacked-area-chart": [
        ["path", { d: "M3 3v18h18" }],
        ["path", { d: "M6.5 18v-4l4-2 4 1.5 5-3.5v8z" }, "fill"],
        ["path", { d: "M6.5 9.5l4-3 4 2 5-4.5" }],
    ],

    "step-chart": [
        ["path", { d: "M3 3v18h18" }],
        ["path", { d: "M7 16.5h3.5v-4h4v-4h4V5" }],
    ],

    "radial-chart": [
        ["path", { d: "M12 2.5a9.5 9.5 0 1 1-9.5 9.5" }],
        ["path", { d: "M12 6.5A5.5 5.5 0 1 1 7.5 15" }],
        ["path", { d: "M12 12h.01", strokeWidth: 2.4 }],
    ],

    "sunburst-chart": [
        ["circle", { cx: 12, cy: 12, r: 9.5 }],
        ["circle", { cx: 12, cy: 12, r: 4 }, "fill"],
        ["path", { d: "M12 2.5V8" }],
        ["path", { d: "M20 17l-4.5-3" }],
        ["path", { d: "M4 17l4.5-3" }],
        ["path", { d: "M20.5 7.5l-2 1" }],
    ],

    "sankey-chart": [
        ["path", { d: "M2.5 5c9 0 9 0 19 0" }],
        ["path", { d: "M2.5 9C11 9 12 12 21.5 12" }],
        ["path", { d: "M2.5 19c9 0 10-3 19-3" }],
        ["path", { d: "M2.5 14c8 0 9 5.5 19 5.5" }],
    ],

    "network-graph": [
        ["circle", { cx: 12, cy: 12, r: 2.5 }, "fill"],
        ["circle", { cx: 4.5, cy: 5, r: 2 }, "fill"],
        ["circle", { cx: 19.5, cy: 5.5, r: 2 }, "fill"],
        ["circle", { cx: 5, cy: 19, r: 2 }, "fill"],
        ["circle", { cx: 19, cy: 18.5, r: 2 }, "fill"],
        ["path", { d: "M6 6.5l4 3.5" }],
        ["path", { d: "M18 7l-4 3.5" }],
        ["path", { d: "M6.5 17.5l3.5-3.5" }],
        ["path", { d: "M17.5 17l-3.5-3" }],
    ],

    "venn-diagram": [
        ["circle", { cx: 9, cy: 12, r: 6.5 }],
        ["circle", { cx: 15, cy: 12, r: 6.5 }],
    ],

    "timeline-chart": [
        ["path", { d: "M2 12h20" }],
        ["circle", { cx: 6, cy: 12, r: 2 }, "fill"],
        ["circle", { cx: 12, cy: 12, r: 2 }, "fill"],
        ["circle", { cx: 18, cy: 12, r: 2 }, "fill"],
        ["path", { d: "M6 10V5" }],
        ["path", { d: "M12 14v5" }],
        ["path", { d: "M18 10V5" }],
    ],

    "chart-arrow-down": [
        ["path", { d: "M3 3v18h18" }],
        ["path", { d: "M7 7l4 5 3-2.5 5.5 6" }],
        ["path", { d: "M19.5 11.5v4H15.5" }],
    ],

    kpi: [
        ["rect", { x: 2.5, y: 4, width: 19, height: 16, rx: 2 }, "fill"],
        ["path", { d: "M6 15.5a6 6 0 0 1 12 0" }, "cut"],
        ["path", { d: "M12 15.5l2.5-3" }, "cut"],
    ],

    "polar-chart": [
        ["path", { d: "M12 12V2.5a9.5 9.5 0 0 1 8.2 4.75z" }, "fill"],
        ["path", { d: "M12 12l6 3.5a7 7 0 0 1-6 3.5z" }, "fill"],
        ["path", { d: "M12 12H7a5 5 0 0 1 2.5-4.3z" }, "fill"],
        ["path", { d: "M12 21.5A9.5 9.5 0 0 1 6 4.6" }],
    ],

    "bullet-chart": [
        ["rect", { x: 2.5, y: 4, width: 19, height: 6, rx: 1 }, "fill"],
        ["path", { d: "M5.5 7h8" }, "cut"],
        ["rect", { x: 2.5, y: 14, width: 19, height: 6, rx: 1 }, "fill"],
        ["path", { d: "M5.5 17h11" }, "cut"],
    ],
});

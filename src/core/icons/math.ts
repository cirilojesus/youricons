import { defineIcons } from "./types.ts";

export const math = defineIcons({
    "plus-minus": [
        ["path", { d: "M12 4v9" }],
        ["path", { d: "M7.5 8.5h9" }],
        ["path", { d: "M7.5 19h9" }],
    ],

    divide: [
        ["path", { d: "M5 12h14" }],
        ["path", { d: "M12 6.5h.01", strokeWidth: 3.2 }],
        ["path", { d: "M12 17.5h.01", strokeWidth: 3.2 }],
    ],

    equal: [
        ["path", { d: "M5 9h14" }],
        ["path", { d: "M5 15h14" }],
    ],

    "not-equal": [
        ["path", { d: "M5 9h14" }],
        ["path", { d: "M5 15h14" }],
        ["path", { d: "M16 4.5 8 19.5" }],
    ],

    infinity: [
        ["path", { d: "M12 12c-2-2.7-3.6-4-5.5-4a4 4 0 0 0 0 8c1.9 0 3.5-1.3 5.5-4s3.6-4 5.5-4a4 4 0 0 1 0 8c-1.9 0-3.5-1.3-5.5-4z" }, "fill"],
    ],

    sigma: [
        ["path", { d: "M18 6.5V4H6l6.5 8L6 20h12v-2.5" }],
    ],

    pi: [
        ["path", { d: "M4 7h16" }],
        ["path", { d: "M9 7v13" }],
        ["path", { d: "M15.5 7v10a3 3 0 0 0 3 3" }],
    ],

    "square-root": [
        ["path", { d: "M3 13h3l3.5 7.5L15 4h6" }],
    ],

    function: [
        ["path", { d: "M15.5 4h-1.5a3 3 0 0 0-3 3v11a3 3 0 0 1-3 3H6.5" }],
        ["path", { d: "M7.5 11h8" }],
    ],

    "math-operations": [
        ["path", { d: "M7 3.5v7" }],
        ["path", { d: "M3.5 7h7" }],
        ["path", { d: "M14 7h7" }],
        ["path", { d: "M4.5 15.5l5 5" }],
        ["path", { d: "M9.5 15.5l-5 5" }],
        ["path", { d: "M14 16h7" }],
        ["path", { d: "M14 20h7" }],
    ],

    "greater-than": [
        ["path", { d: "M6.5 5l11 7-11 7" }],
    ],

    "less-than": [
        ["path", { d: "M17.5 5l-11 7 11 7" }],
    ],

    "greater-than-equal": [
        ["path", { d: "M6.5 3.5l11 6-11 6" }],
        ["path", { d: "M6.5 20.5h11" }],
    ],

    "less-than-equal": [
        ["path", { d: "M17.5 3.5l-11 6 11 6" }],
        ["path", { d: "M6.5 20.5h11" }],
    ],

    "approximately-equal": [
        ["path", { d: "M4.5 9.5c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0" }],
        ["path", { d: "M4.5 16c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0" }],
    ],

    integral: [
        ["path", { d: "M17 4.5c-.5-1-1.4-1.5-2.4-1.5-1.6 0-2.6 1.2-2.6 3v12c0 1.8-1 3-2.6 3-1 0-1.9-.5-2.4-1.5" }],
    ],

    angle: [
        ["path", { d: "M20.5 19.5H4L15.5 4.5" }],
        ["path", { d: "M10.5 19.5a6.5 6.5 0 0 0-2.55-5.15" }],
    ],

    parentheses: [
        ["path", { d: "M8.5 3.5c-4.5 4.5-4.5 12.5 0 17" }],
        ["path", { d: "M15.5 3.5c4.5 4.5 4.5 12.5 0 17" }],
    ],

    "empty-set": [
        ["path", { d: "M18.5 12a6.5 6.5 0 1 0-13 0 6.5 6.5 0 1 0 13 0" }],
        ["path", { d: "M17.5 3 6.5 21" }],
    ],

    perpendicular: [
        ["path", { d: "M4 20h16" }],
        ["path", { d: "M12 20V4" }],
    ],

    parallel: [
        ["path", { d: "M10 4 7.5 20" }],
        ["path", { d: "M16.5 4 14 20" }],
    ],

    union: [
        ["path", { d: "M6 4.5V12a6 6 0 0 0 12 0V4.5" }],
    ],

    intersection: [
        ["path", { d: "M6 19.5V12a6 6 0 0 1 12 0v7.5" }],
    ],

    subset: [
        ["path", { d: "M19 5.5h-7a6.5 6.5 0 0 0 0 13h7" }],
    ],

    "element-of": [
        ["path", { d: "M19 5.5h-7a6.5 6.5 0 0 0 0 13h7" }],
        ["path", { d: "M5.5 12H19" }],
    ],

    lambda: [
        ["path", { d: "M5.5 20.5l6.25-10.5" }],
        ["path", { d: "M5.5 3.5c2.2 0 3.5.9 4.5 3L17 20.5h1.5" }],
    ],

    "for-all": [
        ["path", { d: "M5 4l7 16 7-16" }],
        ["path", { d: "M8.1 11h7.8" }],
    ],

    exists: [
        ["path", { d: "M6 4h12v16H6" }],
        ["path", { d: "M8 12h10" }],
    ],

    "axis-xy": [
        ["path", { d: "M5 3.5V19h15.5" }],
        ["path", { d: "M2.5 6 5 3.5 7.5 6" }],
        ["path", { d: "M18 16.5l2.5 2.5-2.5 2.5" }],
    ],

    nabla: [
        ["path", { d: "M3 4.5h18L12 20.5z" }, "fill"],
    ],

    delta: [
        ["path", { d: "M12 3.5 21 19.5H3z" }, "fill"],
        ["path", { d: "M12 9.5l4 7H8z" }, "cut"],
    ],

    omega: [
        ["path", { d: "M3.5 20.5H9v-2a8 8 0 1 1 6 0v2h5.5" }],
    ],

    theta: [
        ["path", { d: "M18 12A6 9.5 0 1 1 6 12A6 9.5 0 1 1 18 12Z" }],
        ["path", { d: "M6 12h12" }],
    ],

    alpha: [
        ["path", { d: "M20 4c-2 8-5 15-10.5 15C6 19 4 16 4 12s2-7 5.5-7C15 5 16 19 20.5 19" }],
    ],

    beta: [
        ["path", { d: "M7 21.5V7.5a4.5 4.5 0 0 1 9 0c0 2.5-1.5 4-4 4 3.5 0 5 2 5 4.3A4.5 4.5 0 0 1 12.5 20c-2.5 0-4-.7-5.5-2" }],
    ],

    gamma: [
        ["path", { d: "M4.5 5C9 4 11 8 12 16" }],
        ["path", { d: "M19.5 4 12 16c-2 3-1.5 5.5 0 5.5s2-2.5 0-5.5" }],
    ],

    mu: [
        ["path", { d: "M6.5 21.5V5" }],
        ["path", { d: "M6.5 13c0 6 9 6 9 0V5v9c0 2.5 1 3.5 3 3" }],
    ],

    phi: [
        ["circle", { cx: 12, cy: 12, r: 6 }],
        ["path", { d: "M12 2.5v19" }],
    ],

    psi: [
        ["path", { d: "M12 2.5v19" }],
        ["path", { d: "M4 4.5V9a8 6.5 0 0 0 16 0V4.5" }],
    ],

    epsilon: [
        ["path", { d: "M17.5 6c-3-3-10-2-10 2 0 2.5 2 3.7 5 3.7-3.5 0-6 1.5-6 4.3 0 4.5 8.5 5.5 12 1.5" }],
    ],

    factorial: [
        ["path", { d: "M4 20.5v-10" }],
        ["path", { d: "M4 13c1.5-3 7-3.5 7 1v6.5" }],
        ["path", { d: "M18 3.5V15" }],
        ["path", { d: "M18 20h.01", strokeWidth: 2.4 }],
    ],

    fraction: [
        ["path", { d: "M4 12h16" }],
        ["path", { d: "M10.5 3.5 13 2.5V9" }],
        ["path", { d: "M9.5 16c.5-2 5-2 5 .3 0 1.7-3 2.7-5 5.2h5" }],
    ],

    "partial-derivative": [
        ["path", { d: "M7 5c4-3.5 10.5-1 10.5 7.5 0 5-2.5 8.5-6 8.5-3 0-5-2-5-5s2-5.5 5-5.5c3 0 5 1.5 6 4" }],
    ],

    "double-integral": [
        ["path", { d: "M4 19.5c3 2 4-1 4-4v-7c0-3 1-6 4-4" }],
        ["path", { d: "M12 19.5c3 2 4-1 4-4v-7c0-3 1-6 4-4" }],
    ],

    "nth-root": [
        ["path", { d: "M2.5 13.5H5l3.5 7L13 5h8.5" }],
        ["path", { d: "M3 5.5c.5-1.5 3-1.5 3 0L3.3 9H6" }],
    ],

    "logical-and": [
        ["path", { d: "M4.5 19.5 12 4.5l7.5 15" }],
    ],

    "logical-or": [
        ["path", { d: "M4.5 4.5 12 19.5l7.5-15" }],
    ],

    "logical-not": [
        ["path", { d: "M4 9.5h16v6" }],
    ],

    implies: [
        ["path", { d: "M3 9h13" }],
        ["path", { d: "M3 15h13" }],
        ["path", { d: "M14 5l7 7-7 7" }],
    ],

    "if-and-only-if": [
        ["path", { d: "M7 9h10" }],
        ["path", { d: "M7 15h10" }],
        ["path", { d: "M8.5 5l-7 7 7 7" }],
        ["path", { d: "M15.5 5l7 7-7 7" }],
    ],

    therefore: [
        ["path", { d: "M12 6.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M5.5 17.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M18.5 17.5h.01", strokeWidth: 2.4 }],
    ],

    because: [
        ["path", { d: "M12 17.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M5.5 6.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M18.5 6.5h.01", strokeWidth: 2.4 }],
    ],

    "proportional-to": [
        ["path", { d: "M21 7.5c-5-1-8 9.5-13 9.5a5 5 0 0 1 0-10c5 0 8 10.5 13 9.5" }],
    ],

    congruent: [
        ["path", { d: "M4 7.5C8 3.5 15.5 11 20 6.5" }],
        ["path", { d: "M4 13h16" }],
        ["path", { d: "M4 18.5h16" }],
    ],

    "degree-celsius": [
        ["circle", { cx: 5.5, cy: 6, r: 2.5 }],
        ["path", { d: "M21 8.5a6 6.5 0 1 0 0 8" }],
    ],

    "degree-fahrenheit": [
        ["circle", { cx: 5.5, cy: 6, r: 2.5 }],
        ["path", { d: "M12 20V5h9" }],
        ["path", { d: "M12 12h7" }],
    ],

    matrix: [
        ["path", { d: "M7 3H3.5v18H7" }],
        ["path", { d: "M17 3h3.5v18H17" }],
        ["path", { d: "M9 8.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M15 8.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M9 15.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M15 15.5h.01", strokeWidth: 2.4 }],
    ],
});

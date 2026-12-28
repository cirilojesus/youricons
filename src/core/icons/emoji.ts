import { defineIcons } from "./types.ts";

export const emoji = defineIcons({
    "face-neutral": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M9 9.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M15 9.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M9 15h6" }, "cut"],
    ],

    "face-happy": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M7.5 10.5a1.75 1.75 0 0 1 3.5 0" }, "cut"],
        ["path", { d: "M13 10.5a1.75 1.75 0 0 1 3.5 0" }, "cut"],
        ["path", { d: "M8 14a4.5 4.5 0 0 0 8 0" }, "cut"],
    ],

    "face-laugh": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M7.5 9.5a1.75 1.75 0 0 1 3.5 0" }, "cut"],
        ["path", { d: "M13 9.5a1.75 1.75 0 0 1 3.5 0" }, "cut"],
        ["path", { d: "M7.5 13h9a4.5 4.5 0 0 1-9 0z" }, "cut"],
    ],

    "face-grin": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M9 9.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M15 9.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M7.5 13h9a4.5 4.5 0 0 1-9 0z" }, "cut"],
    ],

    "face-wink": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M9 9.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M13.5 9.5h3" }, "cut"],
        ["path", { d: "M8.5 14.5a4.5 4.5 0 0 0 7 0" }, "cut"],
    ],

    "face-love": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M8.8 11.6C7.425 10.725 6.55 9.85 6.55 8.85A1.188 1.188 0 0 1 8.8 8.225A1.188 1.188 0 0 1 11.05 8.85C11.05 9.85 10.175 10.725 8.8 11.6Z", strokeWidth: 0 }, "inlay"],
        ["path", { d: "M15.2 11.6C13.825 10.725 12.95 9.85 12.95 8.85A1.188 1.188 0 0 1 15.2 8.225A1.188 1.188 0 0 1 17.45 8.85C17.45 9.85 16.575 10.725 15.2 11.6Z", strokeWidth: 0 }, "inlay"],
        ["path", { d: "M8.5 14.5a4.5 4.5 0 0 0 7 0" }, "cut"],
    ],

    "face-kiss": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M9 9.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M15 9.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M11 12.5h.8a1.2 1.2 0 0 1 0 2.4h-.3M11.5 14.9h.3a1.2 1.2 0 0 1 0 2.4H11" }, "cut"],
    ],

    "face-surprised": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M9 9.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M15 9.5h.01", strokeWidth: 2.5 }, "cut"],
        ["circle", { cx: 12, cy: 15.5, r: 1.75 }, "cut"],
    ],

    "face-angry": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M7.5 7.5l3 1.5" }, "cut"],
        ["path", { d: "M16.5 7.5l-3 1.5" }, "cut"],
        ["path", { d: "M9 11.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M15 11.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M9 16.5a4 4 0 0 1 6 0" }, "cut"],
    ],

    "face-sad-tear": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M9 9.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M15 9.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M9.5 17a3.5 3.5 0 0 1 5 0" }, "cut"],
        ["path", { d: "M16.5 12.2c.9 1.3 1.4 2 1.4 2.6a1.4 1.4 0 0 1-2.8 0c0-.6.5-1.3 1.4-2.6z", strokeWidth: 0 }, "inlay"],
    ],

    "face-cry": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M7.5 9.5h3" }, "cut"],
        ["path", { d: "M13.5 9.5h3" }, "cut"],
        ["path", { d: "M9 17a4 4 0 0 1 6 0" }, "cut"],
        ["path", { d: "M7.5 11.8c.9 1.3 1.4 2 1.4 2.6a1.4 1.4 0 0 1-2.8 0c0-.6.5-1.3 1.4-2.6z", strokeWidth: 0 }, "inlay"],
        ["path", { d: "M16.5 11.8c.9 1.3 1.4 2 1.4 2.6a1.4 1.4 0 0 1-2.8 0c0-.6.5-1.3 1.4-2.6z", strokeWidth: 0 }, "inlay"],
    ],

    "face-cool": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M5.5 8.5h5.5v1.5a2.5 2.5 0 0 1-2.5 2.5h-.5A2.5 2.5 0 0 1 5.5 10z", strokeWidth: 0 }, "inlay"],
        ["path", { d: "M13 8.5h5.5V10a2.5 2.5 0 0 1-2.5 2.5h-.5A2.5 2.5 0 0 1 13 10z", strokeWidth: 0 }, "inlay"],
        ["path", { d: "M10.5 9h3", strokeWidth: 1.5 }, "cut"],
        ["path", { d: "M9 15.5a4 4 0 0 0 6 0" }, "cut"],
    ],

    "face-tongue": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M9 9.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M15 9.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M8 13.5h8" }, "cut"],
        ["path", { d: "M10.5 13.5v1.5a1.5 1.5 0 0 0 3 0v-1.5" }, "cut"],
    ],

    "face-confused": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M9 9.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M15 9.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M8 16c1.3-1.2 2.7-1.2 4 0s2.7 1.2 4 0" }, "cut"],
    ],

    "face-smirk": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M9 9.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M15 9.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M9.5 15.5c2 .6 4 0 5.5-1.8" }, "cut"],
    ],

    "face-grimace": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M9 9.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M15 9.5h.01", strokeWidth: 2.5 }, "cut"],
        ["rect", { x: 7.5, y: 13, width: 9, height: 4, rx: 2 }, "cut"],
        ["path", { d: "M7.5 15h9", strokeWidth: 1.5 }, "cut"],
    ],

    "face-dizzy": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M7.5 8l3 3" }, "cut"],
        ["path", { d: "M10.5 8l-3 3" }, "cut"],
        ["path", { d: "M13.5 8l3 3" }, "cut"],
        ["path", { d: "M16.5 8l-3 3" }, "cut"],
        ["circle", { cx: 12, cy: 15.5, r: 1.5 }, "cut"],
    ],

    "face-sleep": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M7.5 10a1.75 1.75 0 0 0 3.5 0" }, "cut"],
        ["path", { d: "M13 10a1.75 1.75 0 0 0 3.5 0" }, "cut"],
        ["path", { d: "M10.5 15.5h3" }, "cut"],
    ],

    "face-expressionless": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M7.5 10h3" }, "cut"],
        ["path", { d: "M13.5 10h3" }, "cut"],
        ["path", { d: "M9 15h6" }, "cut"],
    ],

    "face-angel": [
        ["circle", { cx: 12, cy: 13.5, r: 8 }, "area"],
        ["path", { d: "M18.112 8.338C19.326 9.776 20 11.603 20 13.5C20 15.622 19.157 17.657 17.657 19.157C16.157 20.657 14.122 21.5 12 21.5C9.878 21.5 7.843 20.657 6.343 19.157C4.843 17.657 4 15.622 4 13.5C4 11.603 4.674 9.776 5.888 8.338" }],
        ["path", { d: "M5.5 4.5c0-1 2.9-1.8 6.5-1.8s6.5.8 6.5 1.8-2.9 1.8-6.5 1.8-6.5-.8-6.5-1.8z", strokeWidth: 4 }, "gap"],
        ["path", { d: "M6 4.5c0-.9 2.7-1.6 6-1.6s6 .7 6 1.6-2.7 1.6-6 1.6-6-.7-6-1.6z" }, "fill"],
        ["path", { d: "M9 11.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M15 11.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M8.8 16a4 4 0 0 0 6.4 0" }, "cut"],
    ],

    "face-smile-plus": [
        ["path", { d: "M20 13a8.5 8.5 0 1 1-8.5-8.5" }],
        ["path", { d: "M8.5 11h.01", strokeWidth: 2.5 }],
        ["path", { d: "M14.5 11h.01", strokeWidth: 2.5 }],
        ["path", { d: "M8 15.5a4.5 4.5 0 0 0 7 0" }],
        ["path", { d: "M19 2v6" }],
        ["path", { d: "M16 5h6" }],
    ],

    "face-devil": [
        ["path", { d: "M5.5 6 4 2.5l4 1.5" }],
        ["path", { d: "M18.5 6 20 2.5l-4 1.5" }],
        ["circle", { cx: 12, cy: 12.5, r: 8.5 }, "fill"],
        ["path", { d: "M8 10l2 1" }, "cut"],
        ["path", { d: "M16 10l-2 1" }, "cut"],
        ["path", { d: "M8 15c2.3 2 5.7 2 8 0" }, "cut"],
    ],

    "face-nerd": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["circle", { cx: 8.5, cy: 10.5, r: 2.5 }, "cut"],
        ["circle", { cx: 15.5, cy: 10.5, r: 2.5 }, "cut"],
        ["path", { d: "M11 10.5h2" }, "cut"],
        ["path", { d: "M9 16c2 1.3 4 1.3 6 0" }, "cut"],
    ],

    "face-star-eyes": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M8.5 7.78l.599 1.395 1.512.139-1.141 1.001.335 1.481L8.5 11.02l-1.305.776.335-1.481-1.141-1.001 1.512-.139Z" }, "cut"],
        ["path", { d: "M15.5 7.78l.599 1.395 1.512.139-1.141 1.001.335 1.481-1.305-.776-1.305.776.335-1.481-1.141-1.001 1.512-.139Z" }, "cut"],
        ["path", { d: "M8 15c2.3 2 5.7 2 8 0" }, "cut"],
    ],

    "face-money": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M9.655 9.065c-.22-.44-.66-.605-1.155-.605-.715 0-1.21.33-1.21.77 0 1.155 2.475.385 2.475 1.54 0 .495-.55.77-1.265.77-.55 0-1.045-.22-1.265-.66" }, "cut"],
        ["path", { d: "M8.5 7.8v.66" }, "cut"],
        ["path", { d: "M8.5 11.54v.66" }, "cut"],
        ["path", { d: "M16.655 9.065c-.22-.44-.66-.605-1.155-.605-.715 0-1.21.33-1.21.77 0 1.155 2.475.385 2.475 1.54 0 .495-.55.77-1.265.77-.55 0-1.045-.22-1.265-.66" }, "cut"],
        ["path", { d: "M15.5 7.8v.66" }, "cut"],
        ["path", { d: "M15.5 11.54v.66" }, "cut"],
        ["path", { d: "M8 16c2.3 1.5 5.7 1.5 8 0" }, "cut"],
    ],

    "face-thinking": [
        ["circle", { cx: 12, cy: 11, r: 8.5 }, "fill"],
        ["path", { d: "M9 10h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M15 10h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M14 7l2-.5" }, "cut"],
        ["path", { d: "M10 14.5c1.5-.8 3-.8 4 0" }, "cut"],
        ["path", { d: "M7 21.5l3-3.5" }],
    ],

    "face-zany": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["circle", { cx: 9, cy: 9.5, r: 2 }, "cut"],
        ["path", { d: "M15.5 9.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M8 14.5h8" }, "cut"],
        ["path", { d: "M11 14.5v1.5a2 2 0 0 0 4 0v-1.5" }, "cut"],
    ],

    "face-eye-roll": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["circle", { cx: 8.5, cy: 10, r: 2.3 }, "cut"],
        ["circle", { cx: 15.5, cy: 10, r: 2.3 }, "cut"],
        ["path", { d: "M8.5 8.7h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M15.5 8.7h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M9 16.5h6" }, "cut"],
    ],

    "face-shush": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M9 9h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M15 9h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M9.5 14h5" }, "cut"],
        ["path", { d: "M12 11.5v6" }, "cut"],
    ],

    "face-zipper-mouth": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M9 9.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M15 9.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M7.5 15h9" }, "cut"],
        ["path", { d: "M9.5 13.8v2.4" }, "cut"],
        ["path", { d: "M12 13.8v2.4" }, "cut"],
        ["path", { d: "M14.5 13.8v2.4" }, "cut"],
    ],

    "face-cold": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M9 9.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M15 9.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M7.5 15.5 9 14l1.5 1.5L12 14l1.5 1.5L15 14l1.5 1.5" }, "cut"],
    ],

    "face-hot": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M7.5 9.5 10 10" }, "cut"],
        ["path", { d: "M16.5 9.5 14 10" }, "cut"],
        ["path", { d: "M9.5 14h5" }, "cut"],
        ["path", { d: "M10 14v2a2 2 0 0 0 4 0v-2" }, "cut"],
    ],

    "face-sick": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M9 10h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M15 10h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M8.5 16c1.5-1.5 4-1.5 5.5-.5" }, "cut"],
        ["path", { d: "M14 15.5l3.5-3" }, "cut"],
    ],

    "face-cowboy": [
        ["path", { d: "M4.8 11a8 8 0 1 0 14.4 0" }],
        ["path", { d: "M2 10c5 2 15 2 20 0" }],
        ["path", { d: "M7 9.5C7 6 7.5 3 9.5 3c1 0 1.5 1 2.5 1s1.5-1 2.5-1c2 0 2.5 3 2.5 6.5-3 .7-7 .7-10 0z" }, "fill"],
        ["path", { d: "M9.5 14h.01", strokeWidth: 2.4 }],
        ["path", { d: "M14.5 14h.01", strokeWidth: 2.4 }],
        ["path", { d: "M9 17c2 1.3 4 1.3 6 0" }],
    ],

    "face-monocle": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M8.5 10h.01", strokeWidth: 2.4 }, "cut"],
        ["circle", { cx: 15, cy: 10.5, r: 2.5 }, "cut"],
        ["path", { d: "M17.5 11v4.5" }, "cut"],
        ["path", { d: "M9 16h4" }, "cut"],
    ],

    "face-sleepy": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M7.5 10.5h3" }, "cut"],
        ["path", { d: "M13.5 10.5h3" }, "cut"],
        ["circle", { cx: 12, cy: 15.5, r: 1.8 }, "cut"],
    ],

    "face-upside-down": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M9 15h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M15 15h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M8 9.5c2.3-2 5.7-2 8 0" }, "cut"],
    ],

    "face-worried": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M7.5 9 9.5 8" }, "cut"],
        ["path", { d: "M16.5 9l-2-1" }, "cut"],
        ["path", { d: "M9 11.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M15 11.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M8.5 17c2-2 5-2 7 0" }, "cut"],
    ],

    "face-unamused": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M7.5 9h3" }, "cut"],
        ["path", { d: "M13.5 9h3" }, "cut"],
        ["path", { d: "M9.5 11h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M15.5 11h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M9 16.5c1.5-1 4-1 6 0" }, "cut"],
    ],

    "face-party": [
        ["circle", { cx: 11, cy: 13.5, r: 7.5 }, "fill"],
        ["path", { d: "M7 7.5 13 2l2 5.5" }],
        ["path", { d: "M8.7 12.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M13.3 12.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M8.5 16c1.5 1.3 3.5 1.3 5 0" }, "cut"],
        ["path", { d: "M18.5 15.5l3.5-1" }],
        ["path", { d: "M19 4.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M21.5 9h.01", strokeWidth: 2.4 }],
    ],

    "face-blush": [
        ["circle", { cx: 12, cy: 12, r: 9 }, "fill"],
        ["path", { d: "M8 9.5c.7-.8 1.5-.8 2.2 0" }, "cut"],
        ["path", { d: "M13.8 9.5c.7-.8 1.5-.8 2.2 0" }, "cut"],
        ["path", { d: "M6.5 13h1" }, "cut"],
        ["path", { d: "M16.5 13h1" }, "cut"],
        ["path", { d: "M9.5 15.5c1.5 1 3.5 1 5 0" }, "cut"],
    ],

    poop: [
        ["path", { d: "M12 2.5c.5 2 4 2 4 5 0 .8-.3 1.5-.8 2 2 0 3.3 1.3 3.3 3 0 .8-.3 1.5-.8 2.2 2.3 0 3.8 1.3 3.8 3.3s-1.5 3.5-4 3.5H6.5c-2.5 0-4-1.5-4-3.5s1.5-3.3 3.8-3.3c-.5-.7-.8-1.4-.8-2.2 0-1.7 1.3-3 3.3-3C7 7 12 6 12 2.5z" }, "fill"],
        ["path", { d: "M9.5 13.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M14.5 13.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M9.5 17.5c1.5 1 3.5 1 5 0" }, "cut"],
    ],
});

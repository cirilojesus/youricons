import { defineIcons } from "./types.ts";

export const social = defineIcons({
    "heart-broken": [
        ["path", { d: "M12 20.5C6.5 17 3 13.5 3 9.5A4.75 4.75 0 0 1 12 7A4.75 4.75 0 0 1 21 9.5C21 13.5 17.5 17 12 20.5Z" }, "fill"],
        ["path", { d: "M12 7l-1.8 4.2 3.3 2.3-1.5 4" }, "cut"],
    ],

    hearts: [
        ["path", { d: "M9.5 19.76C5.54 17.24 3.02 14.72 3.02 11.84A3.42 3.42 0 0 1 9.5 10.04A3.42 3.42 0 0 1 15.98 11.84C15.98 14.72 13.46 17.24 9.5 19.76Z" }, "fill"],
        ["path", { d: "M17.8 10C15.6 8.6 14.2 7.2 14.2 5.6A1.9 1.9 0 0 1 17.8 4.6A1.9 1.9 0 0 1 21.4 5.6C21.4 7.2 20 8.6 17.8 10Z" }, "fill"],
    ],

    facebook: [
        ["circle", { cx: 12, cy: 12, r: 9 }, "solid"],
        ["path", { d: "M13.4 22.5V14h2.7l.4-3.1h-3.1V8.9c0-.9.3-1.5 1.6-1.5h1.6V4.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.3H7.6V14h2.6v8.5z", strokeWidth: 0 }, "hole"],
    ],

    instagram: [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 5 }, "fill"],
        ["circle", { cx: 12, cy: 12, r: 4 }, "cut"],
        ["path", { d: "M17.25 6.75h.01", strokeWidth: 2.5 }, "cut"],
    ],

    "x-twitter": [
        ["path", { d: "M4 3.5h4.5L20 20.5h-4.5z", strokeWidth: 1.6 }, "fill"],
        ["path", { d: "M20 3.5l-6.6 7.3", strokeWidth: 1.8 }],
        ["path", { d: "M4 20.5l6.6-7.3", strokeWidth: 1.8 }],
    ],

    youtube: [
        ["rect", { x: 2.5, y: 5.5, width: 19, height: 13, rx: 3.5 }, "solid"],
        ["path", { d: "M10 8.8v6.4l5.6-3.2z", strokeWidth: 0 }, "hole"],
    ],

    whatsapp: [
        ["path", { d: "M12 21.5a9.5 9.5 0 1 0-8.1-4.6L2.5 21.5l4.7-1.3a9.5 9.5 0 0 0 4.8 1.3z" }, "fill"],
        ["path", { d: "M9 7.2c.3-.3.8-.3 1 0l1 2.2c.1.3 0 .6-.2.9l-.6.7a7.3 7.3 0 0 0 3.8 3.8l.7-.6c.3-.2.6-.3.9-.2l2.2 1c.3.2.3.7 0 1-.7.8-1.7 1.3-2.8 1-3.3-.9-5.8-3.4-6.7-6.7-.3-1.1.2-2.1 1-2.8z", strokeWidth: 0 }, "inlay"],
    ],

    telegram: [
        ["circle", { cx: 12, cy: 12, r: 9 }, "solid"],
        ["path", { d: "M5.4 11.7 16.9 7.2c.6-.2 1.1.2.9.9l-2 9.3c-.1.6-.8.9-1.3.5l-3-2.3-1.5 1.5c-.2.2-.6.1-.6-.2l.2-2.6 5-4.5-6.3 3.9-2.8-.9c-.6-.2-.6-.8.1-1.1z", strokeWidth: 0 }, "hole"],
    ],

    linkedin: [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2.5 }, "solid"],
        ["rect", { x: 5.5, y: 9.5, width: 3, height: 9, strokeWidth: 0 }, "hole"],
        ["circle", { cx: 7, cy: 6.4, r: 1.75, strokeWidth: 0 }, "hole"],
        ["path", { d: "M10.8 9.5h2.9v1.3c.5-.9 1.6-1.6 3-1.6 2.4 0 3.3 1.5 3.3 3.9v5.4h-3v-4.8c0-1.1-.3-1.9-1.4-1.9s-1.8.8-1.8 1.9v4.8h-3z", strokeWidth: 0 }, "hole"],
    ],

    tiktok: [
        ["path", { d: "M16.6 2.5c.4 2.6 2 4.2 4.4 4.5v3.3c-1.6 0-3.1-.5-4.4-1.4v6.6a6.1 6.1 0 1 1-6.1-6.1h.5v3.4a2.8 2.8 0 1 0 2.3 2.7V2.5z", strokeWidth: 0 }, "solid"],
    ],

    github: [
        ["circle", { cx: 12, cy: 12, r: 9 }, "solid"],
        ["path", { d: "M9.2 21.5v-3.2c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v3.4z", strokeWidth: 0 }, "hole"],
    ],

    discord: [
        ["path", { d: "M19.3 5.3A16.5 16.5 0 0 0 15 4l-.6 1.1a15.3 15.3 0 0 0-4.8 0L9 4a16.5 16.5 0 0 0-4.3 1.3C2 9.4 1.3 13.4 1.6 17.3A16.7 16.7 0 0 0 6.8 20l1.1-1.8c-.6-.2-1.2-.5-1.7-.8l.4-.3a12 12 0 0 0 10.8 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.8a16.7 16.7 0 0 0 5.2-2.7c.4-4.5-.7-8.5-3.1-12z", strokeWidth: 0 }, "solid"],
        ["circle", { cx: 8.6, cy: 12.8, r: 1.8, strokeWidth: 0 }, "hole"],
        ["circle", { cx: 15.4, cy: 12.8, r: 1.8, strokeWidth: 0 }, "hole"],
    ],

    twitch: [
        ["path", { d: "M4 3h16v11l-4.5 4.5H12l-3 3v-3H4z" }, "fill"],
        ["path", { d: "M11 7.5v4" }, "cut"],
        ["path", { d: "M15.5 7.5v4" }, "cut"],
    ],

    spotify: [
        ["circle", { cx: 12, cy: 12, r: 9 }, "solid"],
        ["path", { d: "M6.8 9.3c3.7-1.1 7.8-.8 11 1.1", strokeWidth: 1.9 }, "hole"],
        ["path", { d: "M7.4 12.8c3-.8 6.2-.5 8.8 1", strokeWidth: 1.6 }, "hole"],
        ["path", { d: "M8 16c2.4-.6 4.7-.4 6.8.8", strokeWidth: 1.3 }, "hole"],
    ],

    reddit: [
        ["circle", { cx: 12, cy: 14, r: 6.5 }, "solid"],
        ["circle", { cx: 4.8, cy: 11.2, r: 1 }, "solid"],
        ["circle", { cx: 19.2, cy: 11.2, r: 1 }, "solid"],
        ["circle", { cx: 9.2, cy: 13.5, r: 1.3, strokeWidth: 0 }, "hole"],
        ["circle", { cx: 14.8, cy: 13.5, r: 1.3, strokeWidth: 0 }, "hole"],
        ["path", { d: "M9.2 17a4.5 4.5 0 0 0 5.6 0", strokeWidth: 1.3 }, "hole"],
        ["path", { d: "M12 6.5l1.2-4 4.3 1", strokeWidth: 1.5 }],
        ["path", { d: "M18.5 3.8h.01", strokeWidth: 3.2 }],
    ],

    pinterest: [
        ["circle", { cx: 12, cy: 12, r: 9 }, "solid"],
        ["path", { d: "M10.5 21.5l1.5-6.2c.5.9 1.6 1.4 2.7 1.4 3.4 0 5.4-3 5.4-6.6C20.1 7 17.2 4.5 13.3 4.5 8.6 4.5 6 7.8 6 11c0 1.4.6 3.2 1.8 3.7.2.1.3 0 .4-.2l.3-1.3c0-.2 0-.3-.1-.4-.4-.5-.7-1.3-.7-2.1 0-2.6 2-5.2 5.4-5.2 2.9 0 5 2 5 4.8 0 3.2-1.6 5.4-3.7 5.4-1.2 0-2-1-1.8-2.2.3-1.4 1-2.9 1-4 0-.9-.5-1.7-1.6-1.7-1.2 0-2.2 1.3-2.2 3 0 1.1.4 1.8.4 1.8L8.8 20.5c-.1.4-.1.8-.1 1.2z", strokeWidth: 0 }, "hole"],
    ],

    google: [
        ["path", { d: "M20.2 10.3A8.5 8.5 0 1 1 17.8 6", strokeWidth: 3 }],
        ["path", { d: "M12.5 11.5H20.5", strokeWidth: 3 }],
    ],

    "apple-logo": [
        ["path", { d: "M16.4 12.7c0-2.5 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.5-1-2.5-3.9z", strokeWidth: 0 }, "solid"],
        ["path", { d: "M14.1 5.5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4z", strokeWidth: 0 }, "solid"],
    ],

    android: [
        ["path", { d: "M3 18a9 9 0 0 1 18 0z", strokeWidth: 0 }, "solid"],
        ["path", { d: "M7 10.5 5 7", strokeWidth: 1.5 }],
        ["path", { d: "M17 10.5 19 7", strokeWidth: 1.5 }],
        ["circle", { cx: 8.5, cy: 14.5, r: 1.2, strokeWidth: 0 }, "hole"],
        ["circle", { cx: 15.5, cy: 14.5, r: 1.2, strokeWidth: 0 }, "hole"],
    ],

    windows: [
        ["rect", { x: 3, y: 3, width: 8.5, height: 8.5, rx: 0.5, strokeWidth: 0 }, "solid"],
        ["rect", { x: 12.5, y: 3, width: 8.5, height: 8.5, rx: 0.5, strokeWidth: 0 }, "solid"],
        ["rect", { x: 3, y: 12.5, width: 8.5, height: 8.5, rx: 0.5, strokeWidth: 0 }, "solid"],
        ["rect", { x: 12.5, y: 12.5, width: 8.5, height: 8.5, rx: 0.5, strokeWidth: 0 }, "solid"],
    ],

    chrome: [
        ["circle", { cx: 12, cy: 12, r: 9.5 }, "fill"],
        ["circle", { cx: 12, cy: 12, r: 3.5 }, "cut"],
        ["path", { d: "M12 8.5h9" }, "cut"],
        ["path", { d: "M9 13.7 4.6 6" }, "cut"],
        ["path", { d: "M15 13.7l-4.4 7.7" }, "cut"],
    ],

    figma: [
        ["path", { d: "M8.5 2.5H12v7H8.5a3.5 3.5 0 0 1 0-7z" }],
        ["path", { d: "M12 2.5h3.5a3.5 3.5 0 0 1 0 7H12z" }],
        ["path", { d: "M8.5 9.5H12v7H8.5a3.5 3.5 0 0 1 0-7z" }],
        ["circle", { cx: 15.5, cy: 13, r: 3.5 }],
        ["path", { d: "M8.5 16.5H12V20a3.5 3.5 0 1 1-3.5-3.5z" }],
    ],

    dribbble: [
        ["circle", { cx: 12, cy: 12, r: 9.5 }, "fill"],
        ["path", { d: "M7.5 3.7c3.5 4.2 6 9.5 7.2 16.9" }, "cut"],
        ["path", { d: "M2.6 10.4c5.2.4 10.2-.6 14.7-4.4" }, "cut"],
        ["path", { d: "M21.3 13.3c-4.3-1.2-9-.4-13.5 4.4" }, "cut"],
    ],

    git: [
        ["path", { d: "M12 2.5 21.5 12 12 21.5 2.5 12z", strokeWidth: 3 }, "solid"],
        ["path", { d: "M8.5 6l3.5 3.5v6", strokeWidth: 1.5 }, "hole"],
        ["path", { d: "M12 9.5l3.5 3.5", strokeWidth: 1.5 }, "hole"],
        ["circle", { cx: 12, cy: 15.7, r: 1.6, strokeWidth: 0 }, "hole"],
        ["circle", { cx: 15.6, cy: 13.1, r: 1.6, strokeWidth: 0 }, "hole"],
        ["circle", { cx: 12, cy: 9.5, r: 1.6, strokeWidth: 0 }, "gap"],
    ],

    "badge-check": [
        ["path", { d: "M12 2.5l2.4 1.8 3-.2.9 2.8 2.5 1.7-.9 2.9.9 2.9-2.5 1.7-.9 2.8-3-.2L12 21.5l-2.4-1.8-3 .2-.9-2.8-2.5-1.7.9-2.9-.9-2.9 2.5-1.7.9-2.8 3 .2z" }, "fill"],
        ["path", { d: "M8.5 12l2.5 2.5 4.5-5" }, "cut"],
    ],

    repost: [
        ["path", { d: "M7 3.5 4 6.5l3 3" }],
        ["path", { d: "M4 6.5h11a3 3 0 0 1 3 3V12" }],
        ["path", { d: "M17 20.5l3-3-3-3" }],
        ["path", { d: "M20 17.5H9a3 3 0 0 1-3-3V12" }],
    ],
});

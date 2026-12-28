import { defineIcons } from "./types.ts";

export const security = defineIcons({
    "lock-keyhole": [
        ["rect", { x: 4.5, y: 11, width: 15, height: 10, rx: 2 }, "fill"],
        ["path", { d: "M8 11V7a4 4 0 0 1 8 0v4" }],
        ["path", { d: "M12 15h.01", strokeWidth: 3 }, "cut"],
        ["path", { d: "M12 15.5v2.5" }, "cut"],
    ],

    "lock-check": [
        ["rect", { x: 4.5, y: 11, width: 15, height: 10, rx: 2 }, "fill"],
        ["path", { d: "M8 11V7a4 4 0 0 1 8 0v4" }],
        ["path", { d: "M9 16l2 2 4-4" }, "cut"],
    ],

    "lock-round": [
        ["path", { d: "M8 11.3V8a4 4 0 0 1 8 0v3.3" }],
        ["circle", { cx: 12, cy: 15.5, r: 6 }, "fill"],
        ["path", { d: "M12 15.5h.01", strokeWidth: 3 }, "cut"],
    ],

    "key-skeleton": [
        ["circle", { cx: 12, cy: 6, r: 3.5 }, "fill"],
        ["path", { d: "M12 9.5v12" }],
        ["path", { d: "M12 16h3" }],
        ["path", { d: "M12 19.5h3" }],
    ],

    keyhole: [
        ["circle", { cx: 12, cy: 12, r: 9.5 }, "fill"],
        ["path", { d: "M12 6.5a2.6 2.6 0 0 0-1.4 4.8L9.8 17h4.4l-.8-5.7A2.6 2.6 0 0 0 12 6.5z", strokeWidth: 0 }, "inlay"],
    ],

    "two-factor-auth": [
        ["rect", { x: 5.5, y: 2, width: 13, height: 20, rx: 2.5 }, "fill"],
        ["rect", { x: 9, y: 11, width: 6, height: 4.5, rx: 1 }, "cut"],
        ["path", { d: "M10.5 11V9.5a1.5 1.5 0 0 1 3 0V11" }, "cut"],
        ["path", { d: "M10.5 18.5h3" }, "cut"],
    ],

    "shield-lock": [
        ["path", { d: "M12 2.5 4.5 5.5v6c0 4.6 3.2 8.2 7.5 10 4.3-1.8 7.5-5.4 7.5-10v-6z" }, "fill"],
        ["rect", { x: 9, y: 11, width: 6, height: 5, rx: 1 }, "cut"],
        ["path", { d: "M10.25 11V9.5a1.75 1.75 0 0 1 3.5 0V11" }, "cut"],
    ],

    "shield-user": [
        ["path", { d: "M12 2.5 4.5 5.5v6c0 4.6 3.2 8.2 7.5 10 4.3-1.8 7.5-5.4 7.5-10v-6z" }, "fill"],
        ["circle", { cx: 12, cy: 9.5, r: 2.25 }, "cut"],
        ["path", { d: "M8 16.5a4 4 0 0 1 8 0" }, "cut"],
    ],

    "shield-x": [
        ["path", { d: "M12 2.5 4.5 5.5v6c0 4.6 3.2 8.2 7.5 10 4.3-1.8 7.5-5.4 7.5-10v-6z" }, "fill"],
        ["path", { d: "M9.5 9.5l5 5" }, "cut"],
        ["path", { d: "M14.5 9.5l-5 5" }, "cut"],
    ],

    "shield-half": [
        ["path", { d: "M12 2.5 4.5 5.5v6c0 4.6 3.2 8.2 7.5 10 4.3-1.8 7.5-5.4 7.5-10v-6z" }, "fill"],
        ["path", { d: "M12 2.5v19c4.3-1.8 7.5-5.4 7.5-10v-6z", strokeWidth: 0 }, "inlay"],
    ],

    "scan-eye": [
        ["path", { d: "M3 8V5a2 2 0 0 1 2-2h3" }],
        ["path", { d: "M16 3h3a2 2 0 0 1 2 2v3" }],
        ["path", { d: "M21 16v3a2 2 0 0 1-2 2h-3" }],
        ["path", { d: "M8 21H5a2 2 0 0 1-2-2v-3" }],
        ["path", { d: "M6 12c1.5-2.8 3.5-4 6-4s4.5 1.2 6 4c-1.5 2.8-3.5 4-6 4s-4.5-1.2-6-4z" }, "fill"],
        ["path", { d: "M12 12h.01", strokeWidth: 3.2 }, "cut"],
    ],

    "sheriff-badge": [
        ["path", { d: "M12 2.5L14.6 7.497L20.227 7.25L17.2 12L20.227 16.75L14.6 16.503L12 21.5L9.4 16.503L3.773 16.75L6.8 12L3.773 7.25L9.4 7.497Z" }, "fill"],
        ["circle", { cx: 12, cy: 12, r: 2.2 }, "cut"],
    ],

    handcuffs: [
        ["circle", { cx: 6.5, cy: 15.5, r: 4.5 }, "fill"],
        ["circle", { cx: 17.5, cy: 15.5, r: 4.5 }, "fill"],
        ["path", { d: "M6.5 11V8.5a1.5 1.5 0 0 1 1.5-1.5h1.5" }],
        ["path", { d: "M17.5 11V8.5A1.5 1.5 0 0 0 16 7h-1.5" }],
        ["circle", { cx: 12, cy: 7, r: 1.6 }, "fill"],
    ],

    incognito: [
        ["path", { d: "M2.5 11h19" }],
        ["path", { d: "M5.5 11 7.2 4.6A1.5 1.5 0 0 1 8.7 3.5h6.6a1.5 1.5 0 0 1 1.5 1.1L18.5 11" }],
        ["circle", { cx: 7.5, cy: 16.5, r: 3 }, "fill"],
        ["circle", { cx: 16.5, cy: 16.5, r: 3 }, "fill"],
        ["path", { d: "M10.5 16.5a1.5 1.5 0 0 1 3 0" }, "cut"],
    ],

    firewall: [
        ["path", { d: "M12 2c2 2 3 3.4 3 4.8a3 3 0 0 1-6 0C9 5.4 10 4 12 2z" }, "fill"],
        ["rect", { x: 2.5, y: 12, width: 19, height: 9.5, rx: 1 }, "fill"],
        ["path", { d: "M2.5 16.75h19" }, "cut"],
        ["path", { d: "M8 12v4.75" }, "cut"],
        ["path", { d: "M16 12v4.75" }, "cut"],
        ["path", { d: "M12 16.75v4.75" }, "cut"],
    ],

    "fire-extinguisher": [
        ["path", { d: "M8 21.5v-11a4 4 0 0 1 8 0v11z" }, "fill"],
        ["path", { d: "M12 6.5v-3" }],
        ["path", { d: "M9 3.5h6l3 2" }],
        ["path", { d: "M8 6.5c-2 0-3.5 1.5-3.5 3.5v3" }],
        ["path", { d: "M8 14.5h8" }, "cut"],
    ],

    fingerprint: [
        ["path", { d: "M12 11v3a9 9 0 0 1-1.5 5" }],
        ["path", { d: "M8.5 12a3.5 3.5 0 0 1 7 0v2" }],
        ["path", { d: "M5.5 14a6.5 6.5 0 0 1 11.5-6" }],
        ["path", { d: "M15.5 17.5a14 14 0 0 1-1.2 3.5" }],
        ["path", { d: "M18.3 10.5a7 7 0 0 1 .2 3" }],
        ["path", { d: "M8.5 15.5a8 8 0 0 1-1.5 4" }],
        ["path", { d: "M3.5 10a9 9 0 0 1 15-5.5" }],
    ],

    scan: [
        ["path", { d: "M3 8V5a2 2 0 0 1 2-2h3" }],
        ["path", { d: "M16 3h3a2 2 0 0 1 2 2v3" }],
        ["path", { d: "M21 16v3a2 2 0 0 1-2 2h-3" }],
        ["path", { d: "M8 21H5a2 2 0 0 1-2-2v-3" }],
        ["path", { d: "M7 12h10" }],
    ],

    "scan-face": [
        ["path", { d: "M3 8V5a2 2 0 0 1 2-2h3" }],
        ["path", { d: "M16 3h3a2 2 0 0 1 2 2v3" }],
        ["path", { d: "M21 16v3a2 2 0 0 1-2 2h-3" }],
        ["path", { d: "M8 21H5a2 2 0 0 1-2-2v-3" }],
        ["path", { d: "M9 9.5h.01", strokeWidth: 2.5 }],
        ["path", { d: "M15 9.5h.01", strokeWidth: 2.5 }],
        ["path", { d: "M9 14.5a4 4 0 0 0 6 0" }],
    ],

    "shield-alert": [
        ["path", { d: "M12 2.5 4.5 5.5v6c0 4.6 3.2 8.2 7.5 10 4.3-1.8 7.5-5.4 7.5-10v-6z" }, "fill"],
        ["path", { d: "M12 8v4" }, "cut"],
        ["path", { d: "M12 15.5h.01", strokeWidth: 2.5 }, "cut"],
    ],

    "shield-off": [
        ["path", { d: "M12 2.5 4.5 5.5v6c0 4.6 3.2 8.2 7.5 10 4.3-1.8 7.5-5.4 7.5-10v-6z" }, "area"],
        ["path", { d: "M19.089 14.281C19.356 13.404 19.5 12.474 19.5 11.5L19.5 5.5L12 2.5L8.649 3.84M4.5 9.308L4.5 11.5C4.5 16.1 7.7 19.7 12 21.5C13.082 21.047 14.094 20.48 15.004 19.812" }],
        ["path", { d: "M3 3l18 18", strokeWidth: 5 }, "gap"],
        ["path", { d: "M3 3l18 18" }],
    ],

    password: [
        ["rect", { x: 2, y: 6, width: 20, height: 12, rx: 3 }, "fill"],
        ["path", { d: "M7 9.5v5", strokeWidth: 1.6 }, "cut"],
        ["path", { d: "M4.8 10.75l4.4 2.5", strokeWidth: 1.6 }, "cut"],
        ["path", { d: "M4.8 13.25l4.4-2.5", strokeWidth: 1.6 }, "cut"],
        ["path", { d: "M12 9.5v5", strokeWidth: 1.6 }, "cut"],
        ["path", { d: "M9.8 10.75l4.4 2.5", strokeWidth: 1.6 }, "cut"],
        ["path", { d: "M9.8 13.25l4.4-2.5", strokeWidth: 1.6 }, "cut"],
        ["path", { d: "M17 9.5v5", strokeWidth: 1.6 }, "cut"],
        ["path", { d: "M14.8 10.75l4.4 2.5", strokeWidth: 1.6 }, "cut"],
        ["path", { d: "M14.8 13.25l4.4-2.5", strokeWidth: 1.6 }, "cut"],
    ],

    siren: [
        ["path", { d: "M6 17v-5a6 6 0 0 1 12 0v5" }],
        ["path", { d: "M4 17h16v4H4z" }, "fill"],
        ["path", { d: "M12 2v1.5" }],
        ["path", { d: "M3.5 6 4.5 7" }],
        ["path", { d: "M20.5 6l-1 1" }],
        ["path", { d: "M10 11.5a2 2 0 0 1 2-2" }],
    ],

    vault: [
        ["rect", { x: 3, y: 3, width: 18, height: 16, rx: 2 }, "fill"],
        ["circle", { cx: 12, cy: 11, r: 3.5 }, "cut"],
        ["path", { d: "M12 7.5v1" }, "cut"],
        ["path", { d: "M15.5 11h-1" }, "cut"],
        ["path", { d: "M7 19v2" }],
        ["path", { d: "M17 19v2" }],
    ],

    "pin-code": [
        ["rect", { x: 3, y: 7, width: 18, height: 10, rx: 2 }, "fill"],
        ["path", { d: "M7.5 12h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M12 12h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M16.5 12h.01", strokeWidth: 2.4 }, "cut"],
    ],

    "dome-camera": [
        ["path", { d: "M3 4h18v4H3z" }, "fill"],
        ["path", { d: "M5 8h14a7 7 0 0 1-14 0z" }, "fill"],
        ["circle", { cx: 12, cy: 10.5, r: 1.5 }, "cut"],
        ["path", { d: "M7 19.5l-1 2" }],
        ["path", { d: "M12 19v2.5" }],
        ["path", { d: "M17 19.5l1 2" }],
    ],

    "key-card": [
        ["rect", { x: 2.5, y: 5, width: 19, height: 14, rx: 2 }, "fill"],
        ["path", { d: "M6 9.5h5" }, "cut"],
        ["path", { d: "M6 14.5h3" }, "cut"],
        ["path", { d: "M15 9.5a4 4 0 0 1 0 5" }, "cut"],
        ["path", { d: "M18 8a7 7 0 0 1 0 8" }, "cut"],
    ],

    "barbed-wire": [
        ["path", { d: "M1.5 9.5c4-3 7 3 10.5 0s6.5 3 10.5 0" }],
        ["path", { d: "M1.5 15.5c4-3 7 3 10.5 0s6.5 3 10.5 0" }],
        ["path", { d: "M6 5.5l2.5 4" }],
        ["path", { d: "M8.5 5.5 6 9.5" }],
        ["path", { d: "M15.5 15.5l2.5 4" }],
        ["path", { d: "M18 15.5l-2.5 4" }],
    ],

    "pattern-lock": [
        ["path", { d: "M5 5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M12 5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M19 5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M5 12h.01", strokeWidth: 2.4 }],
        ["path", { d: "M12 12h.01", strokeWidth: 2.4 }],
        ["path", { d: "M19 12h.01", strokeWidth: 2.4 }],
        ["path", { d: "M5 19h.01", strokeWidth: 2.4 }],
        ["path", { d: "M12 19h.01", strokeWidth: 2.4 }],
        ["path", { d: "M19 19h.01", strokeWidth: 2.4 }],
        ["path", { d: "M5 5h7l-7 7 7 7h7" }],
    ],

    "bulletproof-vest": [
        ["path", { d: "M8 2.5c0 3 1.5 4.5 4 4.5s4-1.5 4-4.5h3v7.5l1.5 2v8a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 20v-8L5 10V2.5z" }, "fill"],
        ["rect", { x: 8, y: 11, width: 8, height: 6, rx: 0.8 }, "cut"],
    ],

    passkey: [
        ["circle", { cx: 9, cy: 7.5, r: 4.5 }, "fill"],
        ["path", { d: "M1.5 20.5c0-4 3-7 7.5-7 1 0 2 .2 3 .5v6.5z" }, "fill"],
        ["circle", { cx: 18, cy: 12, r: 3 }, "fill"],
        ["path", { d: "M18 15v6.5" }],
        ["path", { d: "M18 18.5h2.5" }],
    ],

    "barrier-gate": [
        ["rect", { x: 3, y: 9, width: 5, height: 12.5, rx: 1 }, "fill"],
        ["rect", { x: 8, y: 9.5, width: 14, height: 4, rx: 0.8 }, "fill"],
        ["path", { d: "M12 9.5l-1 4" }, "cut"],
        ["path", { d: "M17 9.5l-1 4" }, "cut"],
        ["path", { d: "M5.5 6h.01", strokeWidth: 2.4 }],
        ["path", { d: "M1.5 21.5h8" }],
    ],

    "shield-plus": [
        ["path", { d: "M12 2.5 4.5 5.5v6c0 4.6 3.2 8.2 7.5 10 4.3-1.8 7.5-5.4 7.5-10v-6z" }, "fill"],
        ["path", { d: "M12 8.65v5.7" }, "cut"],
        ["path", { d: "M9.15 11.5h5.7" }, "cut"],
    ],

    "shield-minus": [
        ["path", { d: "M12 2.5 4.5 5.5v6c0 4.6 3.2 8.2 7.5 10 4.3-1.8 7.5-5.4 7.5-10v-6z" }, "fill"],
        ["path", { d: "M9.15 11.5h5.7" }, "cut"],
    ],

    "shield-heart": [
        ["path", { d: "M12 2.5 4.5 5.5v6c0 4.6 3.2 8.2 7.5 10 4.3-1.8 7.5-5.4 7.5-10v-6z" }, "fill"],
        ["path", { d: "M12 14.54c-2.09-1.52-3.325-2.755-3.325-4.18A1.758 1.758 0 0 1 12 9.505a1.758 1.758 0 0 1 3.325.855c0 1.425-1.235 2.66-3.325 4.18Z" }, "cut"],
    ],

    "shield-star": [
        ["path", { d: "M12 2.5 4.5 5.5v6c0 4.6 3.2 8.2 7.5 10 4.3-1.8 7.5-5.4 7.5-10v-6z" }, "fill"],
        ["path", { d: "M12 7.985l.949 2.209 2.394.22-1.807 1.585.53 2.344L12 13.115 9.934 14.343l.53-2.344-1.807-1.585 2.394-.22Z" }, "cut"],
    ],

    "shield-bolt": [
        ["path", { d: "M12 2.5 4.5 5.5v6c0 4.6 3.2 8.2 7.5 10 4.3-1.8 7.5-5.4 7.5-10v-6z" }, "fill"],
        ["path", { d: "M12.855 8.08l-3.23 3.99H12l-.855 2.85 3.23-3.99H12Z" }, "cut"],
    ],

    "shield-question": [
        ["path", { d: "M12 2.5 4.5 5.5v6c0 4.6 3.2 8.2 7.5 10 4.3-1.8 7.5-5.4 7.5-10v-6z" }, "fill"],
        ["path", { d: "M10.195 10.17a1.805 1.805 0 1 1 2.565 1.615c-.57.285-.76.57-.76.95" }, "cut"],
        ["path", { d: "M12 14.92h.01", strokeWidth: 2.2 }, "cut"],
    ],

    "shield-search": [
        ["path", { d: "M12 2.5 4.5 5.5v6c0 4.6 3.2 8.2 7.5 10 4.3-1.8 7.5-5.4 7.5-10v-6z" }, "area"],
        ["path", { d: "M19.5 11.2L19.5 5.5L12 2.5L4.5 5.5L4.5 11.5C4.511 12.462 4.653 13.419 4.929 14.341C5.239 15.296 5.689 16.199 6.253 17.03C6.972 18.044 7.85 18.931 8.834 19.691C9.813 20.42 10.878 21.021 12 21.5C12.214 21.409 12.426 21.314 12.636 21.217" }],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["circle", { cx: 17.4, cy: 16.9, r: 2.8 }, "fill"],
        ["path", { d: "M19.6 19.1l2 2" }],
    ],

    "lock-x": [
        ["rect", { x: 4, y: 10, width: 16, height: 11.5, rx: 2 }, "fill"],
        ["path", { d: "M8 10V7a4 4 0 0 1 8 0v3" }],
        ["path", { d: "M10.275 14.075l3.45 3.45" }, "cut"],
        ["path", { d: "M13.725 14.075l-3.45 3.45" }, "cut"],
    ],

    "lock-heart": [
        ["rect", { x: 4, y: 10, width: 16, height: 11.5, rx: 2 }, "fill"],
        ["path", { d: "M8 10V7a4 4 0 0 1 8 0v3" }],
        ["path", { d: "M12 18.2c-1.65-1.2-2.625-2.175-2.625-3.3A1.388 1.388 0 0 1 12 14.225a1.388 1.388 0 0 1 2.625.675c0 1.125-.975 2.1-2.625 3.3Z" }, "cut"],
    ],

    "lock-star": [
        ["rect", { x: 4, y: 10, width: 16, height: 11.5, rx: 2 }, "fill"],
        ["path", { d: "M8 10V7a4 4 0 0 1 8 0v3" }],
        ["path", { d: "M12 13.025l.749 1.744 1.89.174-1.426 1.251.418 1.851-1.631-.97-1.631.97.418-1.851-1.426-1.251 1.89-.174Z" }, "cut"],
    ],

    "lock-code": [
        ["rect", { x: 4, y: 10, width: 16, height: 11.5, rx: 2 }, "fill"],
        ["path", { d: "M8 10V7a4 4 0 0 1 8 0v3" }],
        ["path", { d: "M10.8 14L9 15.8l1.8 1.8" }, "cut"],
        ["path", { d: "M13.2 14l1.8 1.8-1.8 1.8" }, "cut"],
    ],

    "lock-question": [
        ["rect", { x: 4, y: 10, width: 16, height: 11.5, rx: 2 }, "fill"],
        ["path", { d: "M8 10V7a4 4 0 0 1 8 0v3" }],
        ["path", { d: "M10.575 14.75a1.425 1.425 0 1 1 2.025 1.275c-.45.225-.6.45-.6.75" }, "cut"],
        ["path", { d: "M12 18.5h.008", strokeWidth: 2.2 }, "cut"],
    ],
});

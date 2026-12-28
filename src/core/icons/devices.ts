import { defineIcons } from "./types.ts";

export const devices = defineIcons({
    monitor: [
        ["rect", { x: 2.5, y: 3.5, width: 19, height: 13, rx: 2 }, "fill"],
        ["path", { d: "M8 21h8" }],
        ["path", { d: "M12 16.5V21" }],
    ],

    laptop: [
        ["rect", { x: 4, y: 4, width: 16, height: 11, rx: 1.5 }, "fill"],
        ["path", { d: "M2 19.5h20" }],
    ],

    smartphone: [
        ["rect", { x: 6, y: 2.5, width: 12, height: 19, rx: 2.5 }, "fill"],
        ["path", { d: "M11 18h2" }, "cut"],
    ],

    tablet: [
        ["rect", { x: 4, y: 2.5, width: 16, height: 19, rx: 2.5 }, "fill"],
        ["path", { d: "M11 18h2" }, "cut"],
    ],

    watch: [
        ["circle", { cx: 12, cy: 12, r: 6 }, "fill"],
        ["path", { d: "M12 9.5V12l1.5 1.5" }, "cut"],
        ["path", { d: "M9 6.5 9.5 2.5h5l.5 4" }],
        ["path", { d: "M9 17.5l.5 4h5l.5-4" }],
    ],

    tv: [
        ["rect", { x: 2.5, y: 7, width: 19, height: 14, rx: 2 }, "fill"],
        ["path", { d: "M7.5 2.5 12 7l4.5-4.5" }],
    ],

    keyboard: [
        ["rect", { x: 2, y: 5, width: 20, height: 14, rx: 2 }, "fill"],
        ["path", { d: "M6 9h.01", strokeWidth: 2.2 }, "cut"],
        ["path", { d: "M10 9h.01", strokeWidth: 2.2 }, "cut"],
        ["path", { d: "M14 9h.01", strokeWidth: 2.2 }, "cut"],
        ["path", { d: "M18 9h.01", strokeWidth: 2.2 }, "cut"],
        ["path", { d: "M6 12.5h.01", strokeWidth: 2.2 }, "cut"],
        ["path", { d: "M18 12.5h.01", strokeWidth: 2.2 }, "cut"],
        ["path", { d: "M10 12.5h4" }, "cut"],
        ["path", { d: "M7.5 16h9" }, "cut"],
    ],

    mouse: [
        ["rect", { x: 6, y: 2.5, width: 12, height: 19, rx: 6 }, "fill"],
        ["path", { d: "M12 6.5v3.5" }, "cut"],
    ],

    cpu: [
        ["rect", { x: 5, y: 5, width: 14, height: 14, rx: 2 }, "fill"],
        ["rect", { x: 9, y: 9, width: 6, height: 6, rx: 0.5 }, "cut"],
        ["path", { d: "M9.5 2v3" }],
        ["path", { d: "M9.5 19v3" }],
        ["path", { d: "M2 9.5h3" }],
        ["path", { d: "M19 9.5h3" }],
        ["path", { d: "M14.5 2v3" }],
        ["path", { d: "M14.5 19v3" }],
        ["path", { d: "M2 14.5h3" }],
        ["path", { d: "M19 14.5h3" }],
    ],

    server: [
        ["rect", { x: 3, y: 3, width: 18, height: 7.5, rx: 2 }, "fill"],
        ["rect", { x: 3, y: 13.5, width: 18, height: 7.5, rx: 2 }, "fill"],
        ["path", { d: "M7 6.75h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M7 17.25h.01", strokeWidth: 2.5 }, "cut"],
    ],

    database: [
        ["path", { d: "M4 5.5C4 3.6 7.6 2.5 12 2.5s8 1.1 8 3-3.6 3-8 3-8-1.1-8-3z" }, "fill"],
        ["path", { d: "M4 5.5v13c0 1.9 3.6 3 8 3s8-1.1 8-3v-13" }],
        ["path", { d: "M4 12c0 1.9 3.6 3 8 3s8-1.1 8-3" }],
    ],

    "hard-drive": [
        ["path", { d: "M22 12H2" }, "cut"],
        ["path", { d: "M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.7 4H7.3a2 2 0 0 0-1.8 1.1z" }, "fill"],
        ["path", { d: "M6 16h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M10 16h.01", strokeWidth: 2.5 }, "cut"],
    ],

    battery: [
        ["rect", { x: 2, y: 7, width: 17, height: 10, rx: 2 }, "fill"],
        ["path", { d: "M22 11v2" }],
    ],

    "battery-half": [
        ["rect", { x: 2, y: 7, width: 17, height: 10, rx: 2 }, "fill"],
        ["path", { d: "M22 11v2" }],
        ["rect", { x: 4.5, y: 9.5, width: 6, height: 5, rx: 0.5, strokeWidth: 0 }, "inlay"],
    ],

    "battery-full": [
        ["rect", { x: 2, y: 7, width: 17, height: 10, rx: 2 }, "fill"],
        ["path", { d: "M22 11v2" }],
        ["rect", { x: 4.5, y: 9.5, width: 12, height: 5, rx: 0.5, strokeWidth: 0 }, "inlay"],
    ],

    "battery-charging": [
        ["path", { d: "M6.5 17H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h3.5" }],
        ["path", { d: "M14.5 7H17a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-3.5" }],
        ["path", { d: "M22 11v2" }],
        ["path", { d: "M11.5 6.5 9 12h4l-2.5 5.5" }],
    ],

    wifi: [
        ["path", { d: "M2 8.8a15 15 0 0 1 20 0" }],
        ["path", { d: "M5 12.5a10 10 0 0 1 14 0" }],
        ["path", { d: "M8.5 16a5 5 0 0 1 7 0" }],
        ["path", { d: "M12 19.5h.01", strokeWidth: 2.5 }],
    ],

    "wifi-off": [
        ["path", { d: "M2 8.8C2.353 8.484 2.72 8.186 3.099 7.907M9.932 5.124C10.614 5.029 11.305 4.98 12 4.98C15.69 4.98 19.25 6.34 22 8.8" }],
        ["path", { d: "M5 12.5C5.46 12.049 5.959 11.647 6.489 11.297M14.871 10.062C16.411 10.524 17.831 11.354 19 12.5" }],
        ["path", { d: "M8.5 16C8.972 15.538 9.526 15.178 10.127 14.935" }],
        ["path", { d: "M12 19.5h.01", strokeWidth: 2.5 }],
        ["path", { d: "M3 3l18 18", strokeWidth: 5 }, "gap"],
        ["path", { d: "M3 3l18 18" }],
    ],

    bluetooth: [
        ["path", { d: "M6.5 7l11 10-5.5 5V2l5.5 5-11 10" }],
    ],

    signal: [
        ["path", { d: "M4 20v-2" }],
        ["path", { d: "M9 20v-6" }],
        ["path", { d: "M14 20V9" }],
        ["path", { d: "M19 20V4" }],
    ],

    power: [
        ["path", { d: "M12 2.5V12" }],
        ["path", { d: "M17.7 6.3a8 8 0 1 1-11.4 0" }],
    ],

    plug: [
        ["path", { d: "M9 2.5V7" }],
        ["path", { d: "M15 2.5V7" }],
        ["path", { d: "M6 7h12v4a6 6 0 0 1-12 0z" }, "fill"],
        ["path", { d: "M12 17v4.5" }],
    ],

    gamepad: [
        ["path", { d: "M6 7h12a4 4 0 0 1 4 4.4l-.6 5.1A2.8 2.8 0 0 1 16.5 18L15 16H9l-1.5 2a2.8 2.8 0 0 1-4.9-1.5L2 11.4A4 4 0 0 1 6 7z" }, "fill"],
        ["path", { d: "M8 9.5v4" }, "cut"],
        ["path", { d: "M6 11.5h4" }, "cut"],
        ["path", { d: "M15.5 10.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M17.5 12.75h.01", strokeWidth: 2.5 }, "cut"],
    ],

    "smart-speaker": [
        ["path", { d: "M18 5.5A6 2.5 0 1 1 6 5.5A6 2.5 0 1 1 18 5.5Z" }, "fill"],
        ["path", { d: "M6 5.5v13c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-13" }],
        ["path", { d: "M10 12h4" }],
    ],

    webcam: [
        ["circle", { cx: 12, cy: 10, r: 7 }, "fill"],
        ["circle", { cx: 12, cy: 10, r: 2.5 }, "cut"],
        ["path", { d: "M12 17v4.5" }],
        ["path", { d: "M8 21.5h8" }],
    ],

    remote: [
        ["rect", { x: 7, y: 2, width: 10, height: 20, rx: 3 }, "fill"],
        ["circle", { cx: 12, cy: 7, r: 2 }, "cut"],
        ["path", { d: "M10 12h.01" }, "cut"],
        ["path", { d: "M14 12h.01" }, "cut"],
        ["path", { d: "M10 15.5h.01" }, "cut"],
        ["path", { d: "M14 15.5h.01" }, "cut"],
    ],

    "monitor-play": [
        ["path", { d: "M8 21h8" }],
        ["path", { d: "M12 16.5V21" }],
        ["rect", { x: 2.5, y: 3.5, width: 19, height: 13, rx: 2 }, "fill"],
        ["path", { d: "M10.5 7.5v5l4-2.5z" }, "cut"],
    ],

    "monitor-off": [
        ["path", { d: "M8 21h8" }],
        ["path", { d: "M12 16.808L12 21" }],
        ["rect", { x: 2.5, y: 3.5, width: 19, height: 13, rx: 2 }, "area"],
        ["path", { d: "M8.308 3.5L19.5 3.5C20.03 3.5 20.539 3.711 20.914 4.086C21.289 4.461 21.5 4.97 21.5 5.5L21.5 14.5C21.5 15.03 21.289 15.539 20.914 15.914C20.882 15.946 20.849 15.977 20.815 16.007M11.692 16.5L4.5 16.5C3.97 16.5 3.461 16.289 3.086 15.914C2.711 15.539 2.5 15.03 2.5 14.5L2.5 7.308" }],
        ["path", { d: "M3 3l18 18", strokeWidth: 5 }, "gap"],
        ["path", { d: "M3 3l18 18" }],
    ],

    "monitor-smartphone": [
        ["path", { d: "M6 19h5" }],
        ["path", { d: "M8.5 15v4" }],
        ["rect", { x: 2, y: 4, width: 15, height: 11, rx: 2 }, "area"],
        ["path", { d: "M12.5 15L4 15C3.47 15 2.961 14.789 2.586 14.414C2.211 14.039 2 13.53 2 13L2 6C2 5.47 2.211 4.961 2.586 4.586C2.961 4.211 3.47 4 4 4L15 4C15.53 4 16.039 4.211 16.414 4.586C16.789 4.961 17 5.47 17 6L17 7.5" }],
        ["rect", { x: 12.5, y: 7.5, width: 11, height: 15, rx: 2, strokeWidth: 0 }, "gap"],
        ["rect", { x: 14, y: 9, width: 7, height: 12, rx: 1.5 }, "fill"],
    ],

    "computer-tower": [
        ["rect", { x: 6, y: 2, width: 12, height: 20, rx: 2 }, "fill"],
        ["path", { d: "M9.5 6h5" }, "cut"],
        ["path", { d: "M9.5 9.5h5" }, "cut"],
        ["path", { d: "M12 17h.01", strokeWidth: 2.5 }, "cut"],
    ],

    smartwatch: [
        ["rect", { x: 6, y: 6, width: 12, height: 12, rx: 3 }, "fill"],
        ["path", { d: "M8.5 6 9 2.5h6l.5 3.5" }],
        ["path", { d: "M8.5 18l.5 3.5h6l.5-3.5" }],
        ["path", { d: "M12 9.5V12h2" }, "cut"],
    ],

    scanner: [
        ["rect", { x: 2.5, y: 12, width: 19, height: 8, rx: 2 }, "fill"],
        ["path", { d: "M6 16h8" }, "cut"],
        ["path", { d: "M17.5 16h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M4 8.5 19.5 3.5" }],
    ],

    router: [
        ["rect", { x: 2.5, y: 13, width: 19, height: 7, rx: 2 }, "fill"],
        ["path", { d: "M6.5 16.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M10 16.5h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M14 16.5h3.5" }, "cut"],
        ["path", { d: "M6 13 4.5 6" }],
        ["path", { d: "M18 13l1.5-7" }],
    ],

    "server-rack": [
        ["rect", { x: 4, y: 2.5, width: 16, height: 19, rx: 2 }, "fill"],
        ["path", { d: "M4 8.8h16" }, "cut"],
        ["path", { d: "M4 15.2h16" }, "cut"],
        ["path", { d: "M7.5 5.7h.01" }, "cut"],
        ["path", { d: "M11.5 5.7h5" }, "cut"],
        ["path", { d: "M7.5 12h.01" }, "cut"],
        ["path", { d: "M11.5 12h5" }, "cut"],
        ["path", { d: "M7.5 18.3h.01" }, "cut"],
        ["path", { d: "M11.5 18.3h5" }, "cut"],
    ],

    "memory-stick": [
        ["rect", { x: 2, y: 5.5, width: 20, height: 10, rx: 1.5 }, "fill"],
        ["path", { d: "M6.5 9v3" }, "cut"],
        ["path", { d: "M10.5 9v3" }, "cut"],
        ["path", { d: "M14.5 9v3" }, "cut"],
        ["path", { d: "M17.5 9v3" }, "cut"],
        ["path", { d: "M5 15.5v3" }],
        ["path", { d: "M8 15.5v3" }],
        ["path", { d: "M11 15.5v3" }],
        ["path", { d: "M16 15.5v3" }],
        ["path", { d: "M19 15.5v3" }],
    ],

    "sd-card": [
        ["path", { d: "M9.5 2.5H17a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7z" }, "fill"],
        ["path", { d: "M10 6v3" }, "cut"],
        ["path", { d: "M13 6v3" }, "cut"],
        ["path", { d: "M16 6v3" }, "cut"],
    ],

    usb: [
        ["path", { d: "M12 5v13" }],
        ["path", { d: "M12 2l2 3h-4z" }, "solid"],
        ["path", { d: "M12 14 7.5 11.5V9.5" }],
        ["path", { d: "M7.5 8.2h.01", strokeWidth: 3.2 }],
        ["path", { d: "M12 16.5l4.5-2.5v-2.5" }],
        ["rect", { x: 15, y: 9, width: 3, height: 3, rx: 0.5, strokeWidth: 0 }, "solid"],
        ["circle", { cx: 12, cy: 19.5, r: 1.2 }, "solid"],
    ],

    "usb-drive": [
        ["rect", { x: 8.5, y: 2.5, width: 7, height: 6.5, rx: 0.5 }, "fill"],
        ["path", { d: "M10.8 5.5h.4" }, "cut"],
        ["path", { d: "M12.8 5.5h.4" }, "cut"],
        ["rect", { x: 6.5, y: 9, width: 11, height: 12.5, rx: 2 }, "fill"],
    ],

    cable: [
        ["rect", { x: 9.5, y: 2.5, width: 5, height: 4.5, rx: 0.5 }, "fill"],
        ["rect", { x: 7.5, y: 7, width: 9, height: 7.5, rx: 2 }, "fill"],
        ["path", { d: "M12 14.5V18a3 3 0 0 1-3 3H4.5" }],
    ],

    outlet: [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 4 }, "fill"],
        ["path", { d: "M9 8.5v3.5" }, "cut"],
        ["path", { d: "M15 8.5v3.5" }, "cut"],
        ["path", { d: "M12 16h.01", strokeWidth: 2.5 }, "cut"],
    ],

    ethernet: [
        ["path", { d: "M4 4h16v11.5h-3.5V19h-9v-3.5H4z" }, "fill"],
        ["path", { d: "M9 7.5v3" }, "cut"],
        ["path", { d: "M12 7.5v3" }, "cut"],
        ["path", { d: "M15 7.5v3" }, "cut"],
    ],

    "battery-low": [
        ["rect", { x: 2, y: 7, width: 17, height: 10, rx: 2 }, "fill"],
        ["path", { d: "M22 11v2" }],
        ["rect", { x: 4.5, y: 9.5, width: 3, height: 5, rx: 0.5, strokeWidth: 0 }, "inlay"],
    ],

    "battery-alert": [
        ["rect", { x: 2, y: 7, width: 17, height: 10, rx: 2 }, "fill"],
        ["path", { d: "M22 11v2" }],
        ["path", { d: "M10.5 9.5v2.2" }, "cut"],
        ["path", { d: "M10.5 14.5h.01" }, "cut"],
    ],

    "power-bank": [
        ["rect", { x: 6, y: 2.5, width: 12, height: 19, rx: 2.5 }, "fill"],
        ["path", { d: "M12.8 7.5 10 12.5h4l-2.8 5" }, "cut"],
    ],

    joystick: [
        ["rect", { x: 3.5, y: 15, width: 17, height: 6, rx: 2 }, "fill"],
        ["path", { d: "M12 15V9.5" }],
        ["circle", { cx: 12, cy: 6, r: 3.5 }, "fill"],
        ["path", { d: "M17 18h.01" }, "cut"],
    ],

    "vr-headset": [
        ["path", { d: "M3 8.5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-3.5l-2-2.5h-3l-2 2.5H5a2 2 0 0 1-2-2z" }, "fill"],
    ],

    drone: [
        ["rect", { x: 9, y: 9, width: 6, height: 6, rx: 1.5 }, "fill"],
        ["path", { d: "M9 9 7 7" }, "cut"],
        ["path", { d: "M15 9l2-2" }, "cut"],
        ["path", { d: "M9 15l-2 2" }, "cut"],
        ["path", { d: "M15 15l2 2" }, "cut"],
        ["circle", { cx: 5.5, cy: 5.5, r: 2.5 }, "fill"],
        ["circle", { cx: 18.5, cy: 5.5, r: 2.5 }, "fill"],
        ["circle", { cx: 5.5, cy: 18.5, r: 2.5 }, "fill"],
        ["circle", { cx: 18.5, cy: 18.5, r: 2.5 }, "fill"],
    ],

    vibrate: [
        ["rect", { x: 7.5, y: 4, width: 9, height: 16, rx: 2 }, "fill"],
        ["path", { d: "M3.5 9v6" }],
        ["path", { d: "M20.5 9v6" }],
        ["path", { d: "M11 16.5h2" }, "cut"],
    ],

    "walkie-talkie": [
        ["rect", { x: 7, y: 7, width: 10, height: 14.5, rx: 2.5 }, "fill"],
        ["path", { d: "M9.5 7V2.5" }],
        ["path", { d: "M10 11h4" }, "cut"],
        ["path", { d: "M10 14h4" }, "cut"],
        ["path", { d: "M10 17h4" }, "cut"],
    ],

    typewriter: [
        ["path", { d: "M4 11h16l1.5 10h-19z" }, "fill"],
        ["path", { d: "M6.5 11V3h11v8" }],
        ["path", { d: "M8 15h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M12 15h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M16 15h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M8 18.5h8" }, "cut"],
        ["path", { d: "M2.5 9h4" }],
        ["path", { d: "M17.5 9h4" }],
    ],

    fax: [
        ["rect", { x: 7.5, y: 9, width: 14, height: 12, rx: 1.5 }, "fill"],
        ["rect", { x: 2.5, y: 8, width: 5, height: 13.5, rx: 1.5 }, "fill"],
        ["path", { d: "M10 9V3h9v6" }],
        ["path", { d: "M11 13h7" }, "cut"],
        ["path", { d: "M11.5 17h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M14.5 17h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M17.5 17h.01", strokeWidth: 2.4 }, "cut"],
    ],

    "landline-phone": [
        ["path", { d: "M6.5 11h11l3 7v2a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 20v-2z" }, "fill"],
        ["path", { d: "M2.5 9.5C2.5 6 6 3.5 12 3.5s9.5 2.5 9.5 6H17V8c-3-1-7-1-10 0v1.5z" }, "fill"],
        ["circle", { cx: 12, cy: 16, r: 2.3 }, "cut"],
    ],

    pager: [
        ["rect", { x: 2.5, y: 6, width: 19, height: 12.5, rx: 2.5 }, "fill"],
        ["rect", { x: 6, y: 9, width: 12, height: 4, rx: 0.5 }, "cut"],
        ["path", { d: "M7.5 16h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M12 16h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M16.5 16h.01", strokeWidth: 2.4 }, "cut"],
    ],

    "graphics-card": [
        ["rect", { x: 4, y: 6, width: 18, height: 11, rx: 1.5 }, "fill"],
        ["path", { d: "M4 3.5H2" }],
        ["path", { d: "M4 3.5v18" }],
        ["circle", { cx: 10, cy: 11.5, r: 2.5 }, "cut"],
        ["circle", { cx: 17, cy: 11.5, r: 2.5 }, "cut"],
        ["path", { d: "M8 17v3h7v-3" }],
    ],

    motherboard: [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["rect", { x: 7, y: 7, width: 5, height: 5, rx: 0.5 }, "cut"],
        ["path", { d: "M16 7v6" }, "cut"],
        ["path", { d: "M7 16h5" }, "cut"],
        ["path", { d: "M16 16.5h1.5" }, "cut"],
    ],

    ssd: [
        ["rect", { x: 4, y: 2.5, width: 16, height: 19, rx: 2 }, "fill"],
        ["path", { d: "M8 7h8" }, "cut"],
        ["path", { d: "M8 10.5h5" }, "cut"],
        ["path", { d: "M8 18h8" }, "cut"],
    ],

    touchpad: [
        ["rect", { x: 3, y: 4, width: 18, height: 16, rx: 2 }, "fill"],
        ["path", { d: "M3 15h18" }, "cut"],
        ["path", { d: "M12 15v5" }, "cut"],
    ],

    stylus: [
        ["path", { d: "M6 2.5h4v13l-2 4-2-4z" }, "fill"],
        ["path", { d: "M6 6h4" }, "cut"],
        ["path", { d: "M13 20.5c2-3 3 1 5-1s1.5-3 3.5-3" }],
    ],

    "e-reader": [
        ["rect", { x: 4, y: 2.5, width: 16, height: 19, rx: 2 }, "fill"],
        ["rect", { x: 7, y: 5.5, width: 10, height: 10.5, rx: 0.5 }, "cut"],
        ["path", { d: "M10.5 18.8h3" }, "cut"],
    ],

    "smart-ring": [
        ["circle", { cx: 12, cy: 13, r: 8.5 }],
        ["circle", { cx: 12, cy: 13, r: 5 }],
        ["path", { d: "M12 6.2h.01", strokeWidth: 2.4 }],
        ["path", { d: "M9 2.5c2-.8 4-.8 6 0" }],
    ],

    "fitness-tracker": [
        ["rect", { x: 7, y: 6, width: 10, height: 12, rx: 3 }, "fill"],
        ["path", { d: "M9 6l.5-3.5h5L15 6" }],
        ["path", { d: "M9 18l.5 3.5h5L15 18" }],
        ["path", { d: "M9 12h1.5l1-2 1.5 4 1-2h1" }, "cut"],
    ],

    "action-camera": [
        ["rect", { x: 2.5, y: 6, width: 19, height: 13, rx: 2.5 }, "fill"],
        ["circle", { cx: 15.5, cy: 12.5, r: 3.5 }, "cut"],
        ["path", { d: "M6 10h3" }, "cut"],
        ["path", { d: "M6.5 15h.01", strokeWidth: 2.4 }, "cut"],
    ],

    "camera-lens": [
        ["circle", { cx: 12, cy: 12, r: 9.5 }, "fill"],
        ["circle", { cx: 12, cy: 12, r: 5.5 }, "cut"],
        ["path", { d: "M9.5 12A2.5 2.5 0 0 1 12 9.5" }, "cut"],
    ],

    "studio-light": [
        ["path", { d: "M4 4 14 2.5v12L4 13z" }, "fill"],
        ["path", { d: "M14 5.5h4.5v6H14" }],
        ["path", { d: "M16 11.5V21.5" }],
        ["path", { d: "M12 21.5h8" }],
    ],

    "projector-screen": [
        ["path", { d: "M2.5 3.5h19" }],
        ["path", { d: "M4 3.5h16V15H4z" }, "fill"],
        ["path", { d: "M12 15v3" }],
        ["path", { d: "M9 21.5l3-3.5 3 3.5" }],
    ],

    soundbar: [
        ["rect", { x: 2, y: 9, width: 20, height: 6, rx: 2 }, "fill"],
        ["path", { d: "M6 12h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M18 12h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M10 12h4" }, "cut"],
        ["path", { d: "M5 15v1.5" }],
        ["path", { d: "M19 15v1.5" }],
    ],

    subwoofer: [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2.5 }, "fill"],
        ["circle", { cx: 12, cy: 12, r: 5.5 }, "cut"],
        ["path", { d: "M12 12h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M5.8 5.8h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M18.2 5.8h.01", strokeWidth: 2.4 }, "cut"],
    ],

    amplifier: [
        ["rect", { x: 2.5, y: 5, width: 19, height: 15, rx: 2 }, "fill"],
        ["path", { d: "M2.5 9.5h19" }, "cut"],
        ["path", { d: "M6 7.3h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M9 7.3h.01", strokeWidth: 2.4 }, "cut"],
        ["circle", { cx: 12, cy: 14.7, r: 2.8 }, "cut"],
        ["path", { d: "M8 5V3h8v2" }],
    ],

    hdmi: [
        ["path", { d: "M2.5 7h19v7l-3 3.5h-13l-3-3.5z" }, "fill"],
        ["path", { d: "M6.5 11h11" }, "cut"],
    ],

    "audio-jack": [
        ["rect", { x: 9, y: 9, width: 6, height: 8, rx: 1.5 }, "fill"],
        ["path", { d: "M10.5 9V5l1.5-2.5L13.5 5v4" }],
        ["path", { d: "M12 17v4.5" }],
        ["path", { d: "M9 12.5h6" }, "cut"],
    ],

    "usb-c": [
        ["rect", { x: 7.5, y: 9, width: 9, height: 7, rx: 1.5 }, "fill"],
        ["rect", { x: 8.5, y: 3.5, width: 7, height: 5.5, rx: 1.5 }, "fill"],
        ["path", { d: "M12 16v5.5" }],
    ],

    "aa-battery": [
        ["rect", { x: 7, y: 5, width: 10, height: 16.5, rx: 1.5 }, "fill"],
        ["path", { d: "M10 5V2.5h4V5" }],
        ["path", { d: "M12 8.5v3.5" }, "cut"],
        ["path", { d: "M10.25 10.25h3.5" }, "cut"],
        ["path", { d: "M10.25 17h3.5" }, "cut"],
    ],

    "power-strip": [
        ["rect", { x: 1.5, y: 7.5, width: 21, height: 9, rx: 2.5 }, "fill"],
        ["path", { d: "M5 12h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M8 12h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M11.5 12h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M14.5 12h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M18.5 10.5v3" }, "cut"],
    ],

    "smart-bulb": [
        ["path", { d: "M9 18c0-2-2.5-3-2.5-6a5.5 5.5 0 0 1 11 0c0 3-2.5 4-2.5 6z" }, "fill"],
        ["path", { d: "M10 21.5h4" }],
        ["path", { d: "M6.5 4.5a8.5 8.5 0 0 1 11 0" }],
    ],

    "smart-lock": [
        ["rect", { x: 5, y: 11, width: 14, height: 10.5, rx: 2 }, "fill"],
        ["path", { d: "M8.5 11V9a3.5 3.5 0 0 1 7 0v2" }],
        ["path", { d: "M8 4a6 6 0 0 1 8 0" }],
        ["path", { d: "M9.5 15h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M12 15h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M14.5 15h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M9.5 18h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M12 18h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M14.5 18h.01", strokeWidth: 2.4 }, "cut"],
    ],

    "smart-home": [
        ["path", { d: "M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" }, "fill"],
        ["path", { d: "M8.5 13.5a5 5 0 0 1 7 0" }, "cut"],
        ["path", { d: "M10.3 15.8a2.5 2.5 0 0 1 3.4 0" }, "cut"],
        ["path", { d: "M12 18h.01", strokeWidth: 2.4 }, "cut"],
    ],

    "baby-monitor": [
        ["rect", { x: 5, y: 7, width: 12, height: 14.5, rx: 3 }, "fill"],
        ["path", { d: "M15 7V2.5" }],
        ["circle", { cx: 11, cy: 12, r: 2.3 }, "cut"],
        ["path", { d: "M9 18h4" }, "cut"],
        ["path", { d: "M19.5 9a5 5 0 0 1 0 6" }],
    ],

    "metal-detector": [
        ["path", { d: "M18 3 10 17" }],
        ["path", { d: "M15 3.5l5 2" }],
        ["path", { d: "M13.5 18.5A5.5 3 0 1 1 2.5 18.5A5.5 3 0 1 1 13.5 18.5Z" }, "fill"],
    ],

    "game-console": [
        ["rect", { x: 2.5, y: 9, width: 19, height: 7, rx: 1.5 }, "fill"],
        ["path", { d: "M6 12.5h6" }, "cut"],
        ["path", { d: "M18 12.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M5 16v2.5" }],
        ["path", { d: "M19 16v2.5" }],
    ],

    "handheld-console": [
        ["rect", { x: 1.5, y: 6, width: 21, height: 12, rx: 3 }, "fill"],
        ["rect", { x: 7, y: 8.5, width: 10, height: 7, rx: 0.5 }, "cut"],
        ["path", { d: "M4.3 10.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M19.7 10.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M19.7 13.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M4.3 13.5h.01", strokeWidth: 2.4 }, "cut"],
    ],

    turnstile: [
        ["rect", { x: 3, y: 5, width: 6, height: 16.5, rx: 1 }, "fill"],
        ["path", { d: "M9 9h12" }],
        ["path", { d: "M9 9l9 5.5" }],
        ["path", { d: "M9 9l9-5.5" }],
        ["path", { d: "M6 9h.01", strokeWidth: 2.4 }, "cut"],
    ],

    "calculator-scientific": [
        ["rect", { x: 4.5, y: 2.5, width: 15, height: 19, rx: 2 }, "fill"],
        ["rect", { x: 7.5, y: 5.5, width: 9, height: 3.5, rx: 0.5 }, "cut"],
        ["path", { d: "M8 13h2.5" }, "cut"],
        ["path", { d: "M13.5 13H16" }, "cut"],
        ["path", { d: "M14.75 11.75v2.5" }, "cut"],
        ["path", { d: "M8 17.5h2.5" }, "cut"],
        ["path", { d: "M13.5 17.5H16" }, "cut"],
    ],

    "smartphone-check": [
        ["rect", { x: 6, y: 2.5, width: 12, height: 19, rx: 2.5 }, "fill"],
        ["path", { d: "M11 18.3h2" }, "cut"],
        ["path", { d: "M9.45 11.755l1.7 1.7 3.4-3.91" }, "cut"],
    ],

    "smartphone-x": [
        ["rect", { x: 6, y: 2.5, width: 12, height: 19, rx: 2.5 }, "fill"],
        ["path", { d: "M11 18.3h2" }, "cut"],
        ["path", { d: "M10.045 9.545l3.91 3.91" }, "cut"],
        ["path", { d: "M13.955 9.545l-3.91 3.91" }, "cut"],
    ],

    "smartphone-plus": [
        ["rect", { x: 6, y: 2.5, width: 12, height: 19, rx: 2.5 }, "fill"],
        ["path", { d: "M11 18.3h2" }, "cut"],
        ["path", { d: "M12 8.95v5.1" }, "cut"],
        ["path", { d: "M9.45 11.5h5.1" }, "cut"],
    ],

    "smartphone-heart": [
        ["rect", { x: 6, y: 2.5, width: 12, height: 19, rx: 2.5 }, "fill"],
        ["path", { d: "M11 18.3h2" }, "cut"],
        ["path", { d: "M12 14.22c-1.87-1.36-2.975-2.465-2.975-3.74A1.573 1.573 0 0 1 12 9.715a1.573 1.573 0 0 1 2.975.765c0 1.275-1.105 2.38-2.975 3.74Z" }, "cut"],
    ],

    "smartphone-dollar": [
        ["rect", { x: 6, y: 2.5, width: 12, height: 19, rx: 2.5 }, "fill"],
        ["path", { d: "M11 18.3h2" }, "cut"],
        ["path", { d: "M13.785 10.055c-.34-.68-1.02-.935-1.785-.935-1.105 0-1.87.51-1.87 1.19 0 1.785 3.825.595 3.825 2.38 0 .765-.85 1.19-1.955 1.19-.85 0-1.615-.34-1.955-1.02" }, "cut"],
        ["path", { d: "M12 8.1v1.02" }, "cut"],
        ["path", { d: "M12 13.88v1.02" }, "cut"],
    ],

    "smartphone-bolt": [
        ["rect", { x: 6, y: 2.5, width: 12, height: 19, rx: 2.5 }, "fill"],
        ["path", { d: "M11 18.3h2" }, "cut"],
        ["path", { d: "M12.765 8.44l-2.89 3.57H12l-.765 2.55 2.89-3.57H12Z" }, "cut"],
    ],

    "smartphone-alert": [
        ["rect", { x: 6, y: 2.5, width: 12, height: 19, rx: 2.5 }, "fill"],
        ["path", { d: "M11 18.3h2" }, "cut"],
        ["path", { d: "M12 8.78v3.23" }, "cut"],
        ["path", { d: "M12 14.305h.009", strokeWidth: 2.2 }, "cut"],
    ],

    "smartphone-play": [
        ["rect", { x: 6, y: 2.5, width: 12, height: 19, rx: 2.5 }, "fill"],
        ["path", { d: "M11 18.3h2" }, "cut"],
        ["path", { d: "M10.385 8.95v5.1l4.25-2.55Z" }, "cut"],
    ],

    "smartphone-off": [
        ["rect", { x: 6, y: 2.5, width: 12, height: 19, rx: 2.5 }, "area"],
        ["path", { d: "M16.576 21.256C16.338 21.366 16.086 21.441 15.826 21.479C15.685 21.495 15.542 21.5 15.4 21.5L8.5 21.5C8.238 21.497 7.978 21.455 7.727 21.378C7.479 21.293 7.245 21.174 7.031 21.023C6.821 20.866 6.634 20.679 6.477 20.469C6.326 20.255 6.207 20.021 6.122 19.773C6.045 19.522 6.003 19.262 6 19L6 10.7M7.424 2.744C7.662 2.634 7.914 2.559 8.174 2.521C8.315 2.505 8.458 2.5 8.6 2.5L15.5 2.5C15.762 2.503 16.022 2.545 16.273 2.622C16.521 2.707 16.755 2.826 16.969 2.977C17.179 3.134 17.366 3.321 17.523 3.531C17.674 3.745 17.793 3.979 17.878 4.227C17.955 4.478 17.997 4.738 18 5L18 13.3" }],
        ["path", { d: "M11 18.3h2" }, "cut"],
        ["path", { d: "M3 3l18 18", strokeWidth: 5 }, "gap"],
        ["path", { d: "M3 3l18 18" }],
    ],

    "tablet-check": [
        ["rect", { x: 4, y: 2.5, width: 16, height: 19, rx: 2.5 }, "fill"],
        ["path", { d: "M11 18.3h2" }, "cut"],
        ["path", { d: "M9 11.8l2 2 4-4.6" }, "cut"],
    ],

    "tablet-x": [
        ["rect", { x: 4, y: 2.5, width: 16, height: 19, rx: 2.5 }, "fill"],
        ["path", { d: "M11 18.3h2" }, "cut"],
        ["path", { d: "M9.7 9.2l4.6 4.6" }, "cut"],
        ["path", { d: "M14.3 9.2l-4.6 4.6" }, "cut"],
    ],

    "tablet-plus": [
        ["rect", { x: 4, y: 2.5, width: 16, height: 19, rx: 2.5 }, "fill"],
        ["path", { d: "M11 18.3h2" }, "cut"],
        ["path", { d: "M12 8.5v6" }, "cut"],
        ["path", { d: "M9 11.5h6" }, "cut"],
    ],

    "tablet-off": [
        ["rect", { x: 4, y: 2.5, width: 16, height: 19, rx: 2.5 }, "area"],
        ["path", { d: "M7.2 2.5L17.5 2.5C17.762 2.503 18.022 2.545 18.273 2.622C18.521 2.707 18.755 2.826 18.969 2.977C19.179 3.134 19.366 3.321 19.523 3.531C19.674 3.745 19.793 3.979 19.878 4.227C19.955 4.478 19.997 4.738 20 5L20 15.3M16.8 21.5L6.5 21.5C6.238 21.497 5.978 21.455 5.727 21.378C5.479 21.293 5.245 21.174 5.031 21.023C4.821 20.866 4.634 20.679 4.477 20.469C4.326 20.255 4.207 20.021 4.122 19.773C4.045 19.522 4.003 19.262 4 19L4 8.7" }],
        ["path", { d: "M11 18.3h2" }, "cut"],
        ["path", { d: "M3 3l18 18", strokeWidth: 5 }, "gap"],
        ["path", { d: "M3 3l18 18" }],
    ],

    "laptop-check": [
        ["rect", { x: 4, y: 4, width: 16, height: 11, rx: 1.5 }, "fill"],
        ["path", { d: "M2 19.5h20" }],
        ["path", { d: "M9.45 10.755l1.7 1.7 3.4-3.91" }, "cut"],
    ],

    "laptop-x": [
        ["rect", { x: 4, y: 4, width: 16, height: 11, rx: 1.5 }, "fill"],
        ["path", { d: "M2 19.5h20" }],
        ["path", { d: "M10.045 8.545l3.91 3.91" }, "cut"],
        ["path", { d: "M13.955 8.545l-3.91 3.91" }, "cut"],
    ],

    "laptop-heart": [
        ["rect", { x: 4, y: 4, width: 16, height: 11, rx: 1.5 }, "fill"],
        ["path", { d: "M2 19.5h20" }],
        ["path", { d: "M12 13.22c-1.87-1.36-2.975-2.465-2.975-3.74A1.573 1.573 0 0 1 12 8.715a1.573 1.573 0 0 1 2.975.765c0 1.275-1.105 2.38-2.975 3.74Z" }, "cut"],
    ],

    "laptop-code": [
        ["rect", { x: 4, y: 4, width: 16, height: 11, rx: 1.5 }, "fill"],
        ["path", { d: "M2 19.5h20" }],
        ["path", { d: "M10.64 8.46L8.6 10.5l2.04 2.04" }, "cut"],
        ["path", { d: "M13.36 8.46l2.04 2.04-2.04 2.04" }, "cut"],
    ],

    "laptop-user": [
        ["rect", { x: 4, y: 4, width: 16, height: 11, rx: 1.5 }, "fill"],
        ["path", { d: "M2 19.5h20" }],
        ["circle", { cx: 12, cy: 8.885, r: 1.445 }, "cut"],
        ["path", { d: "M9.28 13.39a2.72 2.72 0 0 1 5.44 0" }, "cut"],
    ],

    "laptop-off": [
        ["rect", { x: 4, y: 4, width: 16, height: 11, rx: 1.5 }, "area"],
        ["path", { d: "M8.7 4L18.5 4C18.657 4.002 18.813 4.027 18.964 4.073C19.112 4.124 19.253 4.196 19.382 4.286C19.508 4.381 19.619 4.492 19.714 4.618C19.804 4.747 19.876 4.888 19.927 5.036C19.973 5.187 19.998 5.343 20 5.5L20 13.5C19.998 13.657 19.973 13.813 19.927 13.964C19.876 14.112 19.804 14.253 19.714 14.382C19.619 14.508 19.508 14.619 19.382 14.714M10.3 15L5.5 15C5.343 14.998 5.187 14.973 5.036 14.927C4.888 14.876 4.747 14.804 4.618 14.714C4.492 14.619 4.381 14.508 4.286 14.382C4.196 14.253 4.124 14.112 4.073 13.964C4.027 13.813 4.002 13.657 4 13.5L4 8.7" }],
        ["path", { d: "M2 19.5L14.8 19.5" }],
        ["path", { d: "M3 3l18 18", strokeWidth: 5 }, "gap"],
        ["path", { d: "M3 3l18 18" }],
    ],

    "monitor-check": [
        ["rect", { x: 2.5, y: 3.5, width: 19, height: 13, rx: 2 }, "fill"],
        ["path", { d: "M8 21h8" }],
        ["path", { d: "M12 16.5V21" }],
        ["path", { d: "M9.3 10.27l1.8 1.8 3.6-4.14" }, "cut"],
    ],

    "monitor-x": [
        ["rect", { x: 2.5, y: 3.5, width: 19, height: 13, rx: 2 }, "fill"],
        ["path", { d: "M8 21h8" }],
        ["path", { d: "M12 16.5V21" }],
        ["path", { d: "M9.93 7.93l4.14 4.14" }, "cut"],
        ["path", { d: "M14.07 7.93l-4.14 4.14" }, "cut"],
    ],

    "monitor-plus": [
        ["rect", { x: 2.5, y: 3.5, width: 19, height: 13, rx: 2 }, "fill"],
        ["path", { d: "M8 21h8" }],
        ["path", { d: "M12 16.5V21" }],
        ["path", { d: "M12 7.3v5.4" }, "cut"],
        ["path", { d: "M9.3 10h5.4" }, "cut"],
    ],

    "monitor-code": [
        ["rect", { x: 2.5, y: 3.5, width: 19, height: 13, rx: 2 }, "fill"],
        ["path", { d: "M8 21h8" }],
        ["path", { d: "M12 16.5V21" }],
        ["path", { d: "M10.56 7.84L8.4 10l2.16 2.16" }, "cut"],
        ["path", { d: "M13.44 7.84L15.6 10l-2.16 2.16" }, "cut"],
    ],

    "monitor-alert": [
        ["rect", { x: 2.5, y: 3.5, width: 19, height: 13, rx: 2 }, "fill"],
        ["path", { d: "M8 21h8" }],
        ["path", { d: "M12 16.5V21" }],
        ["path", { d: "M12 7.12v3.42" }, "cut"],
        ["path", { d: "M12 12.97h.009", strokeWidth: 2.2 }, "cut"],
    ],

    "monitor-cog": [
        ["rect", { x: 2.5, y: 3.5, width: 19, height: 13, rx: 2 }, "area"],
        ["path", { d: "M11.6 16.5L4.5 16.5C4.29 16.497 4.082 16.464 3.882 16.402C3.683 16.335 3.496 16.239 3.324 16.118C3.156 15.993 3.007 15.844 2.882 15.676C2.761 15.504 2.665 15.317 2.598 15.118C2.536 14.918 2.503 14.71 2.5 14.5L2.5 5.5C2.503 5.29 2.536 5.082 2.598 4.882C2.665 4.683 2.761 4.496 2.882 4.324C3.007 4.156 3.156 4.007 3.324 3.882C3.496 3.761 3.683 3.665 3.882 3.598C4.082 3.536 4.29 3.503 4.5 3.5L19.5 3.5C19.71 3.503 19.918 3.536 20.118 3.598C20.317 3.665 20.504 3.761 20.676 3.882C20.844 4.007 20.993 4.156 21.118 4.324C21.239 4.496 21.335 4.683 21.402 4.882C21.464 5.082 21.497 5.29 21.5 5.5L21.5 12" }],
        ["path", { d: "M8 21L12.5 21" }],
        ["path", { d: "M12 19.9L12 21" }],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["path", { d: "M16.776 14.652l.33-1.358h1.788l.33 1.358.631.364 1.341-.393.894 1.548-1.011.965v.728l1.011.965-.894 1.548-1.341-.393-.631.364-.33 1.358h-1.788l-.33-1.358-.631-.364-1.341.393-.894-1.548 1.011-.965v-.728l-1.011-.965.894-1.548 1.341.393Z" }, "fill"],
    ],

    "monitor-search": [
        ["rect", { x: 2.5, y: 3.5, width: 19, height: 13, rx: 2 }, "area"],
        ["path", { d: "M11.6 16.5L4.5 16.5C4.29 16.497 4.082 16.464 3.882 16.402C3.683 16.335 3.496 16.239 3.324 16.118C3.156 15.993 3.007 15.844 2.882 15.676C2.761 15.504 2.665 15.317 2.598 15.118C2.536 14.918 2.503 14.71 2.5 14.5L2.5 5.5C2.503 5.29 2.536 5.082 2.598 4.882C2.665 4.683 2.761 4.496 2.882 4.324C3.007 4.156 3.156 4.007 3.324 3.882C3.496 3.761 3.683 3.665 3.882 3.598C4.082 3.536 4.29 3.503 4.5 3.5L19.5 3.5C19.71 3.503 19.918 3.536 20.118 3.598C20.317 3.665 20.504 3.761 20.676 3.882C20.844 4.007 20.993 4.156 21.118 4.324C21.239 4.496 21.335 4.683 21.402 4.882C21.464 5.082 21.497 5.29 21.5 5.5L21.5 12" }],
        ["path", { d: "M8 21L12.5 21" }],
        ["path", { d: "M12 19.9L12 21" }],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["circle", { cx: 17.4, cy: 16.9, r: 2.8 }, "fill"],
        ["path", { d: "M19.6 19.1l2 2" }],
    ],

    "monitor-lock": [
        ["rect", { x: 2.5, y: 3.5, width: 19, height: 13, rx: 2 }, "area"],
        ["path", { d: "M11.6 16.5L4.5 16.5C4.29 16.497 4.082 16.464 3.882 16.402C3.683 16.335 3.496 16.239 3.324 16.118C3.156 15.993 3.007 15.844 2.882 15.676C2.761 15.504 2.665 15.317 2.598 15.118C2.536 14.918 2.503 14.71 2.5 14.5L2.5 5.5C2.503 5.29 2.536 5.082 2.598 4.882C2.665 4.683 2.761 4.496 2.882 4.324C3.007 4.156 3.156 4.007 3.324 3.882C3.496 3.761 3.683 3.665 3.882 3.598C4.082 3.536 4.29 3.503 4.5 3.5L19.5 3.5C19.71 3.503 19.918 3.536 20.118 3.598C20.317 3.665 20.504 3.761 20.676 3.882C20.844 4.007 20.993 4.156 21.118 4.324C21.239 4.496 21.335 4.683 21.402 4.882C21.464 5.082 21.497 5.29 21.5 5.5L21.5 12" }],
        ["path", { d: "M8 21L12.5 21" }],
        ["path", { d: "M12 19.9L12 21" }],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["path", { d: "M15.6 17.1h4.8a1 1 0 0 1 1 1v2.6a1 1 0 0 1-1 1h-4.8a1 1 0 0 1-1-1v-2.6a1 1 0 0 1 1-1Z" }, "fill"],
        ["path", { d: "M16.1 17.1v-1.3a1.9 1.9 0 0 1 3.8 0v1.3" }],
    ],

    "server-plus": [
        ["rect", { x: 3, y: 3, width: 18, height: 7.5, rx: 2 }, "fill"],
        ["rect", { x: 3, y: 13.5, width: 18, height: 7.5, rx: 2 }, "area"],
        ["path", { d: "M12.5 21L5 21C4.79 20.997 4.582 20.964 4.382 20.902C4.183 20.835 3.996 20.739 3.824 20.618C3.656 20.493 3.507 20.344 3.382 20.176C3.261 20.004 3.165 19.817 3.098 19.618C3.036 19.418 3.003 19.21 3 19L3 15.5C3.003 15.29 3.036 15.082 3.098 14.882C3.165 14.683 3.261 14.496 3.382 14.324C3.507 14.156 3.656 14.007 3.824 13.882C3.996 13.761 4.183 13.665 4.382 13.598C4.582 13.536 4.79 13.503 5 13.5L12.9 13.5" }],
        ["path", { d: "M7 6.75h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M7 17.25h.01", strokeWidth: 2.5 }, "cut"],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["path", { d: "M18 14.5v6" }],
        ["path", { d: "M15 17.5h6" }],
    ],

    "server-check": [
        ["rect", { x: 3, y: 3, width: 18, height: 7.5, rx: 2 }, "fill"],
        ["rect", { x: 3, y: 13.5, width: 18, height: 7.5, rx: 2 }, "area"],
        ["path", { d: "M12.5 21L5 21C4.79 20.997 4.582 20.964 4.382 20.902C4.183 20.835 3.996 20.739 3.824 20.618C3.656 20.493 3.507 20.344 3.382 20.176C3.261 20.004 3.165 19.817 3.098 19.618C3.036 19.418 3.003 19.21 3 19L3 15.5C3.003 15.29 3.036 15.082 3.098 14.882C3.165 14.683 3.261 14.496 3.382 14.324C3.507 14.156 3.656 14.007 3.824 13.882C3.996 13.761 4.183 13.665 4.382 13.598C4.582 13.536 4.79 13.503 5 13.5L12.9 13.5" }],
        ["path", { d: "M7 6.75h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M7 17.25h.01", strokeWidth: 2.5 }, "cut"],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["path", { d: "M15 17.8l2 2 4-4.6" }],
    ],

    "server-x": [
        ["rect", { x: 3, y: 3, width: 18, height: 7.5, rx: 2 }, "fill"],
        ["rect", { x: 3, y: 13.5, width: 18, height: 7.5, rx: 2 }, "area"],
        ["path", { d: "M12.5 21L5 21C4.79 20.997 4.582 20.964 4.382 20.902C4.183 20.835 3.996 20.739 3.824 20.618C3.656 20.493 3.507 20.344 3.382 20.176C3.261 20.004 3.165 19.817 3.098 19.618C3.036 19.418 3.003 19.21 3 19L3 15.5C3.003 15.29 3.036 15.082 3.098 14.882C3.165 14.683 3.261 14.496 3.382 14.324C3.507 14.156 3.656 14.007 3.824 13.882C3.996 13.761 4.183 13.665 4.382 13.598C4.582 13.536 4.79 13.503 5 13.5L12.9 13.5" }],
        ["path", { d: "M7 6.75h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M7 17.25h.01", strokeWidth: 2.5 }, "cut"],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["path", { d: "M15.7 15.2l4.6 4.6" }],
        ["path", { d: "M20.3 15.2l-4.6 4.6" }],
    ],

    "server-bolt": [
        ["rect", { x: 3, y: 3, width: 18, height: 7.5, rx: 2 }, "fill"],
        ["rect", { x: 3, y: 13.5, width: 18, height: 7.5, rx: 2 }, "area"],
        ["path", { d: "M12.5 21L5 21C4.79 20.997 4.582 20.964 4.382 20.902C4.183 20.835 3.996 20.739 3.824 20.618C3.656 20.493 3.507 20.344 3.382 20.176C3.261 20.004 3.165 19.817 3.098 19.618C3.036 19.418 3.003 19.21 3 19L3 15.5C3.003 15.29 3.036 15.082 3.098 14.882C3.165 14.683 3.261 14.496 3.382 14.324C3.507 14.156 3.656 14.007 3.824 13.882C3.996 13.761 4.183 13.665 4.382 13.598C4.582 13.536 4.79 13.503 5 13.5L12.9 13.5" }],
        ["path", { d: "M7 6.75h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M7 17.25h.01", strokeWidth: 2.5 }, "cut"],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["path", { d: "M18.9 13.9l-3.4 4.2H18l-.9 3 3.4-4.2H18Z" }, "fill"],
    ],

    "server-search": [
        ["rect", { x: 3, y: 3, width: 18, height: 7.5, rx: 2 }, "fill"],
        ["rect", { x: 3, y: 13.5, width: 18, height: 7.5, rx: 2 }, "area"],
        ["path", { d: "M12.5 21L5 21C4.79 20.997 4.582 20.964 4.382 20.902C4.183 20.835 3.996 20.739 3.824 20.618C3.656 20.493 3.507 20.344 3.382 20.176C3.261 20.004 3.165 19.817 3.098 19.618C3.036 19.418 3.003 19.21 3 19L3 15.5C3.003 15.29 3.036 15.082 3.098 14.882C3.165 14.683 3.261 14.496 3.382 14.324C3.507 14.156 3.656 14.007 3.824 13.882C3.996 13.761 4.183 13.665 4.382 13.598C4.582 13.536 4.79 13.503 5 13.5L12.9 13.5" }],
        ["path", { d: "M7 6.75h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M7 17.25h.01", strokeWidth: 2.5 }, "cut"],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["circle", { cx: 17.4, cy: 16.9, r: 2.8 }, "fill"],
        ["path", { d: "M19.6 19.1l2 2" }],
    ],

    "server-shield": [
        ["rect", { x: 3, y: 3, width: 18, height: 7.5, rx: 2 }, "fill"],
        ["rect", { x: 3, y: 13.5, width: 18, height: 7.5, rx: 2 }, "area"],
        ["path", { d: "M12.5 21L5 21C4.79 20.997 4.582 20.964 4.382 20.902C4.183 20.835 3.996 20.739 3.824 20.618C3.656 20.493 3.507 20.344 3.382 20.176C3.261 20.004 3.165 19.817 3.098 19.618C3.036 19.418 3.003 19.21 3 19L3 15.5C3.003 15.29 3.036 15.082 3.098 14.882C3.165 14.683 3.261 14.496 3.382 14.324C3.507 14.156 3.656 14.007 3.824 13.882C3.996 13.761 4.183 13.665 4.382 13.598C4.582 13.536 4.79 13.503 5 13.5L12.9 13.5" }],
        ["path", { d: "M7 6.75h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M7 17.25h.01", strokeWidth: 2.5 }, "cut"],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["path", { d: "M18 13.5l-3.4 1.3v2.8c0 1.9 1.4 3.3 3.4 4.1 2-.8 3.4-2.2 3.4-4.1v-2.8Z" }, "fill"],
    ],

    "server-off": [
        ["rect", { x: 3, y: 3, width: 18, height: 7.5, rx: 2 }, "area"],
        ["path", { d: "M7.7 3L19 3C19.21 3.003 19.418 3.036 19.618 3.098C19.817 3.165 20.004 3.261 20.176 3.382C20.344 3.507 20.493 3.656 20.618 3.824C20.739 3.996 20.835 4.183 20.902 4.382C20.964 4.582 20.997 4.79 21 5L21 8.5C20.997 8.71 20.964 8.918 20.902 9.118C20.835 9.317 20.739 9.504 20.618 9.676C20.493 9.844 20.344 9.993 20.176 10.118C20.004 10.239 19.817 10.335 19.618 10.402C19.418 10.464 19.21 10.497 19 10.5L15.2 10.5M5.8 10.5L5 10.5C4.79 10.497 4.582 10.464 4.382 10.402C4.183 10.335 3.996 10.239 3.824 10.118C3.656 9.993 3.507 9.844 3.382 9.676C3.261 9.504 3.165 9.317 3.098 9.118C3.036 8.918 3.003 8.71 3 8.5L3 7.7" }],
        ["rect", { x: 3, y: 13.5, width: 18, height: 7.5, rx: 2 }, "area"],
        ["path", { d: "M18.2 13.5L19 13.5C19.21 13.503 19.418 13.536 19.618 13.598C19.817 13.665 20.004 13.761 20.176 13.882C20.344 14.007 20.493 14.156 20.618 14.324C20.739 14.496 20.835 14.683 20.902 14.882C20.964 15.082 20.997 15.29 21 15.5L21 16.3M16.3 21L5 21C4.79 20.997 4.582 20.964 4.382 20.902C4.183 20.835 3.996 20.739 3.824 20.618C3.656 20.493 3.507 20.344 3.382 20.176C3.261 20.004 3.165 19.817 3.098 19.618C3.036 19.418 3.003 19.21 3 19L3 15.5C3.003 15.29 3.036 15.082 3.098 14.882C3.165 14.683 3.261 14.496 3.382 14.324C3.507 14.156 3.656 14.007 3.824 13.882C3.996 13.761 4.183 13.665 4.382 13.598C4.582 13.536 4.79 13.503 5 13.5L8.8 13.5" }],
        ["path", { d: "M7 17.25h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M3 3l18 18", strokeWidth: 5 }, "gap"],
        ["path", { d: "M3 3l18 18" }],
    ],

    "battery-plus": [
        ["rect", { x: 2, y: 7, width: 17, height: 10, rx: 2 }, "fill"],
        ["path", { d: "M22 11v2" }],
        ["path", { d: "M10 9.75v4.5" }, "cut"],
        ["path", { d: "M7.75 12h4.5" }, "cut"],
    ],

    "battery-question": [
        ["rect", { x: 2, y: 7, width: 17, height: 10, rx: 2 }, "fill"],
        ["path", { d: "M22 11v2" }],
        ["path", { d: "M8.575 10.95a1.425 1.425 0 1 1 2.025 1.275c-.45.225-.6.45-.6.75" }, "cut"],
        ["path", { d: "M10 14.7h.008", strokeWidth: 2.2 }, "cut"],
    ],

    "battery-off": [
        ["rect", { x: 2, y: 7, width: 17, height: 10, rx: 2 }, "area"],
        ["path", { d: "M11.7 7L17 7C17.21 7.003 17.418 7.036 17.618 7.098C17.817 7.165 18.004 7.261 18.176 7.382C18.344 7.507 18.493 7.656 18.618 7.824C18.739 7.996 18.835 8.183 18.902 8.382C18.964 8.582 18.997 8.79 19 9L19 14.3M12.3 17L4 17C3.79 16.997 3.582 16.964 3.382 16.902C3.183 16.835 2.996 16.739 2.824 16.618C2.656 16.493 2.507 16.344 2.382 16.176C2.261 16.004 2.165 15.817 2.098 15.618C2.036 15.418 2.003 15.21 2 15L2 9C2.003 8.79 2.036 8.582 2.098 8.382C2.165 8.183 2.261 7.996 2.382 7.824C2.486 7.684 2.607 7.557 2.741 7.446" }],
        ["path", { d: "M22 11v2" }],
        ["path", { d: "M3 3l18 18", strokeWidth: 5 }, "gap"],
        ["path", { d: "M3 3l18 18" }],
    ],

    "printer-check": [
        ["path", { d: "M6 9V3h12v6" }],
        ["path", { d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" }, "area"],
        ["path", { d: "M6 18L4 18C3.79 17.997 3.582 17.964 3.382 17.902C3.183 17.835 2.996 17.739 2.824 17.618C2.656 17.493 2.507 17.344 2.382 17.176C2.261 17.004 2.165 16.817 2.098 16.618C2.036 16.418 2.003 16.21 2 16L2 11C2.003 10.79 2.036 10.582 2.098 10.382C2.165 10.183 2.261 9.996 2.382 9.824C2.507 9.656 2.656 9.507 2.824 9.382C2.996 9.261 3.183 9.165 3.382 9.098C3.582 9.036 3.79 9.003 4 9L20 9C20.21 9.003 20.418 9.036 20.618 9.098C20.817 9.165 21.004 9.261 21.176 9.382C21.344 9.507 21.493 9.656 21.618 9.824C21.739 9.996 21.835 10.183 21.902 10.382C21.964 10.582 21.997 10.79 22 11L22 12.4" }],
        ["path", { d: "M12.5 21L6.5 21C6.448 20.999 6.396 20.991 6.345 20.976C6.296 20.959 6.249 20.935 6.206 20.905C6.164 20.873 6.127 20.836 6.095 20.794C6.065 20.751 6.041 20.704 6.024 20.655C6.009 20.604 6.001 20.552 6 20.5L6 14.5C6.001 14.448 6.009 14.396 6.024 14.345C6.041 14.296 6.065 14.249 6.095 14.206C6.127 14.164 6.164 14.127 6.206 14.095C6.249 14.065 6.296 14.041 6.345 14.024C6.396 14.009 6.448 14.001 6.5 14L12.5 14" }, "cut"],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["path", { d: "M15 17.8l2 2 4-4.6" }],
    ],

    "printer-x": [
        ["path", { d: "M6 9V3h12v6" }],
        ["path", { d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" }, "area"],
        ["path", { d: "M6 18L4 18C3.79 17.997 3.582 17.964 3.382 17.902C3.183 17.835 2.996 17.739 2.824 17.618C2.656 17.493 2.507 17.344 2.382 17.176C2.261 17.004 2.165 16.817 2.098 16.618C2.036 16.418 2.003 16.21 2 16L2 11C2.003 10.79 2.036 10.582 2.098 10.382C2.165 10.183 2.261 9.996 2.382 9.824C2.507 9.656 2.656 9.507 2.824 9.382C2.996 9.261 3.183 9.165 3.382 9.098C3.582 9.036 3.79 9.003 4 9L20 9C20.21 9.003 20.418 9.036 20.618 9.098C20.817 9.165 21.004 9.261 21.176 9.382C21.344 9.507 21.493 9.656 21.618 9.824C21.739 9.996 21.835 10.183 21.902 10.382C21.964 10.582 21.997 10.79 22 11L22 12.4" }],
        ["path", { d: "M12.5 21L6.5 21C6.448 20.999 6.396 20.991 6.345 20.976C6.296 20.959 6.249 20.935 6.206 20.905C6.164 20.873 6.127 20.836 6.095 20.794C6.065 20.751 6.041 20.704 6.024 20.655C6.009 20.604 6.001 20.552 6 20.5L6 14.5C6.001 14.448 6.009 14.396 6.024 14.345C6.041 14.296 6.065 14.249 6.095 14.206C6.127 14.164 6.164 14.127 6.206 14.095C6.249 14.065 6.296 14.041 6.345 14.024C6.396 14.009 6.448 14.001 6.5 14L12.5 14" }, "cut"],
        ["circle", { cx: 18, cy: 17.5, r: 5.6, strokeWidth: 0 }, "gap"],
        ["path", { d: "M15.7 15.2l4.6 4.6" }],
        ["path", { d: "M20.3 15.2l-4.6 4.6" }],
    ],

    "printer-off": [
        ["path", { d: "M7.7 3L18 3L18 9" }],
        ["path", { d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" }, "area"],
        ["path", { d: "M6 18L4 18C3.79 17.997 3.582 17.964 3.382 17.902C3.183 17.835 2.996 17.739 2.824 17.618C2.656 17.493 2.507 17.344 2.382 17.176C2.261 17.004 2.165 16.817 2.098 16.618C2.036 16.418 2.003 16.21 2 16L2 11C2.003 10.79 2.036 10.582 2.098 10.382C2.165 10.183 2.261 9.996 2.382 9.824C2.507 9.656 2.656 9.507 2.824 9.382C2.996 9.261 3.183 9.165 3.382 9.098C3.582 9.036 3.79 9.003 4 9L4.3 9M13.7 9L20 9C20.21 9.003 20.418 9.036 20.618 9.098C20.817 9.165 21.004 9.261 21.176 9.382C21.344 9.507 21.493 9.656 21.618 9.824C21.739 9.996 21.835 10.183 21.902 10.382C21.964 10.582 21.997 10.79 22 11L22 16C21.997 16.21 21.964 16.418 21.902 16.618C21.857 16.75 21.8 16.878 21.732 17" }],
        ["path", { d: "M16.3 21L6.5 21C6.448 20.999 6.396 20.991 6.345 20.976C6.296 20.959 6.249 20.935 6.206 20.905C6.164 20.873 6.127 20.836 6.095 20.794C6.065 20.751 6.041 20.704 6.024 20.655C6.009 20.604 6.001 20.552 6 20.5L6 14.5C6.001 14.448 6.009 14.396 6.024 14.345C6.041 14.296 6.065 14.249 6.095 14.206C6.127 14.164 6.164 14.127 6.206 14.095C6.249 14.065 6.296 14.041 6.345 14.024C6.396 14.009 6.448 14.001 6.5 14L9.3 14" }, "cut"],
        ["path", { d: "M3 3l18 18", strokeWidth: 5 }, "gap"],
        ["path", { d: "M3 3l18 18" }],
    ],
});

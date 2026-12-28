import { defineIcons } from "./types.ts";

export const games = defineIcons({
    "dice-one": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 3.5 }, "fill"],
        ["path", { d: "M12 12h.01", strokeWidth: 3.2 }, "cut"],
    ],

    "dice-two": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 3.5 }, "fill"],
        ["path", { d: "M8 8h.01", strokeWidth: 3 }, "cut"],
        ["path", { d: "M16 16h.01", strokeWidth: 3 }, "cut"],
    ],

    "dice-three": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 3.5 }, "fill"],
        ["path", { d: "M8 8h.01", strokeWidth: 3 }, "cut"],
        ["path", { d: "M12 12h.01", strokeWidth: 3 }, "cut"],
        ["path", { d: "M16 16h.01", strokeWidth: 3 }, "cut"],
    ],

    "dice-four": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 3.5 }, "fill"],
        ["path", { d: "M8 8h.01", strokeWidth: 3 }, "cut"],
        ["path", { d: "M16 8h.01", strokeWidth: 3 }, "cut"],
        ["path", { d: "M8 16h.01", strokeWidth: 3 }, "cut"],
        ["path", { d: "M16 16h.01", strokeWidth: 3 }, "cut"],
    ],

    "dice-six": [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 3.5 }, "fill"],
        ["path", { d: "M8 7.5h.01", strokeWidth: 3 }, "cut"],
        ["path", { d: "M16 7.5h.01", strokeWidth: 3 }, "cut"],
        ["path", { d: "M8 12h.01", strokeWidth: 3 }, "cut"],
        ["path", { d: "M16 12h.01", strokeWidth: 3 }, "cut"],
        ["path", { d: "M8 16.5h.01", strokeWidth: 3 }, "cut"],
        ["path", { d: "M16 16.5h.01", strokeWidth: 3 }, "cut"],
    ],

    dices: [
        ["rect", { x: 9.5, y: 2.5, width: 12, height: 12, rx: 2.5 }, "area"],
        ["path", { d: "M9.5 8.5L9.5 5C9.5 4.337 9.763 3.701 10.232 3.232C10.701 2.763 11.337 2.5 12 2.5L19 2.5C19.663 2.5 20.299 2.763 20.768 3.232C21.237 3.701 21.5 4.337 21.5 5L21.5 12C21.5 12.663 21.237 13.299 20.768 13.768C20.299 14.237 19.663 14.5 19 14.5L15.5 14.5" }],
        ["path", { d: "M18.3 5.7h.01", strokeWidth: 2.6 }, "cut"],
        ["rect", { x: 1.5, y: 8.5, width: 14, height: 14, rx: 3.5, strokeWidth: 0 }, "gap"],
        ["rect", { x: 2.5, y: 9.5, width: 12, height: 12, rx: 2.5 }, "fill"],
        ["path", { d: "M5.7 12.7h.01", strokeWidth: 2.6 }, "cut"],
        ["path", { d: "M8.5 15.5h.01", strokeWidth: 2.6 }, "cut"],
        ["path", { d: "M11.3 18.3h.01", strokeWidth: 2.6 }, "cut"],
    ],

    "chess-pawn": [
        ["circle", { cx: 12, cy: 5.25, r: 2.75 }, "fill"],
        ["path", { d: "M9 11h6" }],
        ["path", { d: "M10.5 11C10.5 13.5 9.5 16.5 8 18h8c-1.5-1.5-2.5-4.5-2.5-7" }],
        ["rect", { x: 5, y: 18, width: 14, height: 3.5, rx: 1 }, "fill"],
    ],

    "chess-rook": [
        ["path", { d: "M6 3h2v2.5h3V3h2v2.5h3V3h2v5l-2 2v8H8v-8L6 8z" }, "fill"],
        ["rect", { x: 5, y: 18, width: 14, height: 3.5, rx: 1 }, "fill"],
    ],

    "chess-knight": [
        ["path", { d: "M8 18c0-3.5 1.5-5 3-6.5l-3.5 1.5L5 11l4-6 1-2.5 1.5 2.5c4.5.5 7 4 7 8.5V18z" }, "fill"],
        ["path", { d: "M11.5 8h.01" }, "cut"],
        ["rect", { x: 5, y: 18, width: 14, height: 3.5, rx: 1 }, "fill"],
    ],

    "chess-bishop": [
        ["path", { d: "M12 3h.01", strokeWidth: 2.5 }],
        ["path", { d: "M12 5.5c-2.2 1.8-3.5 3.6-3.5 5.5a3.5 3.5 0 0 0 7 0c0-1.9-1.3-3.7-3.5-5.5z" }, "fill"],
        ["path", { d: "M13.2 8.3l-1.6 2" }, "cut"],
        ["path", { d: "M10 14.2 9 18h6l-1-3.8" }, "cut"],
        ["rect", { x: 5, y: 18, width: 14, height: 3.5, rx: 1 }, "fill"],
    ],

    "chess-queen": [
        ["path", { d: "M8 18 6 9l3.5 3L12 6.5l2.5 5.5 3.5-3-2 9z" }, "fill"],
        ["path", { d: "M6 6.2h.01", strokeWidth: 2.5 }],
        ["path", { d: "M12 3.5h.01", strokeWidth: 2.5 }],
        ["path", { d: "M18 6.2h.01", strokeWidth: 2.5 }],
        ["rect", { x: 5, y: 18, width: 14, height: 3.5, rx: 1 }, "fill"],
    ],

    "chess-king": [
        ["path", { d: "M12 2.5v4.5" }],
        ["path", { d: "M10 4.5h4" }],
        ["path", { d: "M8 18l-1.2-6.5C6.8 9.8 9 9 12 9s5.2.8 5.2 2.5L16 18" }],
        ["path", { d: "M8.6 14.5h6.8" }],
        ["rect", { x: 5, y: 18, width: 14, height: 3.5, rx: 1 }, "fill"],
    ],

    "playing-cards": [
        ["path", { d: "M8.5 5.5 4.6 6.6a1.5 1.5 0 0 0-1 1.9l3.6 12.3a1.5 1.5 0 0 0 1.9 1l5.4-1.6" }],
        ["rect", { x: 8.5, y: 2.5, width: 12, height: 17, rx: 2 }, "fill"],
        ["path", { d: "M14.5 15c-2-1.4-3.3-2.6-3.3-4a1.7 1.7 0 0 1 3.3-.6 1.7 1.7 0 0 1 3.3.6c0 1.4-1.3 2.6-3.3 4z", strokeWidth: 0 }, "inlay"],
    ],

    spade: [
        ["path", { d: "M12 3C9 6.5 4.5 9 4.5 13a3.8 3.8 0 0 0 6.5 2.6L10.3 20.5h3.4L13 15.6A3.8 3.8 0 0 0 19.5 13C19.5 9 15 6.5 12 3z" }, "fill"],
    ],

    club: [
        ["path", { d: "M8.545 9.315A4 4 0 1 1 15.455 9.315A4 4 0 1 1 13.2 15.749L13.5 20.5h-3L10.8 15.749A4 4 0 1 1 8.545 9.315z" }, "fill"],
    ],

    ghost: [
        ["path", { d: "M5 21V10a7 7 0 0 1 14 0v11l-2.3-1.8-2.4 1.8-2.3-1.8-2.3 1.8-2.4-1.8z" }, "fill"],
        ["path", { d: "M9.5 10h.01", strokeWidth: 2.5 }, "cut"],
        ["path", { d: "M14.5 10h.01", strokeWidth: 2.5 }, "cut"],
    ],

    sword: [
        ["path", { d: "M21 3l-1 4.5-9 9-3.5-3.5 9-9z" }, "fill"],
        ["path", { d: "M4.5 10l9.5 9.5" }],
        ["path", { d: "M9.25 14.75 5.5 18.5" }],
        ["path", { d: "M4.3 19.7h.01", strokeWidth: 3 }],
    ],

    potion: [
        ["path", { d: "M9.5 2.5h5" }],
        ["path", { d: "M10.5 2.5v5.3A6.5 6.5 0 1 0 13.5 7.8V2.5" }],
        ["path", { d: "M6 14c2-1 4 1 6 0s4-1 6 0" }],
        ["path", { d: "M11 17.5h.01" }],
        ["path", { d: "M14 16.5h.01", strokeWidth: 1.6 }],
    ],

    "treasure-chest": [
        ["path", { d: "M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }, "fill"],
        ["path", { d: "M3 11V8.5A4.5 4.5 0 0 1 7.5 4h9A4.5 4.5 0 0 1 21 8.5V11" }],
        ["rect", { x: 10, y: 9, width: 4, height: 5, rx: 1 }, "cut"],
    ],

    domino: [
        ["rect", { x: 6.5, y: 2, width: 11, height: 20, rx: 2.5 }, "fill"],
        ["path", { d: "M6.5 12h11" }, "cut"],
        ["path", { d: "M12 7h.01", strokeWidth: 2.8 }, "cut"],
        ["path", { d: "M9.5 14.75h.01", strokeWidth: 2.6 }, "cut"],
        ["path", { d: "M14.5 19.25h.01", strokeWidth: 2.6 }, "cut"],
    ],

    "poker-chip": [
        ["circle", { cx: 12, cy: 12, r: 9.5 }, "fill"],
        ["circle", { cx: 12, cy: 12, r: 4.5 }, "cut"],
        ["path", { d: "M14.679 5.533L15.635 3.223" }, "cut"],
        ["path", { d: "M18.467 9.321L20.777 8.365" }, "cut"],
        ["path", { d: "M18.467 14.679L20.777 15.635" }, "cut"],
        ["path", { d: "M14.679 18.467L15.635 20.777" }, "cut"],
        ["path", { d: "M9.321 18.467L8.365 20.777" }, "cut"],
        ["path", { d: "M5.533 14.679L3.223 15.635" }, "cut"],
        ["path", { d: "M5.533 9.321L3.223 8.365" }, "cut"],
        ["path", { d: "M9.321 5.533L8.365 3.223" }, "cut"],
    ],

    "gamepad-retro": [
        ["rect", { x: 2, y: 6.5, width: 20, height: 11, rx: 2 }, "fill"],
        ["path", { d: "M7 9.5v5" }, "cut"],
        ["path", { d: "M4.5 12h5" }, "cut"],
        ["path", { d: "M15 13.25h.01", strokeWidth: 2.8 }, "cut"],
        ["path", { d: "M18.25 10.75h.01", strokeWidth: 2.8 }, "cut"],
    ],

    "arcade-machine": [
        ["path", { d: "M5.5 21.5V14l1.5-1.5V4a1.5 1.5 0 0 1 1.5-1.5h7A1.5 1.5 0 0 1 17 4v8.5l1.5 1.5v7.5" }, "fill"],
        ["rect", { x: 9, y: 5, width: 6, height: 5, rx: 1 }, "cut"],
        ["path", { d: "M5.5 14h13" }, "cut"],
        ["path", { d: "M10 17.5h.01", strokeWidth: 2.2 }, "cut"],
        ["path", { d: "M14 17.5h.01", strokeWidth: 2.2 }, "cut"],
    ],

    bomb: [
        ["circle", { cx: 10, cy: 14, r: 7 }, "fill"],
        ["path", { d: "M14.5 8.5 16.5 6.5" }],
        ["path", { d: "M16.5 6.5c.5-1.5 1.5-2.5 3-2.5" }],
        ["path", { d: "M20.5 2v1" }],
        ["path", { d: "M22 5.5h-1" }],
    ],

    meeple: [
        ["path", { d: "M12 2.5a3 3 0 0 0-3 3c0 .8.3 1.5.8 2C6 8 3 9 3 11c0 1.3 2 1.5 4.5 2L5 20a1 1 0 0 0 1 1.5h3.5L12 17l2.5 4.5H18a1 1 0 0 0 1-1.5l-2.5-7c2.5-.5 4.5-.7 4.5-2 0-2-3-3-6.8-3.5.5-.5.8-1.2.8-2a3 3 0 0 0-3-3z" }, "fill"],
    ],

    skull: [
        ["path", { d: "M8 21v-3.5a1 1 0 0 0-.6-.9C4.8 15.3 3.5 13 3.5 10a8.5 8.5 0 0 1 17 0c0 3-1.3 5.3-3.9 6.6a1 1 0 0 0-.6.9V21z" }, "fill"],
        ["circle", { cx: 8.5, cy: 11, r: 2 }, "cut"],
        ["circle", { cx: 15.5, cy: 11, r: 2 }, "cut"],
        ["path", { d: "M12 21v-2.5" }, "cut"],
    ],

    "tic-tac-toe": [
        ["path", { d: "M8.7 3v18" }],
        ["path", { d: "M15.3 3v18" }],
        ["path", { d: "M3 8.7h18" }],
        ["path", { d: "M3 15.3h18" }],
    ],

    maze: [
        ["path", { d: "M12 21H3V3h18v18h-4.5" }],
        ["path", { d: "M12 21v-4.5H7.5v-9h9V12H12" }],
    ],

    "slot-machine": [
        ["rect", { x: 2.5, y: 5, width: 16, height: 16.5, rx: 2 }, "fill"],
        ["rect", { x: 5, y: 9, width: 11, height: 5.5, rx: 0.5 }, "cut"],
        ["path", { d: "M8.7 9v5.5" }, "cut"],
        ["path", { d: "M12.3 9v5.5" }, "cut"],
        ["path", { d: "M18.5 13h3V6" }],
        ["path", { d: "M21.5 4.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M8 18h5" }, "cut"],
    ],

    roulette: [
        ["circle", { cx: 12, cy: 12, r: 9.5 }, "fill"],
        ["circle", { cx: 12, cy: 12, r: 3 }, "cut"],
        ["path", { d: "M12 2.5V9" }, "cut"],
        ["path", { d: "M12 15v6.5" }, "cut"],
        ["path", { d: "M2.5 12H9" }, "cut"],
        ["path", { d: "M15 12h6.5" }, "cut"],
    ],

    "puzzle-cube": [
        ["path", { d: "M12 2.5 20.5 7v10L12 21.5 3.5 17V7z" }, "fill"],
        ["path", { d: "M3.5 7l8.5 4.5L20.5 7" }, "cut"],
        ["path", { d: "M12 11.5v10" }, "cut"],
        ["path", { d: "M7.7 9.3v10" }, "cut"],
        ["path", { d: "M16.3 9.3v10" }, "cut"],
        ["path", { d: "M3.5 12l8.5 4.5 8.5-4.5" }, "cut"],
    ],

    "yo-yo": [
        ["circle", { cx: 12, cy: 15, r: 6.5 }, "fill"],
        ["circle", { cx: 12, cy: 15, r: 2 }, "cut"],
        ["path", { d: "M12 8.5V5a2.5 2.5 0 1 1 2.5 2.5" }],
    ],

    "spinning-top": [
        ["path", { d: "M12 2.5V6" }],
        ["path", { d: "M4 9.5C4 7 7.5 6 12 6s8 1 8 3.5c0 5-5 7.5-8 12-3-4.5-8-7-8-12z" }, "fill"],
        ["path", { d: "M4.5 11c4.5 2 10.5 2 15 0" }, "cut"],
    ],

    "toy-brick": [
        ["rect", { x: 2.5, y: 8.5, width: 19, height: 11.5, rx: 1.5 }, "fill"],
        ["rect", { x: 5.5, y: 4.5, width: 4.5, height: 4, rx: 1 }, "fill"],
        ["rect", { x: 14, y: 4.5, width: 4.5, height: 4, rx: 1 }, "fill"],
    ],

    swords: [
        ["path", { d: "M14.5 14.5 4 4V2.5h1.5L16 13" }],
        ["path", { d: "M9.5 14.5 20 4V2.5h-1.5L8 13" }],
        ["path", { d: "M12.5 18l5.5-5.5" }],
        ["path", { d: "M11.5 18 6 12.5" }],
        ["path", { d: "M16 16l4.5 4.5" }],
        ["path", { d: "M8 16l-4.5 4.5" }],
    ],

    scroll: [
        ["path", { d: "M7 3h11.5A2.5 2.5 0 0 0 16 5.5v13A2.5 2.5 0 0 1 13.5 21H5a2.5 2.5 0 0 0 2-2.5z" }, "fill"],
        ["path", { d: "M18.5 3A2.5 2.5 0 0 1 21 5.5V8h-5" }],
        ["path", { d: "M5 21a2.5 2.5 0 0 1-2.5-2.5V17H7" }],
        ["path", { d: "M10 9h3" }, "cut"],
        ["path", { d: "M10 13h3" }, "cut"],
    ],

    "knight-helmet": [
        ["path", { d: "M12 3c5 0 7.5 3.5 7.5 8v8L14 21.5h-4L4.5 19v-8C4.5 6.5 7 3 12 3z" }, "fill"],
        ["path", { d: "M4.5 11.5h15" }, "cut"],
        ["path", { d: "M12 11.5v10" }, "cut"],
        ["path", { d: "M8.5 15.5v2" }, "cut"],
        ["path", { d: "M15.5 15.5v2" }, "cut"],
        ["path", { d: "M12 3c1-1.5 3-1.5 4.5-1" }],
    ],

    "magic-staff": [
        ["path", { d: "M3.5 21 14 9.5" }],
        ["path", { d: "M17 2.5 21 6.5 17 10.5 13 6.5z" }, "fill"],
        ["path", { d: "M9 4.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M20 14h.01", strokeWidth: 2.4 }],
    ],

    "crystal-ball": [
        ["circle", { cx: 12, cy: 9.5, r: 7.5 }, "fill"],
        ["path", { d: "M7 16h10l2 5.5H5z" }, "fill"],
        ["path", { d: "M8.5 9.5a3.5 3.5 0 0 1 3.5-3.5" }, "cut"],
    ],

    "dice-d20": [
        ["path", { d: "M12 2 20.7 7v10L12 22l-8.7-5V7z" }, "fill"],
        ["path", { d: "M12 6.5 17.5 15.5h-11z" }, "cut"],
        ["path", { d: "M12 2v4.5" }, "cut"],
        ["path", { d: "M3.3 7 12 6.5 20.7 7" }, "cut"],
        ["path", { d: "M3.3 17l3.2-1.5" }, "cut"],
        ["path", { d: "M20.7 17l-3.2-1.5" }, "cut"],
        ["path", { d: "M12 22v-6.5" }, "cut"],
    ],

    slingshot: [
        ["path", { d: "M12 21.5V13" }],
        ["path", { d: "M12 13C8 13 6 10 6 4" }],
        ["path", { d: "M12 13c4 0 6-3 6-9" }],
        ["path", { d: "M6 5.5c3 3.5 9 3.5 12 0" }],
        ["path", { d: "M12 8.5h.01", strokeWidth: 2.4 }],
    ],

    boomerang: [
        ["path", { d: "M3 5.5C3 3.5 5.5 2.5 7 4l5 6.5L18.5 4c1.5-1.5 3.5 0 2.5 2l-6 13c-1 2.5-4.5 2.5-5.5 0z" }, "fill"],
    ],

    "playground-swing": [
        ["path", { d: "M5 3h14" }],
        ["path", { d: "M5 3 2.5 21.5" }],
        ["path", { d: "M19 3l2.5 18.5" }],
        ["path", { d: "M9 3v12" }],
        ["path", { d: "M15 3v12" }],
        ["rect", { x: 7.5, y: 14.5, width: 9, height: 2.5, rx: 1 }, "fill"],
    ],

    "playground-slide": [
        ["path", { d: "M7 21.5V4" }],
        ["path", { d: "M3 21.5V4" }],
        ["path", { d: "M3 8h4" }],
        ["path", { d: "M3 12.5h4" }],
        ["path", { d: "M3 17h4" }],
        ["path", { d: "M3 4h4c5 0 6 14 14.5 14v3.5" }],
    ],

    seesaw: [
        ["path", { d: "M2.5 9l19 7" }],
        ["path", { d: "M12 12.5l4 9H8z" }, "fill"],
        ["path", { d: "M4.5 9.7V6" }],
        ["path", { d: "M19.5 15.3v-3.7" }],
    ],

    "wizard-hat": [
        ["path", { d: "M5.5 17 11.5 2.5 18.5 17z" }, "fill"],
        ["path", { d: "M2.5 17.5c5 4 14 4 19 0" }],
        ["path", { d: "M12 9.725l.749 1.744 1.89.174-1.426 1.251.418 1.851-1.631-.97-1.631.97.418-1.851-1.426-1.251 1.89-.174Z" }, "cut"],
    ],
});

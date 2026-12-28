import { defineIcons } from "./types.ts";

export const music = defineIcons({
    playlist: [
        ["path", { d: "M3 5.5h13" }],
        ["path", { d: "M3 10.5h13" }],
        ["path", { d: "M3 15.5h7" }],
        ["circle", { cx: 15.5, cy: 18, r: 2.5 }, "fill"],
        ["path", { d: "M18 18V9.5l3.5-1.5" }],
    ],

    "playlist-add": [
        ["path", { d: "M3 6h11" }],
        ["path", { d: "M3 11h11" }],
        ["path", { d: "M3 16h7" }],
        ["path", { d: "M17.5 13v7" }],
        ["path", { d: "M14 16.5h7" }],
    ],

    "playlist-play": [
        ["path", { d: "M3 6h13" }],
        ["path", { d: "M3 11h13" }],
        ["path", { d: "M3 16h7" }],
        ["path", { d: "M14.5 13.5v7l5.5-3.5z" }, "fill"],
    ],

    equalizer: [
        ["path", { d: "M4 14v6" }],
        ["path", { d: "M8 8v12" }],
        ["path", { d: "M12 4v16" }],
        ["path", { d: "M16 10v10" }],
        ["path", { d: "M20 13v7" }],
    ],

    waveform: [
        ["path", { d: "M3 10v4" }],
        ["path", { d: "M6.5 7v10" }],
        ["path", { d: "M10 3.5v17" }],
        ["path", { d: "M13.5 8v8" }],
        ["path", { d: "M17 5.5v13" }],
        ["path", { d: "M20.5 10v4" }],
    ],

    mixer: [
        ["path", { d: "M5 3v9" }],
        ["circle", { cx: 5, cy: 14.5, r: 2.5 }, "fill"],
        ["path", { d: "M5 17v4" }],
        ["path", { d: "M12 3v2" }],
        ["circle", { cx: 12, cy: 7.5, r: 2.5 }, "fill"],
        ["path", { d: "M12 10v11" }],
        ["path", { d: "M19 3v7.5" }],
        ["circle", { cx: 19, cy: 13, r: 2.5 }, "fill"],
        ["path", { d: "M19 15.5V21" }],
    ],

    speaker: [
        ["rect", { x: 5, y: 2.5, width: 14, height: 19, rx: 2.5 }, "fill"],
        ["circle", { cx: 12, cy: 14.5, r: 3.5 }, "cut"],
        ["path", { d: "M12 7h.01", strokeWidth: 2.5 }, "cut"],
    ],

    boombox: [
        ["rect", { x: 2, y: 8, width: 20, height: 12, rx: 2 }, "fill"],
        ["path", { d: "M6 8V5.5A1.5 1.5 0 0 1 7.5 4h9A1.5 1.5 0 0 1 18 5.5V8" }],
        ["circle", { cx: 7, cy: 14, r: 2.5 }, "cut"],
        ["circle", { cx: 17, cy: 14, r: 2.5 }, "cut"],
        ["path", { d: "M11 12.5h2" }, "cut"],
        ["path", { d: "M11 15.5h2" }, "cut"],
    ],

    earbuds: [
        ["path", { d: "M9.5 7.5V19a1.25 1.25 0 0 1-2.5 0v-8.15A3.5 3.5 0 1 1 9.5 7.5z" }, "fill"],
        ["path", { d: "M14.5 7.5V19a1.25 1.25 0 0 0 2.5 0v-8.15A3.5 3.5 0 1 0 14.5 7.5z" }, "fill"],
    ],

    "mic-handheld": [
        ["circle", { cx: 15.5, cy: 8.5, r: 5 }, "fill"],
        ["path", { d: "M12 12 4.5 19.5" }],
        ["path", { d: "M11.8 6.3 17.7 12.2" }, "cut"],
    ],

    "mic-studio": [
        ["rect", { x: 8, y: 2.5, width: 8, height: 12, rx: 4 }, "fill"],
        ["path", { d: "M8 8.5h3" }, "cut"],
        ["path", { d: "M13 8.5h3" }, "cut"],
        ["path", { d: "M5 10.5a7 7 0 0 0 14 0" }],
        ["path", { d: "M12 17.5v4" }],
        ["path", { d: "M8.5 21.5h7" }],
    ],

    "music-note": [
        ["circle", { cx: 9, cy: 17.5, r: 3.5 }, "fill"],
        ["path", { d: "M12.5 17.5V3.5l6.5 3.5" }],
    ],

    "music-note-off": [
        ["circle", { cx: 9, cy: 17.5, r: 3.5 }, "area"],
        ["path", { d: "M12.494 17.303C12.498 17.368 12.5 17.434 12.5 17.5C12.5 18.428 12.131 19.318 11.475 19.975C10.818 20.631 9.928 21 9 21C8.072 21 7.182 20.631 6.525 19.975C5.869 19.318 5.5 18.428 5.5 17.5C5.5 16.572 5.869 15.682 6.525 15.025C7.182 14.369 8.072 14 9 14C9.066 14 9.132 14.002 9.197 14.006" }],
        ["path", { d: "M12.5 7.692L12.5 3.5L19 7" }],
        ["path", { d: "M3 3l18 18", strokeWidth: 5 }, "gap"],
        ["path", { d: "M3 3l18 18" }],
    ],

    album: [
        ["rect", { x: 3, y: 3, width: 18, height: 18, rx: 2 }, "fill"],
        ["circle", { cx: 12, cy: 12, r: 5 }, "cut"],
        ["path", { d: "M12 12h.01", strokeWidth: 2.5 }, "cut"],
    ],

    disc: [
        ["circle", { cx: 12, cy: 12, r: 9.5 }, "fill"],
        ["circle", { cx: 12, cy: 12, r: 2 }, "cut"],
        ["path", { d: "M5.5 12A6.5 6.5 0 0 1 12 5.5" }, "cut"],
    ],

    vinyl: [
        ["circle", { cx: 12, cy: 12, r: 9.5 }, "fill"],
        ["circle", { cx: 12, cy: 12, r: 2 }, "inlay"],
        ["circle", { cx: 12, cy: 12, r: 0.9, strokeWidth: 0 }, "hole"],
        ["path", { d: "M5.5 12a6.5 6.5 0 0 1 6.5-6.5" }, "cut"],
        ["path", { d: "M18.5 12a6.5 6.5 0 0 1-6.5 6.5" }, "cut"],
    ],

    turntable: [
        ["rect", { x: 2.5, y: 3.5, width: 19, height: 17, rx: 2 }, "fill"],
        ["circle", { cx: 10, cy: 12, r: 4.5 }, "cut"],
        ["path", { d: "M10 12h.01" }, "cut"],
        ["path", { d: "M18 7v7l-2.5 2.5" }, "cut"],
    ],

    cassette: [
        ["rect", { x: 2, y: 4.5, width: 20, height: 15, rx: 2 }, "fill"],
        ["circle", { cx: 8, cy: 10.5, r: 2 }, "cut"],
        ["circle", { cx: 16, cy: 10.5, r: 2 }, "cut"],
        ["path", { d: "M8 12.5h8" }, "cut"],
        ["path", { d: "M6 19.5l1.5-3.5h9l1.5 3.5" }, "cut"],
    ],

    podcast: [
        ["path", { d: "M5.99 16.51a8.5 8.5 0 1 1 12.02 0" }],
        ["path", { d: "M8.46 14.04a5 5 0 1 1 7.08 0" }],
        ["circle", { cx: 12, cy: 10.5, r: 1 }, "solid"],
        ["path", { d: "M12 15v6" }],
    ],

    guitar: [
        ["path", { d: "M13.7 10.3c1.4 1.4.9 2.5.5 3.6-.3.9.1 1.4.3 2.3.3 1.6-.2 3-1.3 4.1-2.4 2.4-6 1.6-8-.4s-2.8-5.6-.4-8c1.1-1.1 2.5-1.6 4.1-1.3.9.2 1.4.6 2.3.3 1.1-.4 1.1-2 2.5-.6z" }, "fill"],
        ["circle", { cx: 9.5, cy: 14.5, r: 1.5 }, "cut"],
        ["path", { d: "M12.8 11.2 18.5 5.5" }],
        ["path", { d: "M17.2 4.2l2.6 2.6" }],
    ],

    saxophone: [
        ["path", { d: "M4.5 3.5h4l1.5 1.5" }],
        ["path", { d: "M10 5v10a4.5 4.5 0 0 0 9 0v-3" }],
        ["path", { d: "M16.5 8.5h5L19 12z" }, "fill"],
        ["path", { d: "M13 8h.01" }],
        ["path", { d: "M13 11h.01" }],
        ["path", { d: "M13 14h.01" }],
    ],

    piano: [
        ["rect", { x: 3, y: 4, width: 18, height: 16, rx: 2 }, "fill"],
        ["path", { d: "M9 13v7" }, "cut"],
        ["path", { d: "M15 13v7" }, "cut"],
        ["rect", { x: 7.5, y: 4, width: 3, height: 9, rx: 0.8, strokeWidth: 0 }, "inlay"],
        ["rect", { x: 13.5, y: 4, width: 3, height: 9, rx: 0.8, strokeWidth: 0 }, "inlay"],
    ],

    drum: [
        ["path", { d: "M20 10A8 3 0 1 1 4 10A8 3 0 1 1 20 10Z" }, "fill"],
        ["path", { d: "M4 10v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7" }],
        ["path", { d: "M8 14v5.5" }],
        ["path", { d: "M16 14v5.5" }],
        ["path", { d: "M4.5 3l4.5 4.5" }],
        ["path", { d: "M19.5 3 15 7.5" }],
    ],

    trumpet: [
        ["path", { d: "M3 11h11.5" }],
        ["path", { d: "M14.5 9.5 21 5.5v11l-6.5-4z" }, "fill"],
        ["path", { d: "M6.5 7.5V11" }],
        ["path", { d: "M10.5 7.5V11" }],
        ["path", { d: "M5 11v2.5A2.5 2.5 0 0 0 7.5 16H12a2.5 2.5 0 0 0 2.5-2.5" }],
        ["path", { d: "M3 9.5v3" }],
    ],

    metronome: [
        ["path", { d: "M9 3h6l4.5 18h-15z" }, "fill"],
        ["path", { d: "M5.5 16.5h13" }, "cut"],
        ["path", { d: "M12 16.5 16.5 7" }, "cut"],
    ],

    "headphones-off": [
        ["path", { d: "M3 18L3 12C3 10.79 3.244 9.606 3.703 8.512M8.512 3.703C9.606 3.244 10.79 3 12 3C14.387 3 16.676 3.948 18.364 5.636C20.052 7.324 21 9.613 21 12L21 16.192" }],
        ["path", { d: "M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z" }, "area"],
        ["path", { d: "M18.808 14L21 14L21 16.192" }],
        ["path", { d: "M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" }, "fill"],
        ["path", { d: "M3 3l18 18", strokeWidth: 5 }, "gap"],
        ["path", { d: "M3 3l18 18" }],
    ],

    violin: [
        ["path", { d: "M13 8c2 0 3.5 1.5 3.5 3.5 0 1-1 1-1 2s2 2 .5 4.5c-2 3.5-7.5 4.5-10 2s-1.5-8 2-10c2.5-1.5 3 .5 4 .5s1-1 1-2.5z" }, "fill"],
        ["path", { d: "M13.5 10.5 20 4" }],
        ["path", { d: "M18.5 2.5l3 3" }],
        ["path", { d: "M8.5 13l2.5 2.5" }, "cut"],
        ["path", { d: "M7 17l0 0" }, "cut"],
    ],

    harp: [
        ["path", { d: "M6 21.5 5 5c0-3 4-3 5-.5s4 4.5 6.5 3 4 .5 3 2.5L8.5 21.5z" }],
        ["path", { d: "M9 6.5v11" }],
        ["path", { d: "M12.5 9v7" }],
        ["path", { d: "M16 9.5v2.7" }],
    ],

    flute: [
        ["path", { d: "M3 18.5 18.5 3l2.5 2.5L5.5 21z" }, "fill"],
        ["path", { d: "M8.5 15.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M11.5 12.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M14.5 9.5h.01", strokeWidth: 2.4 }, "cut"],
    ],

    "french-horn": [
        ["circle", { cx: 10, cy: 13, r: 6.5 }],
        ["circle", { cx: 10, cy: 13, r: 2.5 }],
        ["path", { d: "M4 10 3 3.5" }],
        ["path", { d: "M1.5 3.5h3" }],
        ["path", { d: "M14.5 17.5 22 15v7z" }, "fill"],
    ],

    accordion: [
        ["path", { d: "M2.5 5h5v14h-5z" }, "fill"],
        ["path", { d: "M16.5 5h5v14h-5z" }, "fill"],
        ["path", { d: "M7.5 6l3 2 3-2 3 2" }],
        ["path", { d: "M7.5 18l3-2 3 2 3-2" }],
        ["path", { d: "M10.5 8v8" }],
        ["path", { d: "M13.5 6v12" }],
        ["path", { d: "M5 9h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M5 12h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M5 15h.01", strokeWidth: 2.4 }, "cut"],
    ],

    banjo: [
        ["circle", { cx: 8.5, cy: 15.5, r: 6 }, "fill"],
        ["path", { d: "M12.8 11.2 19 5" }],
        ["path", { d: "M17.5 3l3.5 3.5" }],
        ["path", { d: "M6 18l5-5" }, "cut"],
    ],

    "electric-guitar": [
        ["path", { d: "M12.5 10c0-2-2.5-2.5-3.5-1s0 3-1.5 4-4.5 1-5 4 2.5 5 5 4.5 2.5-3 4-4 4 0 5-1.5-1-3.5-3-3.5z" }, "fill"],
        ["path", { d: "M12.5 11.5 19 5" }],
        ["path", { d: "M17 3h4.5l-1.5 4" }],
        ["path", { d: "M7 17l2.5-2.5" }, "cut"],
    ],

    maracas: [
        ["path", { d: "M11.5 7A4 4.5 0 1 1 3.5 7A4 4.5 0 1 1 11.5 7Z" }, "fill"],
        ["path", { d: "M20.5 7A4 4.5 0 1 1 12.5 7A4 4.5 0 1 1 20.5 7Z" }, "fill"],
        ["path", { d: "M8 11.5l2.5 10" }],
        ["path", { d: "M16 11.5l-2.5 10" }],
        ["path", { d: "M4 7.5h7" }, "cut"],
        ["path", { d: "M13 7.5h7" }, "cut"],
    ],

    tambourine: [
        ["circle", { cx: 12, cy: 12, r: 9.5 }],
        ["circle", { cx: 12, cy: 12, r: 5.5 }],
        ["path", { d: "M12 4.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M12 19.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M4.5 12h.01", strokeWidth: 2.4 }],
        ["path", { d: "M19.5 12h.01", strokeWidth: 2.4 }],
    ],

    xylophone: [
        ["rect", { x: 2.5, y: 4, width: 3.5, height: 16, rx: 1 }, "fill"],
        ["rect", { x: 7.7, y: 6, width: 3.5, height: 12, rx: 1 }, "fill"],
        ["rect", { x: 12.8, y: 8, width: 3.5, height: 8, rx: 1 }, "fill"],
        ["rect", { x: 18, y: 9.5, width: 3.5, height: 5, rx: 1 }, "fill"],
    ],

    bongos: [
        ["path", { d: "M2.5 7h9L10 19.5H4z" }, "fill"],
        ["path", { d: "M12.5 7h9L20 19.5h-6z" }, "fill"],
        ["path", { d: "M3 11h8" }, "cut"],
        ["path", { d: "M13 11h8" }, "cut"],
        ["path", { d: "M11 13h2" }],
    ],

    harmonica: [
        ["rect", { x: 2.5, y: 8, width: 19, height: 8, rx: 2 }, "fill"],
        ["path", { d: "M6 12h.01" }, "cut"],
        ["path", { d: "M9 12h.01" }, "cut"],
        ["path", { d: "M12 12h.01" }, "cut"],
        ["path", { d: "M15 12h.01" }, "cut"],
        ["path", { d: "M18 12h.01" }, "cut"],
    ],

    gong: [
        ["path", { d: "M3 21.5V4" }],
        ["path", { d: "M21 21.5V4" }],
        ["path", { d: "M2 4.5h20" }],
        ["circle", { cx: 12, cy: 12.5, r: 5.5 }, "fill"],
        ["path", { d: "M12 12.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M9 4.5v3" }],
        ["path", { d: "M15 4.5v3" }],
    ],

    drumsticks: [
        ["path", { d: "M4 20 17.5 6.5" }],
        ["path", { d: "M20 20 6.5 6.5" }],
        ["circle", { cx: 19, cy: 5, r: 2 }, "fill"],
        ["circle", { cx: 5, cy: 5, r: 2 }, "fill"],
    ],

    "grand-piano": [
        ["path", { d: "M3 4h8c4 0 4 4 6 5.5s4 1.5 4 4V15H3z" }, "fill"],
        ["path", { d: "M3 11.5h18" }, "cut"],
        ["path", { d: "M5 15v6.5" }],
        ["path", { d: "M19 15v6.5" }],
        ["path", { d: "M12 15v3" }],
    ],

    "treble-clef": [
        ["path", { d: "M12.5 17a3.5 3.5 0 1 1 3-3.5c0 3-2 5-4.5 5s-5-2-5-5c0-4 7-5.5 7-9.5 0-2-2.5-2-2.5 1l2.5 14c.3 2-3.5 3.5-4 1" }],
    ],

    "bass-clef": [
        ["path", { d: "M6 21c6-2.5 10-6.5 10-12 0-3.5-2-6-5.5-6S5 5 5 8" }],
        ["path", { d: "M6.5 8.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M20 6.5h.01", strokeWidth: 2.4 }],
        ["path", { d: "M20 11.5h.01", strokeWidth: 2.4 }],
    ],

    "note-half": [
        ["circle", { cx: 10, cy: 17.5, r: 3.5 }],
        ["path", { d: "M13.5 17.5V3" }],
    ],

    "note-whole": [
        ["path", { d: "M18 12A6 4 0 1 1 6 12A6 4 0 1 1 18 12Z" }, "fill"],
        ["path", { d: "M14 12A2 2.5 0 1 1 10 12A2 2.5 0 1 1 14 12Z" }, "cut"],
    ],

    "note-eighth": [
        ["circle", { cx: 9, cy: 17.5, r: 3.5 }, "fill"],
        ["path", { d: "M12.5 17.5V3c.5 3.5 5 3.5 5 8" }],
    ],

    "sheet-music": [
        ["rect", { x: 4, y: 2.5, width: 16, height: 19, rx: 2 }, "fill"],
        ["path", { d: "M7.5 7h9" }, "cut"],
        ["path", { d: "M7.5 10h9" }, "cut"],
        ["circle", { cx: 10, cy: 17, r: 1.3 }, "cut"],
        ["path", { d: "M11.3 17v-4l3.5-.7V16" }, "cut"],
        ["circle", { cx: 13.5, cy: 16, r: 1.3 }, "cut"],
    ],

    "hand-bell": [
        ["path", { d: "M12 2.5v5" }],
        ["path", { d: "M8.5 7.5h7l3.5 11H5z" }, "fill"],
        ["path", { d: "M12 21h.01", strokeWidth: 2.4 }],
    ],

    jukebox: [
        ["path", { d: "M4 21.5V10a8 7.5 0 0 1 16 0v11.5z" }, "fill"],
        ["path", { d: "M8 10a4 4 0 0 1 8 0z" }, "cut"],
        ["path", { d: "M8 14h8" }, "cut"],
        ["path", { d: "M8 17.5h8" }, "cut"],
    ],

    "mp3-player": [
        ["rect", { x: 5, y: 2.5, width: 14, height: 19, rx: 2.5 }, "fill"],
        ["rect", { x: 8, y: 5.5, width: 8, height: 5, rx: 0.5 }, "cut"],
        ["circle", { cx: 12, cy: 16, r: 2.8 }, "cut"],
    ],

    cymbals: [
        ["path", { d: "M2.5 8c4-3 15-3 19 0-4 2-15 2-19 0z" }, "fill"],
        ["path", { d: "M12 5.5v-3" }],
        ["path", { d: "M12 9.5V21.5" }],
        ["path", { d: "M8 21.5h8" }],
    ],

    kalimba: [
        ["rect", { x: 4, y: 3, width: 16, height: 18.5, rx: 3 }, "fill"],
        ["circle", { cx: 12, cy: 16.5, r: 2 }, "cut"],
        ["path", { d: "M8 6v5" }, "cut"],
        ["path", { d: "M11 6v7" }, "cut"],
        ["path", { d: "M14 6v6" }, "cut"],
        ["path", { d: "M16.7 6v4" }, "cut"],
    ],
});

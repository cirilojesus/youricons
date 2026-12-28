import { defineIcons } from "./types.ts";

export const science = defineIcons({
    molecule: [
        ["path", { d: "M8.1 8.8L9.6 10.8" }],
        ["path", { d: "M15.726 8.919L14.365 10.774" }],
        ["path", { d: "M8.83 16.439L7.878 17.171" }],
        ["path", { d: "M15.365 16.163L16.476 16.878" }],
        ["circle", { cx: 6, cy: 6, r: 2.5 }, "fill"],
        ["circle", { cx: 17.5, cy: 6.5, r: 2 }, "fill"],
        ["circle", { cx: 12, cy: 14, r: 3 }, "fill"],
        ["circle", { cx: 5.5, cy: 19, r: 2 }, "fill"],
        ["circle", { cx: 19, cy: 18.5, r: 2 }, "fill"],
    ],

    "test-tube": [
        ["path", { d: "M14.085 3.389l-7 12.124c-0.69 1.196-0.281 2.725 0.915 3.415c1.196 0.69 2.725 0.281 3.415-0.915l7-12.124z" }, "fill"],
        ["path", { d: "M12.786 2.639l6.928 4" }, "cut"],
        ["path", { d: "M9.768 11.866l3.464 2l-2.25 3.897c-0.552 0.957-1.775 1.284-2.732 0.732c-0.957-0.552-1.284-1.775-0.732-2.732z", strokeWidth: 0 }, "inlay"],
    ],

    "test-tubes": [
        ["path", { d: "M5 3v14.5a2.5 2.5 0 0 0 5 0V3" }],
        ["path", { d: "M14 3v14.5a2.5 2.5 0 0 0 5 0V3" }],
        ["path", { d: "M3.5 3h8" }],
        ["path", { d: "M12.5 3h8" }],
        ["path", { d: "M2.5 8.5h19" }],
        ["path", { d: "M5.5 13h4v4.5a2 2 0 0 1-4 0z", strokeWidth: 0 }, "solid"],
        ["path", { d: "M14.5 16h4v1.5a2 2 0 0 1-4 0z", strokeWidth: 0 }, "solid"],
    ],

    beaker: [
        ["path", { d: "M6 3h12v15.5a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 6 18.5z" }, "fill"],
        ["path", { d: "M6 3H4" }],
        ["path", { d: "M18 8h-3" }, "cut"],
        ["path", { d: "M18 12h-2" }, "cut"],
        ["path", { d: "M18 16h-3" }, "cut"],
    ],

    "flask-round": [
        ["path", { d: "M10 3v5.8a6.5 6.5 0 1 0 4 0V3z" }, "fill"],
        ["path", { d: "M8.5 3h7" }, "cut"],
        ["path", { d: "M6.3 15.5h11.4" }, "cut"],
    ],

    "petri-dish": [
        ["path", { d: "M21.5 10.5A9.5 4.5 0 1 1 2.5 10.5A9.5 4.5 0 1 1 21.5 10.5Z" }, "fill"],
        ["path", { d: "M2.5 10.5v3c0 2.5 4.3 4.5 9.5 4.5s9.5-2 9.5-4.5v-3" }],
        ["path", { d: "M8.5 10h.01", strokeWidth: 2.2 }, "cut"],
        ["path", { d: "M13 11.5h.01", strokeWidth: 2.2 }, "cut"],
        ["path", { d: "M15 9h.01", strokeWidth: 1.8 }, "cut"],
    ],

    pipette: [
        ["path", { d: "M13.414 7.757l2.475-2.475c0.781-0.781 2.047-0.781 2.828 0c0.781 0.781 0.781 2.047 0 2.828l-2.475 2.475" }],
        ["path", { d: "M12 6.343l5.657 5.657" }],
        ["path", { d: "M13.768 8.111l-6.364 6.364l-2.121 4.243l4.243-2.121l6.364-6.364" }],
    ],

    magnet: [
        ["path", { d: "M12.354 0.247l3.182 3.182l-5.657 5.657c-0.976 0.976-0.976 2.559 0 3.536c0.976 0.976 2.559 0.976 3.536 0l5.657-5.657l3.182 3.182l-5.657 5.657c-2.734 2.734-7.166 2.734-9.899 0c-2.734-2.734-2.734-7.166 0-9.899z" }, "fill"],
        ["path", { d: "M9.525 3.075l3.182 3.182" }, "cut"],
        ["path", { d: "M16.243 9.793l3.182 3.182" }, "cut"],
    ],

    telescope: [
        ["path", { d: "M5.928 12.176l9.063-4.226l2.113 4.532l-9.063 4.226z" }, "fill"],
        ["path", { d: "M14.569 7.044l3.172-1.479l2.958 6.344l-3.172 1.479z" }, "fill"],
        ["path", { d: "M3.632 14.35l2.719-1.268l1.268 2.719l-2.719 1.268z" }, "fill"],
        ["path", { d: "M11.5 14.5 8 21.5" }],
        ["path", { d: "M12.5 14.5l3.5 7" }],
    ],

    radioactive: [
        ["path", { d: "M12 12h.01", strokeWidth: 3.2 }],
        ["path", { d: "M14 15.464L16.75 20.227A9.5 9.5 0 0 1 7.25 20.227L10 15.464A4 4 0 0 0 14 15.464z" }, "fill"],
        ["path", { d: "M8 12L2.5 12A9.5 9.5 0 0 1 7.25 3.773L10 8.536A4 4 0 0 0 8 12z" }, "fill"],
        ["path", { d: "M14 8.536L16.75 3.773A9.5 9.5 0 0 1 21.5 12L16 12A4 4 0 0 0 14 8.536z" }, "fill"],
    ],

    biohazard: [
        ["circle", { cx: 12, cy: 8, r: 4.5 }, "area"],
        ["path", { d: "M14.86 4.526C14.972 4.618 15.079 4.715 15.182 4.818C16.026 5.662 16.5 6.807 16.5 8C16.5 9.193 16.026 10.338 15.182 11.182C14.338 12.026 13.193 12.5 12 12.5C10.807 12.5 9.662 12.026 8.818 11.182C7.974 10.338 7.5 9.193 7.5 8C7.5 6.807 7.974 5.662 8.818 4.818C8.921 4.715 9.028 4.618 9.14 4.526" }],
        ["circle", { cx: 15.897, cy: 14.75, r: 4.5 }, "area"],
        ["path", { d: "M17.474 18.964C16.975 19.152 16.441 19.25 15.897 19.25C14.704 19.25 13.559 18.776 12.715 17.932C11.871 17.088 11.397 15.943 11.397 14.75C11.397 13.557 11.871 12.412 12.715 11.568C13.559 10.724 14.704 10.25 15.897 10.25C17.09 10.25 18.235 10.724 19.079 11.568C19.747 12.236 20.183 13.091 20.336 14.011" }],
        ["circle", { cx: 8.103, cy: 14.75, r: 4.5 }, "area"],
        ["path", { d: "M3.664 14.011C3.817 13.091 4.253 12.236 4.921 11.568C5.765 10.724 6.91 10.25 8.103 10.25C9.296 10.25 10.441 10.724 11.285 11.568C12.129 12.412 12.603 13.557 12.603 14.75C12.603 15.943 12.129 17.088 11.285 17.932C10.441 18.776 9.296 19.25 8.103 19.25C7.559 19.25 7.025 19.152 6.526 18.964" }],
        ["circle", { cx: 12, cy: 5, r: 2, strokeWidth: 0 }, "gap"],
        ["circle", { cx: 18.495, cy: 16.25, r: 2, strokeWidth: 0 }, "gap"],
        ["circle", { cx: 5.505, cy: 16.25, r: 2, strokeWidth: 0 }, "gap"],
        ["circle", { cx: 12, cy: 12.5, r: 2.5 }, "cut"],
    ],

    bacteria: [
        ["path", { d: "M7.007 12.273l6.128-5.142c1.269-1.065 3.161-0.899 4.226 0.37c1.065 1.269 0.899 3.161-0.37 4.226l-6.128 5.142c-1.269 1.065-3.161 0.899-4.226-0.37c-1.065-1.269-0.899-3.161 0.37-4.226z" }, "fill"],
        ["path", { d: "M10.468 13.286h.01" }, "cut"],
        ["path", { d: "M13.532 10.714h.01" }, "cut"],
        ["path", { d: "M17.362 7.5c0.766-0.643 0.506-1.73 1.272-2.373" }],
        ["path", { d: "M6.638 16.5c-0.766 0.643-0.506 1.73-1.272 2.373" }],
    ],

    "funnel-lab": [
        ["path", { d: "M3 3.5h18l-6.5 8.5v5l-5 4.5v-9.5z" }, "fill"],
        ["path", { d: "M5.5 7h13" }, "cut"],
    ],

    "bunsen-burner": [
        ["path", { d: "M12 2.5c2.5 2.5 3 4 3 5.3a3 3 0 0 1-6 0c0-1.3.5-2.8 3-5.3z" }, "fill"],
        ["path", { d: "M12 13.5v5" }],
        ["rect", { x: 10, y: 13, width: 4, height: 5.5, rx: 0.5 }, "fill"],
        ["rect", { x: 5.5, y: 18.5, width: 13, height: 3, rx: 1 }, "fill"],
        ["path", { d: "M14 16h5.5" }],
    ],

    "prism-light": [
        ["path", { d: "M12 4.5 20 18.5H4z" }, "fill"],
        ["path", { d: "M1.5 13l5 .5" }],
        ["path", { d: "M17 12l5-2" }],
        ["path", { d: "M18 14.5l4.5 0" }],
        ["path", { d: "M19 17l3.5 1.5" }],
    ],

    pendulum: [
        ["path", { d: "M4 3h16" }],
        ["path", { d: "M12 3l6 11" }],
        ["circle", { cx: 19, cy: 16.5, r: 3 }, "fill"],
        ["path", { d: "M4 17c2 3 6 4.5 10 3.5" }],
    ],

    "newtons-cradle": [
        ["path", { d: "M2.5 3.5h19" }],
        ["path", { d: "M9 3.5V14" }],
        ["path", { d: "M13 3.5V14" }],
        ["path", { d: "M17 3.5V14" }],
        ["path", { d: "M5.5 3.5 3 12.5" }],
        ["circle", { cx: 9, cy: 16, r: 2 }, "fill"],
        ["circle", { cx: 13, cy: 16, r: 2 }, "fill"],
        ["circle", { cx: 17, cy: 16, r: 2 }, "fill"],
        ["circle", { cx: 3.2, cy: 14.5, r: 2 }, "fill"],
    ],

    resistor: [
        ["path", { d: "M1.5 12H5l1.5-4 3 8 3-8 3 8 2-4h5" }],
    ],

    capacitor: [
        ["path", { d: "M2 12h7.5" }],
        ["path", { d: "M14.5 12H22" }],
        ["path", { d: "M9.5 5.5v13" }],
        ["path", { d: "M14.5 5.5v13" }],
    ],

    diode: [
        ["path", { d: "M2 12h5" }],
        ["path", { d: "M17 12h5" }],
        ["path", { d: "M7 6v12l10-6z" }, "fill"],
        ["path", { d: "M17 6v12" }],
    ],

    led: [
        ["path", { d: "M7 14V9a5 5 0 0 1 10 0v5z" }, "fill"],
        ["rect", { x: 5.5, y: 14, width: 13, height: 3, rx: 0.8 }, "fill"],
        ["path", { d: "M9.5 17v4.5" }],
        ["path", { d: "M14.5 17v4.5" }],
        ["path", { d: "M19.5 4l1.5-1.5" }],
        ["path", { d: "M21 8h1.5" }],
    ],

    circuit: [
        ["circle", { cx: 5, cy: 5, r: 2 }, "fill"],
        ["circle", { cx: 19, cy: 19, r: 2 }, "fill"],
        ["circle", { cx: 19, cy: 5, r: 2 }, "fill"],
        ["circle", { cx: 5, cy: 19, r: 2 }, "fill"],
        ["path", { d: "M7 5h6v5h6V7" }],
        ["path", { d: "M17 19h-6v-5H5v3" }],
    ],

    oscilloscope: [
        ["rect", { x: 2.5, y: 4, width: 19, height: 16, rx: 2 }, "fill"],
        ["rect", { x: 5.5, y: 7, width: 9.5, height: 10, rx: 0.5 }, "cut"],
        ["path", { d: "M7 12c1-4 2-4 3.3 0s2.3 4 3.3 0" }, "cut"],
        ["path", { d: "M18.3 8.5h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M18.3 12h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M18.3 15.5h.01", strokeWidth: 2.4 }, "cut"],
    ],

    "sine-wave": [
        ["path", { d: "M2 12c3-10.5 6.5-10.5 10 0s7 10.5 10 0" }],
    ],

    "square-wave": [
        ["path", { d: "M2 17V7h6.5v10H15V7h6.5v10" }],
    ],

    "triangle-wave": [
        ["path", { d: "M2 12l3.5-6 6.5 12 6.5-12L22 12" }],
    ],

    "sawtooth-wave": [
        ["path", { d: "M2 17 9 7v10l7-10v10l6-8.5" }],
    ],

    laser: [
        ["rect", { x: 2, y: 9, width: 8, height: 6, rx: 1.5 }, "fill"],
        ["path", { d: "M10 12h6" }],
        ["path", { d: "M19 12h.01", strokeWidth: 2.4 }],
        ["path", { d: "M19 5.5V8" }],
        ["path", { d: "M19 16v2.5" }],
        ["path", { d: "M22 8.5l-1 1" }],
        ["path", { d: "M22 15.5l-1-1" }],
    ],

    "oil-rig": [
        ["path", { d: "M12 3 6.5 16" }],
        ["path", { d: "M12 3l5.5 13" }],
        ["path", { d: "M8.7 11h6.6" }],
        ["path", { d: "M12 3v2" }],
        ["rect", { x: 3, y: 16, width: 18, height: 3, rx: 0.8 }, "fill"],
        ["path", { d: "M6 19v2.5" }],
        ["path", { d: "M18 19v2.5" }],
        ["path", { d: "M7.5 14.5l7.7-3.5" }],
        ["path", { d: "M10 7.5h4" }],
    ],

    "oil-barrel": [
        ["path", { d: "M5.5 3h13c-1 3 -1 15 0 18h-13c1-3 1-15 0-18z" }, "fill"],
        ["path", { d: "M5.8 8.5h12.4" }, "cut"],
        ["path", { d: "M5.8 15.5h12.4" }, "cut"],
        ["path", { d: "M12 12h.01", strokeWidth: 2.4 }, "cut"],
    ],

    "gas-cylinder": [
        ["path", { d: "M6 11a5 5 0 0 1 12 0v8.5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z" }, "fill"],
        ["path", { d: "M9 6.5V3.5h6v3" }],
        ["path", { d: "M6 14.5h12" }, "cut"],
    ],

    "electric-tower": [
        ["path", { d: "M12 2.5 7.5 21.5" }],
        ["path", { d: "M12 2.5l4.5 19" }],
        ["path", { d: "M4 7.5h16" }],
        ["path", { d: "M5 12.5h14" }],
        ["path", { d: "M4 7.5V9" }],
        ["path", { d: "M20 7.5V9" }],
        ["path", { d: "M9.5 13l6 8" }],
        ["path", { d: "M14.5 13l-6 8" }],
    ],

    valve: [
        ["rect", { x: 2.5, y: 11.5, width: 5, height: 8, rx: 1 }, "fill"],
        ["rect", { x: 16.5, y: 11.5, width: 5, height: 8, rx: 1 }, "fill"],
        ["path", { d: "M7.5 13h9" }],
        ["path", { d: "M7.5 18h9" }],
        ["path", { d: "M12 13V7" }],
        ["path", { d: "M7.5 5h9" }],
        ["path", { d: "M12 5v2" }],
    ],

    "pressure-gauge": [
        ["circle", { cx: 12, cy: 10.5, r: 8 }, "fill"],
        ["path", { d: "M12 10.5 15 7.5" }, "cut"],
        ["path", { d: "M7.5 12.5h.01" }, "cut"],
        ["path", { d: "M12 5.5v.01" }, "cut"],
        ["path", { d: "M16.5 12.5h.01" }, "cut"],
        ["path", { d: "M10 18.5v3h4v-3" }],
    ],

    "moon-rover": [
        ["rect", { x: 5, y: 10.5, width: 13, height: 4.5, rx: 1 }, "fill"],
        ["circle", { cx: 5.5, cy: 18, r: 2.5 }],
        ["circle", { cx: 12, cy: 18, r: 2.5 }],
        ["circle", { cx: 18.5, cy: 18, r: 2.5 }],
        ["path", { d: "M14 10.5V6" }],
        ["rect", { x: 11, y: 3, width: 7, height: 3, rx: 0.8 }, "fill"],
        ["path", { d: "M6.5 10.5 4.5 6" }],
    ],

    "space-capsule": [
        ["path", { d: "M9 4h6l4.5 13h-15z" }, "fill"],
        ["path", { d: "M4.5 17h15v1.5a2.5 2.5 0 0 1-2.5 2.5H7a2.5 2.5 0 0 1-2.5-2.5z" }, "fill"],
        ["circle", { cx: 12, cy: 11.5, r: 2 }, "cut"],
        ["path", { d: "M10.5 4V2.5h3V4" }],
    ],

    "space-station": [
        ["rect", { x: 9, y: 8, width: 6, height: 8, rx: 1.5 }, "fill"],
        ["rect", { x: 1.5, y: 6, width: 4.5, height: 12, rx: 0.5 }, "fill"],
        ["rect", { x: 18, y: 6, width: 4.5, height: 12, rx: 0.5 }, "fill"],
        ["path", { d: "M6 12h3" }],
        ["path", { d: "M15 12h3" }],
        ["path", { d: "M12 8V3" }],
        ["path", { d: "M12 16v5" }],
        ["path", { d: "M12 11v2" }, "cut"],
    ],

    "space-shuttle": [
        ["path", { d: "M12 2c2 2 3 4.5 3 7.5V13l5 5v2.5h-5.5V19h-5v1.5H4V18l5-5V9.5C9 6.5 10 4 12 2z" }, "fill"],
        ["path", { d: "M12 8h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M12 12v3.5" }, "cut"],
    ],

    "solar-system": [
        ["path", { d: "M12 12h.01", strokeWidth: 2.4 }],
        ["circle", { cx: 12, cy: 12, r: 5.5 }],
        ["circle", { cx: 12, cy: 12, r: 9.5 }],
        ["path", { d: "M17 9.8h.01", strokeWidth: 2.4 }],
        ["path", { d: "M5 18.5h.01", strokeWidth: 2.4 }],
    ],

    asteroid: [
        ["path", { d: "M9 3 16 2.5l5 5 .5 6.5-4 6-7 1.5L4 18.5 2.5 12 4.5 6z" }, "fill"],
        ["circle", { cx: 9.5, cy: 9, r: 1.7 }, "cut"],
        ["circle", { cx: 15, cy: 14.5, r: 2 }, "cut"],
        ["path", { d: "M8.5 15h.01", strokeWidth: 2.4 }, "cut"],
    ],

    meteor: [
        ["circle", { cx: 8, cy: 16, r: 5.5 }, "fill"],
        ["path", { d: "M12.5 9 20 2.5" }],
        ["path", { d: "M16.5 12.5 21.5 8" }],
        ["path", { d: "M7 7.5 13 2.5" }],
        ["path", { d: "M6.7 15h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M9.7 17.5h.01", strokeWidth: 2.4 }, "cut"],
    ],

    centrifuge: [
        ["path", { d: "M4 10h16l1.5 11.5h-19z" }, "fill"],
        ["path", { d: "M4 10a8 6.5 0 0 1 16 0z" }, "fill"],
        ["path", { d: "M12 16h.01", strokeWidth: 2.4 }, "cut"],
        ["path", { d: "M7.5 16h1" }, "cut"],
        ["path", { d: "M15.5 16h1" }, "cut"],
    ],
});

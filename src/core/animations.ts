import type { Animation } from "./options.ts";

/** Cada momento de la animación, de 0 a 1, y su valor. */
export type Track = [offset: number, value: number][];
export type Motion = {
    /** En milisegundos. */
    duration: number;
    /** Si acelera y frena en cada tramo. */
    isSmooth?: boolean;
    /** En grados. */
    rotate?: Track;
    scale?: Track;
    /** Hacia abajo, en partes del tamaño del icono. */
    shift?: Track;
    opacity?: Track;
};

/** Las animaciones que se repiten. Las usan la web y React Native. */
export const MOTIONS: Record<"spin" | "pulse" | "bounce" | "shake", Motion> = {
    spin: { duration: 1000, rotate: [[0, 0], [1, 360]] },
    pulse: { duration: 1600, isSmooth: true, scale: [[0, 1], [0.5, 0.88], [1, 1]], opacity: [[0, 1], [0.5, 0.55], [1, 1]] },
    bounce: { duration: 1000, isSmooth: true, shift: [[0, 0], [0.4, -0.22], [0.75, 0], [0.87, -0.06], [1, 0]] },
    // Una sacudida y un descanso, como una campana que avisa
    shake: { duration: 2000, isSmooth: true, rotate: [[0, 0], [0.06, 14], [0.14, -12], [0.22, 9], [0.3, -6], [0.38, 0], [1, 0]] },
};
/** "draw" se dibuja una sola vez. */
export const DRAW_DURATION = 1200;

/** Más largo que cualquier línea de un icono. */
const DASH = 90;

const toKeyframes = ({ rotate = [], scale = [], shift = [], opacity = [] }: Motion) => {
    const steps: Record<number, string> = {};
    const add = (track: Track, write: (value: number) => string) => {
        for (const [offset, value] of track) steps[offset] = (steps[offset] ?? "") + write(value);
    };
    // Con estas propiedades se respeta el `transform` que tenga el icono
    add(rotate, (value) => `rotate:${value}deg;`);
    add(scale, (value) => `scale:${value};`);
    add(shift, (value) => `translate:0 ${value * 100}%;`);
    add(opacity, (value) => `opacity:${value};`);
    return Object.entries(steps).map(([offset, css]) => `${Math.round(Number(offset) * 100)}%{${css}}`).join("");
};

const CSS: Record<Animation, string> = {
    ...(Object.fromEntries(Object.entries(MOTIONS).map(([name, motion]) => [name,
        `@keyframes yi-${name}{${toKeyframes(motion)}}\n` +
        `[data-yi-animate=${name}],.yi-${name}{animation:yi-${name} ${motion.duration}ms ${motion.isSmooth ? "ease-in-out" : "linear"} infinite}`,
    ])) as Record<keyof typeof MOTIONS, string>),
    draw: `@keyframes yi-draw{from{stroke-dashoffset:${DASH + 1}}}
[data-yi-animate=draw] path{stroke-dasharray:${DASH};animation:yi-draw ${DRAW_DURATION}ms ease-in-out}
@keyframes yi-reveal{from{clip-path:inset(-20% 120% -20% -20%)}to{clip-path:inset(-20%)}}
[data-yi-animate=reveal],.yi-draw{animation:yi-reveal ${DRAW_DURATION}ms ease-in-out}`,
};

/** El CSS de las animaciones, para los SVG (con un atributo) y para la fuente (con una clase). */
export const createAnimationCss = (asked = Object.keys(CSS) as Animation[]) => {
    const names = asked.filter((name) => Object.hasOwn(CSS, name));
    const still = ["[data-yi-animate]", "[data-yi-animate] path", ...names.map((name) => `.yi-${name}`)];
    return [
        ...names.map((name) => CSS[name]),
        `@media (prefers-reduced-motion:reduce){${still.join()}{animation:none}}`,
    ].join("\n");
};

let isAdded = false;
/** Añade el CSS a la página. Como hoja construida, funciona aunque la página prohíba los <style>. */
export const addAnimations = () => {
    if (isAdded || typeof document === "undefined") return;
    isAdded = true;
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(createAnimationCss());
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
};

import { escape } from "./escape.ts";

/** El <svg> como texto. */
export const toSvg = ([frame, html]: readonly [frame: object, html: string, ...unknown[]]) =>
    `<svg${Object.entries(frame).map(([name, value]) => ` ${name}="${escape(value)}"`).join("")}>${html}</svg>`;

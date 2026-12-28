import type { Component } from "svelte";
import type { SVGAttributes } from "svelte/elements";
import type { DrawOptions } from "../../core/options.js";

export type IconProps = DrawOptions & Omit<SVGAttributes<SVGSVGElement>, keyof DrawOptions | "children">;
export declare const createIconComponent: (icon: string) => Component<IconProps>;

import { h, type FunctionalComponent, type SVGAttributes } from "vue";
import type { DrawOptions } from "../../core/options.ts";
import { Icon } from "./Icon.ts";

export type IconProps = DrawOptions & Omit<SVGAttributes, keyof DrawOptions>;

/** Un componente con un solo icono: <YiHome :size="24" variant="duotone" weight="thin" corners="rounder" /> */
export const createIconComponent = (icon: string): FunctionalComponent<IconProps> => {
    const component: FunctionalComponent<IconProps> = (props) => h(Icon, { ...props, icon });
    // Ya le pasa todos los atributos a Icon
    component.inheritAttrs = false;
    return component;
};

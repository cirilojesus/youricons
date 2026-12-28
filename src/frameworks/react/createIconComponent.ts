import { createElement, type FunctionComponent } from "react";
import { Icon, type IconProps } from "./Icon.tsx";

/** Un componente con un solo icono: <YiHome size={24} variant="duotone" weight="thin" corners="rounder" /> */
export const createIconComponent = (icon: string): FunctionComponent<IconProps> =>
    (props) => createElement(Icon, { ...props, icon });

import Icon from "./Icon.svelte";

/**
 * Un componente con un solo icono: <YiHome size={24} variant="duotone" weight="thin" corners="rounder" />
 * Es Icon con la opción `icon` ya puesta; las demás siguen siendo reactivas.
 */
export const createIconComponent = (icon) => (target, props) =>
    Icon(target, new Proxy(props, {
        get: (options, key) => (key === "icon" ? icon : options[key]),
        has: (options, key) => key === "icon" || key in options,
    }));

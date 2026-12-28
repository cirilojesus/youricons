import { defineComponent, h, shallowRef, type PropType } from "vue";
import { findIcon } from "../../core/findIcon.ts";
import { fontProps, getLabel, usesFont } from "../../core/font.ts";
import type { IconOptions, Mode } from "../../core/options.ts";
import type { IconName } from "../../icons/names.js";
import { Icon, optionProps } from "./Icon.ts";

/**
 * <YIcon name="home" :size="24" variant="duotone" weight="thin" corners="rounder" />
 * <YIcon name="home" :size="24" variant="solid" mode="font" />
 * <YIcon icon="fM3 10l9-7 9 7" /> con el dibujo de un icono que no está en la librería
 */
export const YIcon = defineComponent({
    name: "YIcon",
    props: {
        ...optionProps,
        name: String as PropType<IconName>,
        icon: String,
        mode: String as PropType<Mode>,
    },
    setup(props, { attrs }) {
        const loaded = shallowRef(0);
        return () => {
            const { name, icon: drawing, mode, ...options } = props;
            if (name && usesFont(props as IconOptions)) {
                const { className, style } = fontProps(name, props as IconOptions);
                return h("i", { class: className, style, ...getLabel(props.title, attrs["aria-label"]) });
            }
            loaded.value; // al cambiar, vuelve a buscar el icono
            const icon = drawing ?? (name && findIcon(name));
            if (icon instanceof Promise) icon.then(() => { loaded.value++; });
            return h(Icon, { ...options, icon });
        };
    },
});

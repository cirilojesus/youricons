import { defineComponent, h, shallowRef, useId, type PropType } from "vue";
import { draw } from "../../core/draw.ts";
import type { Animation, Corners, DrawOptions, Flip, Variant, Weight } from "../../core/options.ts";

export const optionProps = {
    size: [Number, String],
    color: String,
    variant: String as PropType<Variant>,
    secondaryColor: String,
    weight: [String, Number] as PropType<Weight | number>,
    corners: String as PropType<Corners>,
    rotate: [Number, String],
    flip: String as PropType<Flip>,
    animate: String as PropType<Animation>,
    title: String,
};

export const Icon = defineComponent({
    props: { ...optionProps, icon: null as unknown as PropType<string | Promise<void>> },
    setup(props, { attrs }) {
        const id = useId()!;
        const loaded = shallowRef(0);
        return () => {
            loaded.value; // al cambiar, vuelve a dibujar
            const [frame, html, waiting] = draw(props.icon, props as DrawOptions, id);
            waiting?.then(() => { loaded.value++; });
            return h("svg", { ...frame, ...(props.title || attrs["aria-label"] ? { role: "img" } : { "aria-hidden": "true" }), innerHTML: html });
        };
    },
});

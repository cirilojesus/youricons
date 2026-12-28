<script lang="ts">
    import type { SVGAttributes } from "svelte/elements";
    import { draw } from "../../core/draw.js";
    import type { DrawOptions } from "../../core/options.js";

    type Props = DrawOptions &
        Omit<SVGAttributes<SVGSVGElement>, keyof DrawOptions | "children"> & {
            icon: string | Promise<void> | undefined;
        };

    let { icon, size, color, variant, secondaryColor, weight, corners, rotate, flip, animate, title, ...rest }: Props = $props();

    const id = $props.id();
    let loaded = $state(0);
    const drawn = $derived.by(() => {
        loaded; // al cambiar, vuelve a dibujar
        return draw(icon, { size, color, variant, secondaryColor, weight, corners, rotate, flip, animate, title }, id);
    });
    $effect(() => {
        drawn[2]?.then(() => loaded++);
    });
</script>

<svg {...drawn[0]} {...title || rest["aria-label"] ? { role: "img" } : { "aria-hidden": true }} {...rest}>
    <!-- Mientras falta algo por cargar se queda el dibujo que mandó el servidor. Con un texto vacío, Svelte lo borraría -->
    <!-- svelte-ignore hydration_html_changed -->
    {@html drawn[1] || " "}
</svg>

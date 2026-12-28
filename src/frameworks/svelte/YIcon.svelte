<!--
  <YIcon name="home" size={24} variant="duotone" weight="thin" corners="rounder" />
  <YIcon name="home" size={24} variant="solid" mode="font" />
  <YIcon icon="fM3 10l9-7 9 7" /> con el dibujo de un icono que no está en la librería
-->
<script lang="ts">
    import type { SVGAttributes } from "svelte/elements";
    import { findIcon } from "../../core/findIcon.js";
    import { fontProps, getLabel, toCss, usesFont } from "../../core/font.js";
    import type { DrawOptions, IconSource } from "../../core/options.js";
    import Icon from "./Icon.svelte";

    type Props = DrawOptions & IconSource &
        Omit<SVGAttributes<SVGSVGElement>, keyof DrawOptions | "name" | "mode" | "children">;

    let { name, icon: drawing, mode, ...props }: Props = $props();

    let loaded = $state(0);
    const isFont = $derived(name !== undefined && usesFont({ ...props, mode }));
    const icon = $derived.by(() => {
        loaded; // al cambiar, vuelve a buscar el icono
        return drawing ?? (isFont || !name ? undefined : findIcon(name));
    });
    $effect(() => {
        if (icon instanceof Promise) icon.then(() => loaded++);
    });
    const font = $derived(fontProps(name ?? "", props));
    const rest = $derived.by(() => {
        const { size, color, variant, secondaryColor, weight, corners, rotate, flip, animate, title, ...others } = props;
        return others;
    });
</script>

{#if isFont}
    <i
        {...getLabel(props.title, props["aria-label"]) as object}
        {...rest as object}
        class={[font.className, props.class]}
        style="{toCss(font.style)}; {props.style ?? ''}"
    ></i>
{:else}
    <Icon {...props} {icon} />
{/if}

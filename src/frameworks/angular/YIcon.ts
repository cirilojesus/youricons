import { Component, computed, inject, input, signal } from "@angular/core";
import { DomSanitizer } from "@angular/platform-browser";
import { draw } from "../../core/draw.ts";
import { findIcon } from "../../core/findIcon.ts";
import { toFontTag, usesFont } from "../../core/font.ts";
import type { Animation, Corners, Flip, Mode, Variant, Weight } from "../../core/options.ts";
import { toSvg } from "../../core/toSvg.ts";
import type { IconName } from "../../icons/names.js";

let count = 0;

/**
 * <YIcon name="home" [size]="24" variant="duotone" weight="thin" corners="rounder" />
 * <YIcon name="home" [size]="24" variant="solid" mode="font" />
 *
 * Con un icono importado suelto no hace falta descargar nada más:
 * <YIcon [icon]="YiHome" [size]="24" />
 * También admite el dibujo de un icono que no está en la librería: icon="fM3 10l9-7 9 7"
 */
@Component({
    selector: "YIcon",
    template: "",
    host: {
        style: "display: inline-flex",
        "[innerHTML]": "html()",
        "[attr.aria-label]": "label()",
        "[attr.role]": "label() ? 'img' : null",
        "[attr.aria-hidden]": "label() ? null : true",
    },
})
export class YIcon {
    readonly name = input<IconName>();
    readonly icon = input<string>();
    readonly size = input<number | string>();
    readonly color = input<string>();
    readonly variant = input<Variant>();
    readonly secondaryColor = input<string>();
    readonly weight = input<Weight | number>();
    readonly corners = input<Corners>();
    readonly rotate = input<number | string>();
    readonly flip = input<Flip>();
    readonly animate = input<Animation>();
    readonly title = input<string>();
    readonly mode = input<Mode>();
    readonly ariaLabel = input<string | undefined>(undefined, { alias: "aria-label" });

    protected readonly label = computed(() => this.ariaLabel() ?? this.title());

    private readonly iconId = `yi-ng${count++}`;
    private readonly sanitizer = inject(DomSanitizer);
    private readonly loaded = signal(0);

    // Seguro: se escapan todos los valores
    protected readonly html = computed(() => this.sanitizer.bypassSecurityTrustHtml(this.render()));

    private render() {
        this.loaded(); // al cambiar, vuelve a dibujar
        const name = this.name() ?? "";
        const options = {
            size: this.size(),
            color: this.color(),
            variant: this.variant(),
            secondaryColor: this.secondaryColor(),
            weight: this.weight(),
            corners: this.corners(),
            rotate: this.rotate(),
            flip: this.flip(),
            animate: this.animate(),
            title: this.title(),
            mode: this.mode(),
        };
        if (name && usesFont(options)) return toFontTag(name, options);

        const drawn = draw(this.icon() ?? findIcon(name), options, this.iconId);
        drawn[2]?.then(() => this.loaded.update((times) => times + 1));
        return toSvg(drawn);
    }
}

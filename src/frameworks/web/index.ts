import { draw } from "../../core/draw.ts";
import { findIcon } from "../../core/findIcon.ts";
import { toFontTag, usesFont } from "../../core/font.ts";
import type { IconOptions } from "../../core/options.ts";
import { toSvg } from "../../core/toSvg.ts";

const OPTIONS = ["size", "color", "variant", "secondary-color", "weight", "corners", "rotate", "flip", "animate", "title", "mode"];

let count = 0;

/**
 * <your-icon name="home" size="24" color="red" variant="duotone" weight="thin"></your-icon>
 * <your-icon icon="fM3 10l9-7 9 7"></your-icon> con el dibujo de un icono que no está en la librería
 */
export class YourIcon extends HTMLElement {
    static observedAttributes = ["name", "icon", ...OPTIONS];

    private readonly iconId = `yi-web${count++}`;

    connectedCallback() {
        this.style.display ||= "inline-flex";
        this.render();
    }

    attributeChangedCallback() {
        this.render();
    }

    private render() {
        if (!this.isConnected) return;
        const name = this.getAttribute("name") ?? "";
        const icon = this.getAttribute("icon");
        const options = Object.fromEntries(OPTIONS.map((option) => [
            option === "secondary-color" ? "secondaryColor" : option,
            this.getAttribute(option) ?? undefined,
        ])) as IconOptions;

        if (!icon && usesFont(options)) {
            this.innerHTML = toFontTag(name, options);
            return;
        }
        const drawn = draw(icon || findIcon(name), options, this.iconId);
        drawn[2]?.then(() => this.render());
        this.innerHTML = toSvg(drawn);
    }
}

if (!customElements.get("your-icon")) customElements.define("your-icon", YourIcon);

/** El nombre y las opciones de la primera versión: <yi-icon name="home" label="Inicio"></yi-icon>. Mide lo mismo que el texto. */
export class YiIconElement extends YourIcon {
    static override observedAttributes = [...YourIcon.observedAttributes, "label"];

    override connectedCallback() {
        this.style.verticalAlign ||= "-0.125em";
        super.connectedCallback();
    }

    override getAttribute(name: string) {
        const value = super.getAttribute(name);
        if (name === "size") return value || "1em";
        return name === "title" ? value ?? super.getAttribute("label") : value;
    }
}

if (!customElements.get("yi-icon")) customElements.define("yi-icon", YiIconElement);

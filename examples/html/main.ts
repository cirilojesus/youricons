import {
    CORNERS,
    createIcon,
    iconNames,
    VARIANTS,
    WEIGHTS,
    type Corners,
    type Variant,
    type Weight,
} from "youricons";
import "youricons/web";
import "./youricons/font.css"; // lo genera "npm run fonts"
import "./style.css";

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

const mode = $<HTMLSelectElement>("mode");
const filter = $<HTMLInputElement>("filter");
const size = $<HTMLInputElement>("size");
const variant = $<HTMLSelectElement>("variant");
const weight = $<HTMLSelectElement>("weight");
const corners = $<HTMLSelectElement>("corners");
const color = $<HTMLInputElement>("color");
const secondary = $<HTMLInputElement>("secondary");
const useSecondary = $<HTMLInputElement>("use-secondary");
const grid = $("grid");
const status = $("status");

variant.append(...VARIANTS.map((name) => new Option(name)));
weight.append(...Object.keys(WEIGHTS).map((name) => new Option(name)));
weight.value = "regular";
corners.append(...Object.keys(CORNERS).map((name) => new Option(name)));
corners.value = "round";

const getCode = (name: string) => {
    const secondaryColor = useSecondary.checked ? secondary.value : undefined;
    if (mode.value === "component") {
        const extra = secondaryColor ? ` secondary-color="${secondaryColor}"` : "";
        return `<your-icon name="${name}" size="${size.value}" color="${color.value}"${extra} variant="${variant.value}" weight="${weight.value}" corners="${corners.value}"></your-icon>`;
    }
    return createIcon(name, {
        size: size.value,
        color: color.value,
        variant: variant.value as Variant,
        secondaryColor,
        weight: weight.value as Weight,
        corners: corners.value as Corners,
        mode: mode.value === "font" ? "font" : "svg",
    }, name) ?? "";
};

const render = () => {
    const query = filter.value.trim().toLowerCase();
    const names = iconNames.filter((name) => name.includes(query));

    grid.replaceChildren(
        ...names.map((name) => {
            const code = getCode(name);
            const button = document.createElement("button");
            button.type = "button";
            button.className = "icon";
            button.title = "Copiar código";
            button.innerHTML = code;

            const label = document.createElement("span");
            label.textContent = name;
            button.append(label);

            button.addEventListener("click", async () => {
                try {
                    await navigator.clipboard.writeText(code);
                    status.textContent = `Código de "${name}" copiado`;
                } catch {
                    status.textContent = "No se pudo copiar el código";
                }
            });
            return button;
        }),
    );
    status.textContent = names.length ? "" : "No hay iconos con ese nombre";
};

const controls = $<HTMLFormElement>("controls");
controls.addEventListener("input", render);
controls.addEventListener("submit", (event) => event.preventDefault());
render();

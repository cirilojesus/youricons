import { Component, signal } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import {
    CORNERS,
    VARIANTS,
    WEIGHTS,
    type Corners,
    type IconName,
    type Mode,
    type Variant,
    type Weight,
} from "youricons";
import { YiHome, YIcon } from "youricons/angular";

@Component({
    selector: "app-root",
    imports: [YIcon],
    template: `
        <main>
            <h1>Angular</h1>
            <input #range type="range" min="16" max="96" [value]="size()" (input)="size.set(+range.value)" />
            <select name="variant" #variantSelect (change)="variant.set($any(variantSelect.value))">
                @for (option of variants; track option) {
                    <option [selected]="option === variant()">{{ option }}</option>
                }
            </select>
            <select name="weight" #weightSelect (change)="weight.set($any(weightSelect.value))">
                @for (option of weights; track option) {
                    <option [selected]="option === weight()">{{ option }}</option>
                }
            </select>
            <select name="corners" #cornersSelect (change)="corners.set($any(cornersSelect.value))">
                @for (option of cornerNames; track option) {
                    <option [selected]="option === corners()">{{ option }}</option>
                }
            </select>
            <select name="mode" #modeSelect (change)="mode.set($any(modeSelect.value))">
                @for (option of modes; track option) {
                    <option [selected]="option === mode()">{{ option }}</option>
                }
            </select>
            <p>
                @for (name of names; track name) {
                    <YIcon
                        [name]="name"
                        [size]="size()"
                        color="crimson"
                        [variant]="variant()"
                        [weight]="weight()"
                        [corners]="corners()"
                        [mode]="mode()"
                    />
                }
            </p>
            <p>
                Suelto:
                <YIcon [icon]="YiHome" [size]="size()" color="crimson" [variant]="variant()" [weight]="weight()" [corners]="corners()" />
            </p>
        </main>
    `,
})
class App {
    // Una muestra: están todos en el ejemplo de HTML
    readonly names: IconName[] = ["home", "user", "search", "alert-triangle", "heart", "bell-off", "cloud-lock", "battery-half", "camera", "star-half", "rocket", "github"];
    readonly variants = VARIANTS;
    readonly YiHome = YiHome;
    readonly weights = Object.keys(WEIGHTS) as Weight[];
    readonly cornerNames = Object.keys(CORNERS) as Corners[];
    readonly modes: Mode[] = ["svg", "font"];

    readonly size = signal(48);
    readonly variant = signal<Variant>("outline");
    readonly weight = signal<Weight>("regular");
    readonly corners = signal<Corners>("round");
    readonly mode = signal<Mode>("svg");
}

bootstrapApplication(App).catch(console.error);

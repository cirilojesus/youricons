<script lang="ts">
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
    import { YiHome, YIcon } from "youricons/svelte";
    import "./youricons/font.css"; // lo genera "npm run fonts"

    // Una muestra: están todos en el ejemplo de HTML
    const names: IconName[] = ["home", "user", "search", "alert-triangle", "heart", "bell-off", "cloud-lock", "battery-half", "camera", "star-half", "rocket", "github"];
    const weights = Object.keys(WEIGHTS) as Weight[];
    const cornerNames = Object.keys(CORNERS) as Corners[];
    const modes: Mode[] = ["svg", "font"];

    let size = $state(48);
    let variant = $state<Variant>("outline");
    let weight = $state<Weight>("regular");
    let corners = $state<Corners>("round");
    let mode = $state<Mode>("svg");
</script>

<main>
    <h1>Svelte</h1>
    <input type="range" min="16" max="96" bind:value={size} />
    <select name="variant" bind:value={variant}>
        {#each VARIANTS as option}<option>{option}</option>{/each}
    </select>
    <select name="weight" bind:value={weight}>
        {#each weights as option}<option>{option}</option>{/each}
    </select>
    <select name="corners" bind:value={corners}>
        {#each cornerNames as option}<option>{option}</option>{/each}
    </select>
    <select name="mode" bind:value={mode}>
        {#each modes as option}<option>{option}</option>{/each}
    </select>
    <p>
        {#each names as name}
            <YIcon {name} {size} color="crimson" {variant} {weight} {corners} {mode} />
        {/each}
    </p>
    <p>
        Suelto: <YiHome {size} color="crimson" {variant} {weight} {corners} />
    </p>
</main>

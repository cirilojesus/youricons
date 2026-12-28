<script setup lang="ts">
import { ref } from "vue";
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
import { YiHome, YIcon } from "youricons/vue";
import "./youricons/font.css"; // lo genera "npm run fonts"

// Una muestra: están todos en el ejemplo de HTML
const names: IconName[] = ["home", "user", "search", "alert-triangle", "heart", "bell-off", "cloud-lock", "battery-half", "camera", "star-half", "rocket", "github"];
const weights = Object.keys(WEIGHTS) as Weight[];
const cornerNames = Object.keys(CORNERS) as Corners[];
const modes: Mode[] = ["svg", "font"];

const size = ref(48);
const variant = ref<Variant>("outline");
const weight = ref<Weight>("regular");
const corners = ref<Corners>("round");
const mode = ref<Mode>("svg");
</script>

<template>
    <main>
        <h1>Vue</h1>
        <input v-model.number="size" type="range" min="16" max="96" />
        <select v-model="variant" name="variant">
            <option v-for="option in VARIANTS" :key="option">{{ option }}</option>
        </select>
        <select v-model="weight" name="weight">
            <option v-for="option in weights" :key="option">{{ option }}</option>
        </select>
        <select v-model="corners" name="corners">
            <option v-for="option in cornerNames" :key="option">{{ option }}</option>
        </select>
        <select v-model="mode" name="mode">
            <option v-for="option in modes" :key="option">{{ option }}</option>
        </select>
        <p>
            <YIcon
                v-for="name in names"
                :key="name"
                :name="name"
                :size="size"
                color="crimson"
                :variant="variant"
                :weight="weight"
                :corners="corners"
                :mode="mode"
            />
        </p>
        <p>
            Suelto: <YiHome :size="size" color="crimson" :variant="variant" :weight="weight" :corners="corners" />
        </p>
    </main>
</template>

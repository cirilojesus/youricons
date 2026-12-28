import { useState } from "react";
import { createRoot } from "react-dom/client";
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
import { YiHome, YIcon } from "youricons/react";
import "./youricons/font.css"; // lo genera "npm run fonts"

// Una muestra: están todos en el ejemplo de HTML
const names: IconName[] = ["home", "user", "search", "alert-triangle", "heart", "bell-off", "cloud-lock", "battery-half", "camera", "star-half", "rocket", "github"];
const weights = Object.keys(WEIGHTS) as Weight[];
const cornerNames = Object.keys(CORNERS) as Corners[];
const modes: Mode[] = ["svg", "font"];

function App() {
    const [size, setSize] = useState(48);
    const [variant, setVariant] = useState<Variant>("outline");
    const [weight, setWeight] = useState<Weight>("regular");
    const [corners, setCorners] = useState<Corners>("round");
    const [mode, setMode] = useState<Mode>("svg");

    return (
        <main>
            <h1>React</h1>
            <input type="range" min={16} max={96} value={size} onChange={(e) => setSize(+e.target.value)} />
            <select name="variant" value={variant} onChange={(e) => setVariant(e.target.value as Variant)}>
                {VARIANTS.map((option) => <option key={option}>{option}</option>)}
            </select>
            <select name="weight" value={weight} onChange={(e) => setWeight(e.target.value as Weight)}>
                {weights.map((option) => <option key={option}>{option}</option>)}
            </select>
            <select name="corners" value={corners} onChange={(e) => setCorners(e.target.value as Corners)}>
                {cornerNames.map((option) => <option key={option}>{option}</option>)}
            </select>
            <select name="mode" value={mode} onChange={(e) => setMode(e.target.value as Mode)}>
                {modes.map((option) => <option key={option}>{option}</option>)}
            </select>
            <p>
                {names.map((name) => (
                    <YIcon
                        key={name}
                        name={name}
                        size={size}
                        color="crimson"
                        variant={variant}
                        weight={weight}
                        corners={corners}
                        mode={mode}
                    />
                ))}
            </p>
            <p>
                Suelto: <YiHome size={size} color="crimson" variant={variant} weight={weight} corners={corners} />
            </p>
        </main>
    );
}

createRoot(document.getElementById("app")!).render(<App />);

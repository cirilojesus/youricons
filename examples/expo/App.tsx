import { useState } from "react";
import { Button, ScrollView, Text, View } from "react-native";
import {
    ANIMATIONS,
    CORNERS,
    VARIANTS,
    WEIGHTS,
    type Corners,
    type IconName,
    type Mode,
    type Variant,
    type Weight,
} from "youricons";
import { YiHome, YIcon } from "youricons/native";
import "./youricons"; // lo genera "npm run fonts"

// Una muestra: están todos en el ejemplo de HTML
const names: IconName[] = ["home", "user", "bell-off", "battery-half", "github"];
const weights = Object.keys(WEIGHTS) as Weight[];
const cornerNames = Object.keys(CORNERS) as Corners[];

const modes: Mode[] = ["svg", "font"];

const next = <T,>(options: T[], current: T) => options[(options.indexOf(current) + 1) % options.length];

export default function App() {
    const [mode, setMode] = useState<Mode>("svg");
    const [weight, setWeight] = useState<Weight>("regular");
    const [corners, setCorners] = useState<Corners>("round");
    const [secondaryColor, setSecondaryColor] = useState<string>();

    return (
        <ScrollView contentContainerStyle={{ padding: 40, gap: 10, alignItems: "center" }}>
            {VARIANTS.map((variant) => (
                <View key={variant} style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                    <Text style={{ width: 70 }}>{variant}</Text>
                    {names.map((name) => (
                        <YIcon
                            key={name}
                            name={name}
                            size={40}
                            color="crimson"
                            variant={variant}
                            weight={weight}
                            corners={corners}
                            secondaryColor={secondaryColor}
                            mode={mode}
                        />
                    ))}
                </View>
            ))}
            <View style={{ flexDirection: "row", gap: 16 }}>
                {ANIMATIONS.map((animate) => (
                    <YIcon key={animate} name="bell-off" size={40} color="crimson" animate={animate} mode={mode} />
                ))}
                <YIcon name="bell-off" size={40} color="crimson" rotate={90} title="Girado" mode={mode} />
                <YIcon name="bell-off" size={40} color="crimson" flip="horizontal" mode={mode} />
            </View>
            <YiHome size={40} color="crimson" weight={weight} corners={corners} />
            <Button title={`Modo: ${mode}`} onPress={() => setMode(next(modes, mode))} />
            <Button title={`Grosor: ${weight}`} onPress={() => setWeight(next(weights, weight))} />
            <Button title={`Esquinas: ${corners}`} onPress={() => setCorners(next(cornerNames, corners))} />
            <Button
                title={`Segundo color: ${secondaryColor ?? "no"}`}
                onPress={() => setSecondaryColor(secondaryColor ? undefined : "orange")}
            />
        </ScrollView>
    );
}

import { Text, View, type StyleProp, type ViewStyle } from "react-native";
import { BACK_OFFSET, BACK_STEP } from "../../core/codes.js";
import { toNamedWeight } from "../../core/font.js";
import { toExportName } from "../../core/names.js";
import type { Animation, IconSource, Variant } from "../../core/options.js";
import { NEON_CORE_OPACITY, NEON_HALOS } from "../../core/variants.js";
import * as icons from "../../icons/index.js";
import { Animate } from "./Animate";
import { getAccessibility, getTransform, Icon, type IconProps } from "./Icon";
import { findFont } from "./registry";

export type YIconProps = IconProps & IconSource;

/**
 * <YIcon name="home" size={24} variant="duotone" weight="thin" corners="rounder" />
 * <YIcon name="home" size={24} variant="solid" mode="font" />
 * <YIcon icon="fM3 10l9-7 9 7" /> con el dibujo de un icono que no está en la librería
 *
 * El modo "font" necesita importar una vez las fuentes que genera el comando "npx youricons".
 */
export function YIcon({ name, icon: drawing, mode, ...props }: YIconProps) {
    if (name === undefined) return drawing ? <Icon {...props} icon={drawing} /> : null;
    const icon = (icons as Record<string, string>)[toExportName(name)];
    if (icon === undefined) return null;

    const {
        size = 24, color = "#000", variant = "outline", secondaryColor, weight, corners = "round",
        rotate, flip, animate, title, style, ...rest
    } = props;
    // Una letra no puede llevar un degradado entre dos colores elegidos por quien la usa
    const isTwoColorGradient = variant === "gradient" && secondaryColor !== undefined;
    const font = mode === "font" && !isTwoColorGradient
        ? findFont(name, variant, toNamedWeight(weight), corners)
        : undefined;
    if (!font) return <Icon {...props} icon={icon} />;

    return (
        // Con "key", cada fuente se carga al cambiar de estilo, grosor o esquinas
        <FontIcon
            key={font.family}
            fontFamily={font.family}
            useFont={font.useFont}
            layers={getLayers(font.code, variant, color, secondaryColor)}
            size={Number(size)}
            style={style}
            transform={getTransform({ rotate, flip })}
            animation={animate}
            accessibility={{ ...getAccessibility(props.accessibilityLabel ?? title), accessibilityLabel: title, ...rest }}
        />
    );
}

/** Una letra con su color. */
type Layer = { code: number; color: string; opacity?: number };

/** Las letras que forman el icono, de atrás hacia delante. */
const getLayers = (
    code: number,
    variant: Variant,
    color: string,
    secondaryColor?: string,
): Layer[] => {
    const front = { code, color };
    const back = (index = 0) => code + BACK_OFFSET + index * BACK_STEP;
    const second = secondaryColor ?? color;

    switch (variant) {
        case "duotone":
            return [{ code: back(), color: second, opacity: secondaryColor ? 1 : 0.28 }, front];
        case "shadow":
            return [{ code: back(), color: second, opacity: secondaryColor ? 1 : 0.35 }, front];
        case "3d":
            return [
                { code: back(), color: second },
                ...(secondaryColor ? [] : [{ code: back(), color: "#000", opacity: 0.45 }]),
                front,
            ];
        case "neon":
            return [
                ...NEON_HALOS.map(({ opacity }, i) => ({ code: back(i + 1), color: second, opacity })),
                { code: back(), color },
                { code, color: "#fff", opacity: NEON_CORE_OPACITY },
            ];
        default:
            return [front];
    }
};

type FontIconProps = {
    fontFamily: string;
    /** Dice si la fuente ya se puede usar. */
    useFont: () => readonly [loaded: boolean, ...unknown[]];
    layers: Layer[];
    size: number;
    style: StyleProp<ViewStyle>;
    transform?: ViewStyle;
    animation?: Animation;
    accessibility: object;
};

function FontIcon({ fontFamily, useFont, layers, size, style, transform, animation, accessibility }: FontIconProps) {
    const [loaded] = useFont();

    const box = { width: size, height: size };
    const letters = (
        // El tamaño fijo evita que algo salte mientras carga la fuente
        <View {...(animation ? { style: [transform, box] } : { ...accessibility, style: [transform, style, box] })}>
            {loaded && layers.map(({ code, color, opacity }, i) => (
                <Text
                    key={i}
                    allowFontScaling={false}
                    style={{
                        position: "absolute",
                        fontFamily,
                        fontWeight: "normal",
                        fontStyle: "normal",
                        fontSize: size,
                        lineHeight: size,
                        includeFontPadding: false,
                        color,
                        opacity,
                    }}
                >
                    {String.fromCodePoint(code)}
                </Text>
            ))}
        </View>
    );
    return animation
        ? <Animate animation={animation} size={size} style={style} {...accessibility}>{letters}</Animate>
        : letters;
}

import { createElement, useId, type ComponentType, type ReactElement } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { Animate } from "./Animate";
import Svg, {
    Defs,
    Ellipse,
    G,
    LinearGradient,
    Mask,
    Path,
    Rect,
    Stop,
} from "react-native-svg";
import { renderIcon } from "../../core/engine.js";
import type { DrawOptions } from "../../core/options.js";
import { toScale } from "../../core/decorate.js";
import type { Node } from "../../core/variants.js";

export type IconProps = DrawOptions & {
    style?: StyleProp<ViewStyle>;
    accessibilityLabel?: string;
    testID?: string;
};

const TAGS: Record<string, ComponentType<any>> = {
    path: Path,
    ellipse: Ellipse,
    rect: Rect,
    g: G,
    defs: Defs,
    mask: Mask,
    linearGradient: LinearGradient,
    stop: Stop,
};

const toElement = ([tag, attrs, children]: Node, key: number): ReactElement =>
    createElement(TAGS[tag], { key, ...attrs }, children?.map(toElement));

export const getAccessibility = (label?: string) => ({
    accessible: Boolean(label),
    accessibilityRole: label ? ("image" as const) : undefined,
    accessibilityElementsHidden: !label,
    importantForAccessibility: label ? ("yes" as const) : ("no" as const),
});

/** Girar y voltear, o undefined si no hace falta. */
export const getTransform = ({ rotate, flip }: Pick<DrawOptions, "rotate" | "flip">): ViewStyle | undefined => {
    if (!Number(rotate) && !flip) return undefined;
    const [scaleX, scaleY] = toScale(flip);
    return { transform: [{ rotate: `${Number(rotate) || 0}deg` }, { scaleX }, { scaleY }] };
};

export function Icon({
    icon,
    size = 24,
    // React Native no tiene "currentColor"
    color = "#000",
    variant,
    secondaryColor,
    weight,
    corners,
    rotate,
    flip,
    animate,
    title,
    style,
    ...props
}: IconProps & { icon: string }) {
    // Sin caracteres que rompan url(#...)
    const id = useId().replace(/\W/g, "_");
    const accessibility = { ...getAccessibility(props.accessibilityLabel ?? title), accessibilityLabel: title, ...props };
    const transform = getTransform({ rotate, flip });
    const svg = (
        <Svg
            width={Number(size)}
            height={Number(size)}
            viewBox="0 0 24 24"
            {...(animate ? { style: transform } : { ...accessibility, style: [transform, style] })}
        >
            {renderIcon(icon, { color, variant, secondaryColor, weight, corners }, id).map(toElement)}
        </Svg>
    );
    return animate
        ? <Animate animation={animate} size={Number(size)} style={style} {...accessibility}>{svg}</Animate>
        : svg;
}

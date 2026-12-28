import { useEffect, useState, type ReactNode } from "react";
import { AccessibilityInfo, Animated, Easing, Platform, View, type StyleProp, type ViewStyle } from "react-native";
import { DRAW_DURATION, MOTIONS, type Track } from "../../core/animations.js";
import type { Animation } from "../../core/options.js";

type Props = {
    animation: Animation;
    size: number;
    style?: StyleProp<ViewStyle>;
    children: ReactNode;
};

const smooth = Easing.inOut(Easing.ease);

/** Mueve lo que lleva dentro, salvo que el sistema pida menos movimiento. */
export function Animate({ animation, size, style, children, ...props }: Props) {
    const [progress] = useState(() => new Animated.Value(0));
    const isDraw = animation === "draw" || !Object.hasOwn(MOTIONS, animation);

    useEffect(() => {
        let running: Animated.CompositeAnimation | undefined;
        let isActive = true;
        // El ancho, que es lo que cambia "draw", no lo puede mover el hilo nativo
        const useNativeDriver = !isDraw && Platform.OS !== "web";
        AccessibilityInfo.isReduceMotionEnabled().catch(() => false).then((isReduced) => {
            if (!isActive) return;
            progress.setValue(isDraw && isReduced ? 1 : 0);
            if (isReduced) return;
            const timing = Animated.timing(progress, {
                toValue: 1,
                duration: isDraw ? DRAW_DURATION : MOTIONS[animation].duration,
                easing: isDraw ? smooth : Easing.linear,
                useNativeDriver,
                isInteraction: false,
            });
            running = isDraw ? timing : Animated.loop(timing);
            running.start();
        });
        return () => {
            isActive = false;
            running?.stop();
        };
    }, [animation, isDraw, progress]);

    const box = { width: size, height: size };
    if (isDraw) {
        // Se descubre de lado a lado
        const width = progress.interpolate({ inputRange: [0, 1], outputRange: [0, size] });
        return (
            <View {...props} style={[style, box]}>
                <Animated.View style={{ width, height: size, overflow: "hidden" }}>
                    <View style={box}>{children}</View>
                </Animated.View>
            </View>
        );
    }

    const { rotate, scale, shift, opacity, isSmooth } = MOTIONS[animation];
    const follow = <T extends number | string>(track: Track, write: (value: number) => T) => progress.interpolate({
        inputRange: track.map(([offset]) => offset),
        outputRange: track.map(([, value]) => write(value)) as T[],
        easing: isSmooth ? smooth : undefined,
    });
    const transform = [
        ...(shift ? [{ translateY: follow(shift, (value) => value * size) }] : []),
        ...(rotate ? [{ rotate: follow(rotate, (value) => `${value}deg`) }] : []),
        ...(scale ? [{ scale: follow(scale, (value) => value) }] : []),
    ];
    return (
        <View {...props} style={[style, box]}>
            <Animated.View style={{ transform, ...(opacity && { opacity: follow(opacity, (value) => value) }) }}>
                {children}
            </Animated.View>
        </View>
    );
}

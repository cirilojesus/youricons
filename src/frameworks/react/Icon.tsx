"use client";
import { useEffect, useId, useReducer, type SVGProps } from "react";
import { draw } from "../../core/draw.ts";
import type { DrawOptions } from "../../core/options.ts";

export type IconProps = DrawOptions &
    Omit<SVGProps<SVGSVGElement>, keyof DrawOptions | "children" | "dangerouslySetInnerHTML">;

type Props = IconProps & { icon: string | Promise<void> | undefined };

/** Vuelve a dibujar el componente cuando termina de cargarse lo que le falta. */
export const useRefresh = (waiting: unknown) => {
    const [, refresh] = useReducer((count: number) => count + 1, 0);
    useEffect(() => {
        if (waiting instanceof Promise) waiting.then(refresh);
    }, [waiting]);
};

export function Icon({ icon, size, color, variant, secondaryColor, weight, corners, rotate, flip, animate, title, ...props }: Props) {
    const [frame, html, waiting] =
        draw(icon, { size, color, variant, secondaryColor, weight, corners, rotate, flip, animate, title }, useId());
    useRefresh(waiting);

    return (
        <svg
            {...frame}
            {...(title || props["aria-label"] ? { role: "img" } : { "aria-hidden": true })}
            {...props}
            // Si aún falta algo por cargar, se queda el dibujo que mandó el servidor
            suppressHydrationWarning
            dangerouslySetInnerHTML={{ __html: html }}
        />
    );
}

"use client";
import type { HTMLAttributes } from "react";
import { findIcon } from "../../core/findIcon.ts";
import { fontProps, getLabel, usesFont } from "../../core/font.ts";
import type { IconSource } from "../../core/options.ts";
import { Icon, useRefresh, type IconProps } from "./Icon.tsx";

export type YIconProps = IconProps & IconSource;

/**
 * <YIcon name="home" size={24} variant="duotone" weight="thin" corners="rounder" />
 * <YIcon name="home" size={24} variant="solid" mode="font" />
 * <YIcon icon="fM3 10l9-7 9 7" /> con el dibujo de un icono que no está en la librería
 */
export function YIcon({ name, icon: drawing, mode, ...props }: YIconProps) {
    const isFont = name !== undefined && usesFont({ ...props, mode });
    const icon = drawing ?? (isFont || !name ? undefined : findIcon(name));
    useRefresh(icon);
    if (!isFont) return <Icon {...props} icon={icon} />;

    const { className, style } = fontProps(name, props);
    const { size, color, variant, secondaryColor, weight, corners, rotate, flip, animate, title, ...rest } = props;
    return (
        <i
            {...(getLabel(title, props["aria-label"]) as HTMLAttributes<HTMLElement>)}
            {...(rest as HTMLAttributes<HTMLElement>)}
            className={props.className ? `${className} ${props.className}` : className}
            style={{ ...style, ...props.style }}
        />
    );
}

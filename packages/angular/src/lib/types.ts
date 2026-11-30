/** Datos de un icono (trazos vivos). Se dibujan con toSvg() según estilo, grosor y redondez. */
export interface YiIconData {
  readonly n: string;
  readonly o: readonly unknown[];
  readonly s?: readonly unknown[];
  readonly k?: readonly unknown[];
  readonly t?: string;
  readonly h?: string | readonly string[];
  readonly p: string | readonly string[];
  readonly f?: 1;
}
export type YiVariant = 'outline' | 'solid' | 'duotone' | 'pixel' | 'sketch' | 'ink' | 'bubble' | 'shadow' | '3d' | 'neon' | 'gradient' | 'depth';
export type YiWeight = 'thin' | 'light' | 'regular' | 'bold' | 'heavy' | number;
export type YiCorners = 'sharp' | 'round' | 'soft' | 'rounder';

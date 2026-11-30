// Marca de youricons: paleta, tipografía, proporciones y geometría de los símbolos.
// Es la fuente de verdad: scripts/brand.mjs dibuja con estos datos los SVG y la guía (brand/guia/).
// Todo el dibujo vive en un lienzo de 512 × 512.

export const palette = {
  ink: '#25264F', // azul tinta (barras de la Y y letras)
  inkSoft: '#3A3B6E',
  accent: '#E8078F', // magenta (el "pixel")
  accentLight: '#FF3DAA',
  accentDark: '#B8006F',
  lavender: '#EFEEFC', // fondo claro de la marca
  white: '#FFFFFF',
  night: '#12132A', // fondo oscuro
  nightSurface: '#1D1E3D',
  moon: '#EDEDFB', // tinta en modo oscuro
  muted: '#6B6C8F',
};

export const gradient = {
  accent: [palette.accentLight, palette.accentDark],
  ink: [palette.inkSoft, palette.ink],
};

/** Colores por modo: qué color toma cada rol del logo. */
export const modes = {
  light: { background: palette.lavender, ink: palette.ink, accent: palette.accent, text: palette.ink },
  dark: { background: palette.night, ink: palette.moon, accent: palette.accentLight, text: palette.moon },
};

export const fonts = {
  family: 'Outfit',
  logo: 'Outfit-SemiBold.ttf',
  bold: 'Outfit-Bold.ttf',
  license: 'SIL Open Font License 1.1',
};

/** Proporciones de los logos respecto a H (alto del símbolo). */
export const logoSpec = {
  horizontal: { gap: 0.16, fontSize: 0.66 },
  vertical: { gap: 0.12, wordmarkWidth: 1.55 },
  appIcon: { radius: 0.22, symbolScale: 0.6 },
  letterSpacing: -0.01, // em
};

// ---------------------------------------------------------------------------------------------
// Símbolo (propuesta A elegida): la Y de barra larga, brazo corto cortado en paralelo y el pixel.
// Primitivas: poly { pts, r } (polígono con esquinas redondeadas) y rect { x, y, w, h, r }.
// color: 'ink' | 'accent'.
// ---------------------------------------------------------------------------------------------

/** Corte de la recta x = x0 + m·(y − y0) con otra igual. */
function meet([ax, am, ay], [bx, bm, by]) {
  const y = (bx - bm * by - ax + am * ay) / (am - bm);
  return [ax + am * (y - ay), y];
}

function ySymbol({ top = 96, bottom = 416, w = 124, gap = 34, armTop = 112, r = 16 } = {}) {
  const m = -0.625; // inclinación de la barra larga (dx/dy)
  const k = 0.7; // inclinación del brazo corto
  const barR = [340 + w, m, top];
  const bar = [[340, top], [340 + w, top], [barR[0] + m * (bottom - top), bottom], [340 + m * (bottom - top), bottom]];
  const armL = [46, k, armTop], armR = [46 + w + 2, k, armTop];
  const cut = [340 - gap, m, top];
  const arm = [[armL[0], armTop], [armR[0], armTop], meet(armR, cut), meet(armL, cut)];
  return [
    { type: 'poly', pts: arm, r, color: 'ink' },
    { type: 'poly', pts: bar, r, color: 'ink' },
    { type: 'rect', x: 366, y: bottom - 92, w: 92, h: 92, r: 20, color: 'accent' },
  ];
}

export const symbol = { name: 'Y·', shapes: ySymbol() };

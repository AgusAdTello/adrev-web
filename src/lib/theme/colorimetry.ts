import type { PalettePresetId, ThemeMode } from "@/types/agency";

export interface PresetModePalette {
  background: string;
  foreground: string;
  card: string;
  surfaceElevated: string;
  secondary: string;
  secondaryForeground: string;
  muted: string;
  mutedForeground: string;
  primary: string;
  primaryHover: string;
  primaryForeground: "#090c10" | "#ffffff";
  brandText: string;
  accent: string;
  accentForeground: string;
  border: string;
  glassTint: string;
  glassBorder: string;
}

export interface ColorPreset {
  id: Exclude<PalettePresetId, "custom">;
  name: string;
  description: string;
  swatchDark: string;
  swatchLight: string;
  dark: PresetModePalette;
  light: PresetModePalette;
}

export const DEFAULT_PALETTE_ID: Exclude<PalettePresetId, "custom"> =
  "grafito-hueso";
export const DEFAULT_CUSTOM_ACCENT = "#1d4ed8";

const HEX_COLOR_REGEX = /^#[0-9a-fA-F]{6}$/;

export function isValidHexColor(value: string): boolean {
  return HEX_COLOR_REGEX.test(value);
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function hexToRgb(hex: string): [number, number, number] {
  const clean = isValidHexColor(hex) ? hex.slice(1) : "38bdf8";
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return [r, g, b];
}

export function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) =>
    clamp(Math.round(n), 0, 255).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export function rgbToHsl(
  r: number,
  g: number,
  b: number
): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;

  if (max === min) return [0, 0, l];

  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;

  if (max === rn) {
    h = (gn - bn) / d + (gn < bn ? 6 : 0);
  } else if (max === gn) {
    h = (bn - rn) / d + 2;
  } else {
    h = (rn - gn) / d + 4;
  }

  return [h / 6, s, l];
}

export function hslToRgb(
  h: number,
  s: number,
  l: number
): [number, number, number] {
  if (s === 0) {
    const v = Math.round(l * 255);
    return [v, v, v];
  }

  const hue2rgb = (p: number, q: number, tInput: number) => {
    let t = tInput;
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };

  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;

  return [
    Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
    Math.round(hue2rgb(p, q, h) * 255),
    Math.round(hue2rgb(p, q, h - 1 / 3) * 255),
  ];
}

export function getRelativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((channel) => {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function getContrastRatio(hex1: string, hex2: string): number {
  const lum1 = getRelativeLuminance(hex1);
  const lum2 = getRelativeLuminance(hex2);
  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);
  return (lighter + 0.05) / (darker + 0.05);
}

/** Devuelve negro tinta o blanco puro según el mayor contraste WCAG 2.1. */
export function getContrastForeground(bgHex: string): "#090c10" | "#ffffff" {
  const contrastDark = getContrastRatio(bgHex, "#090c10");
  const contrastLight = getContrastRatio(bgHex, "#ffffff");
  return contrastDark >= contrastLight ? "#090c10" : "#ffffff";
}

/**
 * Garantiza contraste WCAG AA (>= 4.5:1) para botones rellenos con color custom.
 * Si un tono medio no alcanza 4.5:1 ni con blanco ni con negro, ajusta levemente la luminosidad.
 */
function ensureAccessibleButtonFill(hex: string): {
  fill: string;
  foreground: "#090c10" | "#ffffff";
} {
  let candidate = isValidHexColor(hex) ? hex : DEFAULT_CUSTOM_ACCENT;
  let fg = getContrastForeground(candidate);
  if (getContrastRatio(candidate, fg) >= 4.5) {
    return { fill: candidate, foreground: fg };
  }

  const [r, g, b] = hexToRgb(candidate);
  const [h, s, l] = rgbToHsl(r, g, b);
  const preferLightText = getContrastRatio(candidate, "#ffffff") >= getContrastRatio(candidate, "#090c10");

  for (let step = 1; step <= 20; step += 1) {
    const nextL = preferLightText
      ? clamp(l - step * 0.025, 0.12, 0.88)
      : clamp(l + step * 0.025, 0.12, 0.88);
    const [nr, ng, nb] = hslToRgb(h, s, nextL);
    candidate = rgbToHex(nr, ng, nb);
    fg = getContrastForeground(candidate);
    if (getContrastRatio(candidate, fg) >= 4.5) {
      return { fill: candidate, foreground: fg };
    }
  }

  return { fill: candidate, foreground: fg };
}

/** Ajusta la luminosidad de un color de texto hasta asegurar >= 4.5:1 sobre la superficie. */
export function ensureReadableAccentText(
  accentHex: string,
  surfaceHex: string,
  mode: ThemeMode
): string {
  const base = isValidHexColor(accentHex) ? accentHex : DEFAULT_CUSTOM_ACCENT;
  if (getContrastRatio(base, surfaceHex) >= 4.7) {
    return base;
  }

  const [r, g, b] = hexToRgb(base);
  const [h, s, l] = rgbToHsl(r, g, b);

  for (let step = 1; step <= 28; step += 1) {
    const nextL =
      mode === "dark"
        ? clamp(l + step * 0.025, 0.25, 0.94)
        : clamp(l - step * 0.025, 0.14, 0.72);
    const [nr, ng, nb] = hslToRgb(h, clamp(s, 0.08, 0.92), nextL);
    const candidate = rgbToHex(nr, ng, nb);
    if (getContrastRatio(candidate, surfaceHex) >= 4.7) {
      return candidate;
    }
  }

  return mode === "dark" ? "#f4f4f5" : "#111827";
}

export const COLOR_PRESETS: ColorPreset[] = [
  {
    id: "grafito-hueso",
    name: "Grafito y Hueso",
    description: "Papel hueso, tinta grafito y un acento azul técnico",
    swatchDark: "#93c5fd",
    swatchLight: "#1d4ed8",
    dark: {
      background: "#111110",
      foreground: "#f2f1ec",
      card: "#181816",
      surfaceElevated: "#22221f",
      secondary: "#20201d",
      secondaryForeground: "#e6e5df",
      muted: "#1b1b18",
      mutedForeground: "#9e9c94",
      primary: "#f2f1ec",
      primaryHover: "#ffffff",
      primaryForeground: "#090c10",
      brandText: "#93c5fd",
      accent: "#1d2433",
      accentForeground: "#dbeafe",
      border: "rgba(242, 241, 236, 0.11)",
      glassTint: "24 24 22",
      glassBorder: "rgba(242, 241, 236, 0.12)",
    },
    light: {
      background: "#f6f5f0",
      foreground: "#141413",
      card: "#ffffff",
      surfaceElevated: "#eeede6",
      secondary: "#eeede6",
      secondaryForeground: "#222220",
      muted: "#f0efe9",
      mutedForeground: "#585752",
      primary: "#141413",
      primaryHover: "#2a2a28",
      primaryForeground: "#ffffff",
      brandText: "#1d4ed8",
      accent: "#e8eefc",
      accentForeground: "#1e3a8a",
      border: "rgba(20, 20, 19, 0.11)",
      glassTint: "255 255 253",
      glassBorder: "rgba(20, 20, 19, 0.11)",
    },
  },
  {
    id: "obsidiana-cian",
    name: "Obsidiana y Cian",
    description: "Pizarra oscura y acento cian de alta precisión",
    swatchDark: "#38bdf8",
    swatchLight: "#0284c7",
    dark: {
      background: "#090c10",
      foreground: "#f0f4f8",
      card: "#0f141c",
      surfaceElevated: "#161d28",
      secondary: "#151c26",
      secondaryForeground: "#e2e8f0",
      muted: "#121821",
      mutedForeground: "#94a3b8",
      primary: "#38bdf8",
      primaryHover: "#7dd3fc",
      primaryForeground: "#090c10",
      brandText: "#7dd3fc",
      accent: "#0e2233",
      accentForeground: "#bae6fd",
      border: "rgba(226, 238, 250, 0.10)",
      glassTint: "14 20 28",
      glassBorder: "rgba(226, 238, 250, 0.11)",
    },
    light: {
      background: "#f5f8fb",
      foreground: "#0f172a",
      card: "#ffffff",
      surfaceElevated: "#ebf1f7",
      secondary: "#ebf1f7",
      secondaryForeground: "#1e293b",
      muted: "#eef3f8",
      mutedForeground: "#475569",
      primary: "#0284c7",
      primaryHover: "#0369a1",
      primaryForeground: "#ffffff",
      brandText: "#0369a1",
      accent: "#e0f2fe",
      accentForeground: "#075985",
      border: "rgba(15, 23, 42, 0.10)",
      glassTint: "255 255 255",
      glassBorder: "rgba(15, 23, 42, 0.10)",
    },
  },
  {
    id: "grafito-ambar",
    name: "Grafito y Ámbar",
    description: "Tonos cálidos minerales con acento solar",
    swatchDark: "#f59e0b",
    swatchLight: "#b45309",
    dark: {
      background: "#0e0c0a",
      foreground: "#f5f0e8",
      card: "#171411",
      surfaceElevated: "#211c17",
      secondary: "#1e1a15",
      secondaryForeground: "#ede5d8",
      muted: "#1a1612",
      mutedForeground: "#a89f91",
      primary: "#f59e0b",
      primaryHover: "#fbbf24",
      primaryForeground: "#090c10",
      brandText: "#fbbf24",
      accent: "#2d210b",
      accentForeground: "#fde68a",
      border: "rgba(245, 235, 220, 0.10)",
      glassTint: "24 20 16",
      glassBorder: "rgba(245, 235, 220, 0.11)",
    },
    light: {
      background: "#faf7f2",
      foreground: "#1c1610",
      card: "#ffffff",
      surfaceElevated: "#f2ece2",
      secondary: "#f2ece2",
      secondaryForeground: "#2c231a",
      muted: "#f4efe6",
      mutedForeground: "#5e5347",
      primary: "#b45309",
      primaryHover: "#92400e",
      primaryForeground: "#ffffff",
      brandText: "#92400e",
      accent: "#fef3c7",
      accentForeground: "#78350f",
      border: "rgba(28, 22, 16, 0.10)",
      glassTint: "255 253 249",
      glassBorder: "rgba(28, 22, 16, 0.10)",
    },
  },
  {
    id: "noche-violeta",
    name: "Noche y Violeta",
    description: "Base nocturna fría con acento violeta eléctrico",
    swatchDark: "#a78bfa",
    swatchLight: "#6d28d9",
    dark: {
      background: "#0b0a12",
      foreground: "#f2f0fa",
      card: "#131120",
      surfaceElevated: "#1b182d",
      secondary: "#191629",
      secondaryForeground: "#e4e0f5",
      muted: "#151324",
      mutedForeground: "#9e98b8",
      primary: "#a78bfa",
      primaryHover: "#c4b5fd",
      primaryForeground: "#090c10",
      brandText: "#c4b5fd",
      accent: "#231b42",
      accentForeground: "#ddd6fe",
      border: "rgba(236, 233, 254, 0.11)",
      glassTint: "20 17 32",
      glassBorder: "rgba(236, 233, 254, 0.12)",
    },
    light: {
      background: "#f7f6fc",
      foreground: "#171426",
      card: "#ffffff",
      surfaceElevated: "#eeecf8",
      secondary: "#eeecf8",
      secondaryForeground: "#272240",
      muted: "#f1effa",
      mutedForeground: "#544e70",
      primary: "#6d28d9",
      primaryHover: "#5b21b6",
      primaryForeground: "#ffffff",
      brandText: "#5b21b6",
      accent: "#ede9fe",
      accentForeground: "#4c1d95",
      border: "rgba(24, 18, 46, 0.10)",
      glassTint: "255 255 255",
      glassBorder: "rgba(24, 18, 46, 0.10)",
    },
  },
  {
    id: "arena-coral",
    name: "Arena y Coral",
    description: "Superficie neutra rosada con acento coral directo",
    swatchDark: "#fb7185",
    swatchLight: "#be123c",
    dark: {
      background: "#110c0c",
      foreground: "#f9f1f2",
      card: "#1b1313",
      surfaceElevated: "#261b1b",
      secondary: "#23191a",
      secondaryForeground: "#f1e4e5",
      muted: "#1e1516",
      mutedForeground: "#b29c9f",
      primary: "#fb7185",
      primaryHover: "#fda4af",
      primaryForeground: "#090c10",
      brandText: "#fda4af",
      accent: "#36181f",
      accentForeground: "#fecdd3",
      border: "rgba(254, 226, 230, 0.10)",
      glassTint: "28 20 20",
      glassBorder: "rgba(254, 226, 230, 0.11)",
    },
    light: {
      background: "#fbf7f5",
      foreground: "#221315",
      card: "#ffffff",
      surfaceElevated: "#f4ece9",
      secondary: "#f4ece9",
      secondaryForeground: "#382024",
      muted: "#f6efec",
      mutedForeground: "#664d51",
      primary: "#be123c",
      primaryHover: "#9f1239",
      primaryForeground: "#ffffff",
      brandText: "#9f1239",
      accent: "#ffe4e6",
      accentForeground: "#881337",
      border: "rgba(42, 18, 20, 0.10)",
      glassTint: "255 253 252",
      glassBorder: "rgba(42, 18, 20, 0.10)",
    },
  },
  {
    id: "monocromo",
    name: "Monocromo Tinta",
    description: "Escala pura de grafito, papel y tinta sin color extra",
    swatchDark: "#f4f4f5",
    swatchLight: "#18181b",
    dark: {
      background: "#0a0a0b",
      foreground: "#f4f4f5",
      card: "#141416",
      surfaceElevated: "#1e1e22",
      secondary: "#1c1c20",
      secondaryForeground: "#e4e4e7",
      muted: "#18181b",
      mutedForeground: "#a1a1aa",
      primary: "#f4f4f5",
      primaryHover: "#ffffff",
      primaryForeground: "#090c10",
      brandText: "#f4f4f5",
      accent: "#27272a",
      accentForeground: "#fafafa",
      border: "rgba(255, 255, 255, 0.10)",
      glassTint: "20 20 23",
      glassBorder: "rgba(255, 255, 255, 0.12)",
    },
    light: {
      background: "#fafafa",
      foreground: "#111113",
      card: "#ffffff",
      surfaceElevated: "#f1f1f3",
      secondary: "#f1f1f3",
      secondaryForeground: "#27272a",
      muted: "#f4f4f5",
      mutedForeground: "#52525b",
      primary: "#18181b",
      primaryHover: "#27272a",
      primaryForeground: "#ffffff",
      brandText: "#18181b",
      accent: "#e4e4e7",
      accentForeground: "#18181b",
      border: "rgba(17, 17, 19, 0.10)",
      glassTint: "255 255 255",
      glassBorder: "rgba(17, 17, 19, 0.10)",
    },
  },
];

export function deriveCustomThemeTokens(
  customHex: string,
  mode: ThemeMode
): PresetModePalette {
  const safeHex = isValidHexColor(customHex) ? customHex : DEFAULT_CUSTOM_ACCENT;
  const [r, g, b] = hexToRgb(safeHex);
  const [h, s] = rgbToHsl(r, g, b);
  const lowSat = clamp(s * 0.22, 0.04, 0.14);

  const { fill: primary, foreground: primaryForeground } =
    ensureAccessibleButtonFill(safeHex);

  const [pr, pg, pb] = hexToRgb(primary);
  const [ph, ps, pl] = rgbToHsl(pr, pg, pb);
  const [hoverR, hoverG, hoverB] = hslToRgb(
    ph,
    ps,
    mode === "dark" ? clamp(pl + 0.08, 0.18, 0.92) : clamp(pl - 0.08, 0.12, 0.82)
  );
  const primaryHover = rgbToHex(hoverR, hoverG, hoverB);

  if (mode === "dark") {
    const [bgR, bgG, bgB] = hslToRgb(h, lowSat, 0.045);
    const [cardR, cardG, cardB] = hslToRgb(h, lowSat, 0.075);
    const [elevR, elevG, elevB] = hslToRgb(h, lowSat, 0.11);
    const [secR, secG, secB] = hslToRgb(h, lowSat, 0.10);
    const [mutR, mutG, mutB] = hslToRgb(h, lowSat, 0.09);
    const [accR, accG, accB] = hslToRgb(h, clamp(s * 0.45, 0.15, 0.5), 0.15);
    const [accFgR, accFgG, accFgB] = hslToRgb(h, clamp(s * 0.65, 0.2, 0.8), 0.88);
    const [tintR, tintG, tintB] = hslToRgb(h, lowSat, 0.08);

    const background = rgbToHex(bgR, bgG, bgB);
    const card = rgbToHex(cardR, cardG, cardB);
    const brandText = ensureReadableAccentText(safeHex, card, "dark");

    return {
      background,
      foreground: "#f2f4f7",
      card,
      surfaceElevated: rgbToHex(elevR, elevG, elevB),
      secondary: rgbToHex(secR, secG, secB),
      secondaryForeground: "#e5e7eb",
      muted: rgbToHex(mutR, mutG, mutB),
      mutedForeground: "#9ca3af",
      primary,
      primaryHover,
      primaryForeground,
      brandText,
      accent: rgbToHex(accR, accG, accB),
      accentForeground: rgbToHex(accFgR, accFgG, accFgB),
      border: "rgba(241, 245, 249, 0.10)",
      glassTint: `${tintR} ${tintG} ${tintB}`,
      glassBorder: "rgba(241, 245, 249, 0.12)",
    };
  }

  const [bgR, bgG, bgB] = hslToRgb(h, lowSat, 0.975);
  const [elevR, elevG, elevB] = hslToRgb(h, lowSat, 0.94);
  const [mutR, mutG, mutB] = hslToRgb(h, lowSat, 0.95);
  const [accR, accG, accB] = hslToRgb(h, clamp(s * 0.6, 0.2, 0.7), 0.92);
  const [accFgR, accFgG, accFgB] = hslToRgb(h, clamp(s * 0.7, 0.25, 0.85), 0.24);

  const background = rgbToHex(bgR, bgG, bgB);
  const card = "#ffffff";
  const brandText = ensureReadableAccentText(safeHex, card, "light");

  return {
    background,
    foreground: "#111827",
    card,
    surfaceElevated: rgbToHex(elevR, elevG, elevB),
    secondary: rgbToHex(elevR, elevG, elevB),
    secondaryForeground: "#1f2937",
    muted: rgbToHex(mutR, mutG, mutB),
    mutedForeground: "#4b5563",
    primary,
    primaryHover,
    primaryForeground,
    brandText,
    accent: rgbToHex(accR, accG, accB),
    accentForeground: rgbToHex(accFgR, accFgG, accFgB),
    border: "rgba(15, 23, 42, 0.10)",
    glassTint: "255 255 255",
    glassBorder: "rgba(15, 23, 42, 0.10)",
  };
}

export function resolvePaletteTokens(
  paletteId: PalettePresetId,
  customAccent: string,
  mode: ThemeMode
): PresetModePalette {
  if (paletteId === "custom") {
    return deriveCustomThemeTokens(customAccent, mode);
  }
  const preset =
    COLOR_PRESETS.find((item) => item.id === paletteId) ?? COLOR_PRESETS[0];
  return mode === "dark" ? preset.dark : preset.light;
}

export function computeThemeCssVars(
  paletteId: PalettePresetId,
  customAccent: string,
  mode: ThemeMode
): Record<string, string> {
  const tokens = resolvePaletteTokens(paletteId, customAccent, mode);

  return {
    "--background": tokens.background,
    "--foreground": tokens.foreground,
    "--card": tokens.card,
    "--card-foreground": tokens.foreground,
    "--popover": tokens.card,
    "--popover-foreground": tokens.foreground,
    "--surface-elevated": tokens.surfaceElevated,
    "--primary": tokens.primary,
    "--primary-hover": tokens.primaryHover,
    "--primary-foreground": tokens.primaryForeground,
    "--brand-text": tokens.brandText,
    "--secondary": tokens.secondary,
    "--secondary-foreground": tokens.secondaryForeground,
    "--muted": tokens.muted,
    "--muted-foreground": tokens.mutedForeground,
    "--accent": tokens.accent,
    "--accent-foreground": tokens.accentForeground,
    "--brand-accent-soft": `color-mix(in srgb, ${tokens.primary} ${mode === "dark" ? "16%" : "12%"}, transparent)`,
    "--border": tokens.border,
    "--input": tokens.border,
    "--ring": tokens.primary,
    "--glass-tint": tokens.glassTint,
    "--glass-border": tokens.glassBorder,
    "--glass-opacity": mode === "dark" ? "0.72" : "0.82",
    "--glass-blur": "20px",
  };
}

export function getThemeContrastSummary(
  paletteId: PalettePresetId,
  customAccent: string,
  mode: ThemeMode
): {
  buttonRatio: number;
  textRatio: number;
  grade: "AAA" | "AA";
} {
  const tokens = resolvePaletteTokens(paletteId, customAccent, mode);
  const buttonRatio = getContrastRatio(tokens.primary, tokens.primaryForeground);
  const textRatio = getContrastRatio(tokens.brandText, tokens.card);
  const minRatio = Math.min(buttonRatio, textRatio);
  return {
    buttonRatio: Math.round(buttonRatio * 10) / 10,
    textRatio: Math.round(textRatio * 10) / 10,
    grade: minRatio >= 7 ? "AAA" : "AA",
  };
}

/**
 * Script inline mínimo para prevenir FOUC (Flash Of Unstyled Content) antes del primer paint.
 * Aplica la clase .dark, <meta name="color-scheme"> y el color de fondo/primer plano del preset guardado.
 */
export function getInlineInitScript(): string {
  const presetBootMap: Record<
    string,
    { darkBg: string; darkFg: string; lightBg: string; lightFg: string }
  > = {};
  for (const preset of COLOR_PRESETS) {
    presetBootMap[preset.id] = {
      darkBg: preset.dark.background,
      darkFg: preset.dark.foreground,
      lightBg: preset.light.background,
      lightFg: preset.light.foreground,
    };
  }

  return `(function(){try{var t=localStorage.getItem("adrev_theme_v2");var m=t==="dark"||t==="light"?t:"light";var r=document.documentElement;if(m==="dark")r.classList.add("dark");else r.classList.remove("dark");var meta=document.querySelector('meta[name="color-scheme"]');if(meta)meta.setAttribute("content",m);var p=localStorage.getItem("adrev_palette_v2")||"${DEFAULT_PALETTE_ID}";var map=${JSON.stringify(presetBootMap)};var entry=map[p];if(entry){r.style.setProperty("--background",m==="dark"?entry.darkBg:entry.lightBg);r.style.setProperty("--foreground",m==="dark"?entry.darkFg:entry.lightFg);}}catch(e){}})();`;
}

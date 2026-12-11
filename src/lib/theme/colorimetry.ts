export type SurfaceDirection =
  | "contraste-bloques"
  | "carbon-mate"
  | "piedra-tecnica";

export type AccentPresetId =
  | "bermellon"
  | "cobalto"
  | "ambar"
  | "esmeralda"
  | "monocromo"
  | "custom";

export interface SurfaceDirectionOption {
  id: SurfaceDirection;
  code: "C" | "A" | "B";
  name: string;
  description: string;
  previewLeft: string;
  previewRight: string;
}

export interface AccentPresetOption {
  id: Exclude<AccentPresetId, "custom">;
  name: string;
  hex: string;
}

export const DEFAULT_SURFACE_DIRECTION: SurfaceDirection = "contraste-bloques";
export const DEFAULT_ACCENT_ID: AccentPresetId = "bermellon";
export const DEFAULT_CUSTOM_ACCENT = "#e03116";

export const SURFACE_DIRECTIONS: SurfaceDirectionOption[] = [
  {
    id: "contraste-bloques",
    code: "C",
    name: "Contraste por bloques",
    description: "Alterna bandas Carbón mate y Piedra cálido",
    previewLeft: "#121315",
    previewRight: "#e8e4dc",
  },
  {
    id: "carbon-mate",
    code: "A",
    name: "Carbón arquitectónico",
    description: "Superficie oscura mate uniforme con trazos hueso",
    previewLeft: "#121315",
    previewRight: "#181a1e",
  },
  {
    id: "piedra-tecnica",
    code: "B",
    name: "Piedra y cemento",
    description: "Tono mineral medio con tinta grafito de alto contraste",
    previewLeft: "#e5e2da",
    previewRight: "#efede7",
  },
];

export const ACCENT_PRESETS: AccentPresetOption[] = [
  { id: "bermellon", name: "Bermellón ADREV", hex: "#e03116" },
  { id: "cobalto", name: "Cobalto técnico", hex: "#1d4ed8" },
  { id: "ambar", name: "Ámbar industrial", hex: "#d97706" },
  { id: "esmeralda", name: "Esmeralda seco", hex: "#059669" },
  { id: "monocromo", name: "Tinta pura", hex: "#141413" },
];

const HEX_COLOR_REGEX = /^#[0-9a-fA-F]{6}$/;

export function isValidHexColor(value: string): boolean {
  return HEX_COLOR_REGEX.test(value);
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function hexToRgb(hex: string): [number, number, number] {
  const clean = isValidHexColor(hex) ? hex.slice(1) : "e03116";
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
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
  return (Math.max(lum1, lum2) + 0.05) / (Math.min(lum1, lum2) + 0.05);
}

export function getContrastForeground(bgHex: string): "#121315" | "#ffffff" {
  const contrastDark = getContrastRatio(bgHex, "#121315");
  const contrastLight = getContrastRatio(bgHex, "#ffffff");
  return contrastDark >= contrastLight ? "#121315" : "#ffffff";
}

export function ensureReadableAccentOnSurface(
  accentHex: string,
  surfaceHex: string,
  isDarkSurface: boolean
): string {
  const base = isValidHexColor(accentHex) ? accentHex : DEFAULT_CUSTOM_ACCENT;
  if (getContrastRatio(base, surfaceHex) >= 4.7) {
    return base;
  }

  const [r, g, b] = hexToRgb(base);
  const [h, s, l] = rgbToHsl(r, g, b);

  for (let step = 1; step <= 30; step += 1) {
    const nextL = isDarkSurface
      ? clamp(l + step * 0.024, 0.28, 0.94)
      : clamp(l - step * 0.024, 0.12, 0.7);
    const [nr, ng, nb] = hslToRgb(h, clamp(s, 0.06, 0.94), nextL);
    const candidate = rgbToHex(nr, ng, nb);
    if (getContrastRatio(candidate, surfaceHex) >= 4.7) {
      return candidate;
    }
  }

  return isDarkSurface ? "#efede7" : "#141413";
}

export function resolveAccentHex(
  accentId: AccentPresetId,
  customHex: string,
  direction: SurfaceDirection
): string {
  if (accentId === "custom") {
    return isValidHexColor(customHex) ? customHex : DEFAULT_CUSTOM_ACCENT;
  }
  if (accentId === "monocromo") {
    return direction === "carbon-mate" ? "#efede7" : "#141413";
  }
  const found = ACCENT_PRESETS.find((item) => item.id === accentId);
  return found ? found.hex : DEFAULT_CUSTOM_ACCENT;
}

export function computeArchitecturalCssVars(
  direction: SurfaceDirection,
  accentId: AccentPresetId,
  customHex: string
): Record<string, string> {
  const rawAccent = resolveAccentHex(accentId, customHex, direction);
  const textOnStone =
    accentId === "monocromo"
      ? "#141413"
      : ensureReadableAccentOnSurface(rawAccent, "#e8e4dc", false);
  const textOnCarbon =
    accentId === "monocromo"
      ? "#efede7"
      : ensureReadableAccentOnSurface(rawAccent, "#121315", true);

  const dotOnStone = accentId === "monocromo" ? "#141413" : rawAccent;
  const dotOnCarbon = accentId === "monocromo" ? "#efede7" : rawAccent;

  const isGlobalCarbon = direction === "carbon-mate";

  if (isGlobalCarbon) {
    return {
      "--background": "#121315",
      "--foreground": "#efede7",
      "--card": "#17191d",
      "--card-foreground": "#efede7",
      "--popover": "#17191d",
      "--popover-foreground": "#efede7",
      "--surface-elevated": "#1f2228",
      "--primary": "#efede7",
      "--primary-hover": "#ffffff",
      "--primary-foreground": "#121315",
      "--brand-accent": dotOnCarbon,
      "--brand-accent-on-stone": dotOnStone,
      "--brand-accent-on-carbon": dotOnCarbon,
      "--brand-text": textOnCarbon,
      "--brand-text-on-stone": textOnStone,
      "--brand-text-on-carbon": textOnCarbon,
      "--brand-accent-soft": `color-mix(in srgb, ${dotOnCarbon} 16%, transparent)`,
      "--secondary": "#1c1f24",
      "--secondary-foreground": "#e4e2dc",
      "--muted": "#191b20",
      "--muted-foreground": "#a09e96",
      "--accent": "#202329",
      "--accent-foreground": "#efede7",
      "--border": "rgba(239, 237, 231, 0.13)",
      "--input": "rgba(239, 237, 231, 0.16)",
      "--ring": dotOnCarbon,
      "--glass-tint": "20 22 25",
      "--glass-border": "rgba(239, 237, 231, 0.14)",
    };
  }

  // Base Stone tokens (usados globalmente en piedra-tecnica y como base de contraste-bloques)
  return {
    "--background": "#e6e3da",
    "--foreground": "#141413",
    "--card": "#efede6",
    "--card-foreground": "#141413",
    "--popover": "#f5f3ec",
    "--popover-foreground": "#141413",
    "--surface-elevated": "#f8f6f0",
    "--primary": "#141413",
    "--primary-hover": "#2a2a28",
    "--primary-foreground": "#f8f6f0",
    "--brand-accent": dotOnStone,
    "--brand-accent-on-stone": dotOnStone,
    "--brand-accent-on-carbon": dotOnCarbon,
    "--brand-text": textOnStone,
    "--brand-text-on-stone": textOnStone,
    "--brand-text-on-carbon": textOnCarbon,
    "--brand-accent-soft": `color-mix(in srgb, ${dotOnStone} 12%, transparent)`,
    "--secondary": "#dcd8ce",
    "--secondary-foreground": "#1e1e1c",
    "--muted": "#dfdcd2",
    "--muted-foreground": "#55534d",
    "--accent": "#dcd8ce",
    "--accent-foreground": "#141413",
    "--border": "rgba(20, 20, 19, 0.14)",
    "--input": "rgba(20, 20, 19, 0.18)",
    "--ring": dotOnStone,
    "--glass-tint": "239 237 230",
    "--glass-border": "rgba(20, 20, 19, 0.14)",
  };
}

export function getDirectionContrastSummary(
  direction: SurfaceDirection,
  accentId: AccentPresetId,
  customHex: string
): {
  ratio: number;
  grade: "AAA" | "AA";
} {
  const vars = computeArchitecturalCssVars(direction, accentId, customHex);
  const stoneRatio = getContrastRatio(
    vars["--brand-text-on-stone"],
    "#e6e3da"
  );
  const carbonRatio = getContrastRatio(
    vars["--brand-text-on-carbon"],
    "#121315"
  );
  const effective =
    direction === "carbon-mate"
      ? carbonRatio
      : direction === "piedra-tecnica"
        ? stoneRatio
        : Math.min(stoneRatio, carbonRatio);

  return {
    ratio: Math.round(effective * 10) / 10,
    grade: effective >= 7 ? "AAA" : "AA",
  };
}

export function getInlineInitScript(storagePrefix = "adrev_v3"): string {
  return `(function(){try{var d=localStorage.getItem("${storagePrefix}_direction")||"contraste-bloques";if(d!=="contraste-bloques"&&d!=="carbon-mate"&&d!=="piedra-tecnica")d="contraste-bloques";var r=document.documentElement;r.setAttribute("data-direction",d);if(d==="carbon-mate")r.classList.add("dark");else r.classList.remove("dark");var m=document.querySelector('meta[name="color-scheme"]');if(m)m.setAttribute("content",d==="carbon-mate"?"dark":"light");}catch(e){}})();`;
}

"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import type {
  AccentPresetId,
  Currency,
  SurfaceDirection,
  ThemeMode,
} from "@/types/agency";
import {
  ACCENT_PRESETS,
  computeArchitecturalCssVars,
  DEFAULT_ACCENT_ID,
  DEFAULT_CUSTOM_ACCENT,
  DEFAULT_SURFACE_DIRECTION,
  isValidHexColor,
  SURFACE_DIRECTIONS,
} from "@/lib/theme/colorimetry";

const STORAGE_KEYS = {
  direction: "adrev_v3_direction",
  accent: "adrev_v3_accent",
  customAccent: "adrev_v3_custom",
  currency: "adrev_currency",
} as const;

const PREFS_EVENT = "adrev-prefs-changed";

interface StoredPreferences {
  direction: SurfaceDirection;
  accentId: AccentPresetId;
  customAccent: string;
  currency: Currency;
}

const SERVER_SNAPSHOT: StoredPreferences = {
  direction: DEFAULT_SURFACE_DIRECTION,
  accentId: DEFAULT_ACCENT_ID,
  customAccent: DEFAULT_CUSTOM_ACCENT,
  currency: "ARS",
};

const VALID_DIRECTIONS = new Set<string>(SURFACE_DIRECTIONS.map((d) => d.id));
const VALID_ACCENTS = new Set<string>([
  ...ACCENT_PRESETS.map((a) => a.id),
  "custom",
]);

let cachedKey = "";
let cachedSnapshot: StoredPreferences = SERVER_SNAPSHOT;

function readPreferencesFromStorage(): StoredPreferences {
  if (typeof window === "undefined") {
    return SERVER_SNAPSHOT;
  }

  try {
    const rawDirection = localStorage.getItem(STORAGE_KEYS.direction);
    const rawAccent = localStorage.getItem(STORAGE_KEYS.accent);
    const rawCustom = localStorage.getItem(STORAGE_KEYS.customAccent);
    const rawCurrency = localStorage.getItem(STORAGE_KEYS.currency);

    const direction: SurfaceDirection =
      rawDirection && VALID_DIRECTIONS.has(rawDirection)
        ? (rawDirection as SurfaceDirection)
        : DEFAULT_SURFACE_DIRECTION;
    const accentId: AccentPresetId =
      rawAccent && VALID_ACCENTS.has(rawAccent)
        ? (rawAccent as AccentPresetId)
        : DEFAULT_ACCENT_ID;
    const customAccent =
      rawCustom && isValidHexColor(rawCustom)
        ? rawCustom
        : DEFAULT_CUSTOM_ACCENT;
    const currency: Currency = rawCurrency === "USD" ? "USD" : "ARS";

    const nextKey = `${direction}|${accentId}|${customAccent}|${currency}`;
    if (nextKey === cachedKey) {
      return cachedSnapshot;
    }

    cachedKey = nextKey;
    cachedSnapshot = { direction, accentId, customAccent, currency };
    return cachedSnapshot;
  } catch {
    return SERVER_SNAPSHOT;
  }
}

function subscribePreferences(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handleChange = () => callback();
  window.addEventListener(PREFS_EVENT, handleChange);
  window.addEventListener("storage", handleChange);

  return () => {
    window.removeEventListener(PREFS_EVENT, handleChange);
    window.removeEventListener("storage", handleChange);
  };
}

function persistPreference(key: string, value: string): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, value);
    window.dispatchEvent(new Event(PREFS_EVENT));
  } catch {
    // Ignorar errores de almacenamiento si el navegador restringe localStorage
  }
}

interface AppContextType {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (next: ThemeMode) => void;
  direction: SurfaceDirection;
  setDirection: (next: SurfaceDirection) => void;
  accentId: AccentPresetId;
  setAccentId: (next: AccentPresetId) => void;
  customAccent: string;
  setCustomAccent: (hex: string) => void;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  formatPrice: (ars: number, usd: number) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const prefs = useSyncExternalStore(
    subscribePreferences,
    readPreferencesFromStorage,
    () => SERVER_SNAPSHOT
  );

  const theme: ThemeMode = prefs.direction === "carbon-mate" ? "dark" : "light";

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-direction", prefs.direction);

    if (prefs.direction === "carbon-mate") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute(
        "content",
        prefs.direction === "carbon-mate" ? "dark" : "light"
      );
    }

    const vars = computeArchitecturalCssVars(
      prefs.direction,
      prefs.accentId,
      prefs.customAccent
    );
    for (const [key, val] of Object.entries(vars)) {
      root.style.setProperty(key, val);
    }
  }, [prefs.direction, prefs.accentId, prefs.customAccent]);

  const value = useMemo<AppContextType>(() => {
    const setDirection = (next: SurfaceDirection) => {
      persistPreference(STORAGE_KEYS.direction, next);
    };

    const setTheme = (next: ThemeMode) => {
      setDirection(next === "dark" ? "carbon-mate" : "piedra-tecnica");
    };

    const toggleTheme = () => {
      setDirection(
        prefs.direction === "carbon-mate" ? "piedra-tecnica" : "carbon-mate"
      );
    };

    const setAccentId = (next: AccentPresetId) => {
      persistPreference(STORAGE_KEYS.accent, next);
    };

    const setCustomAccent = (hex: string) => {
      if (!isValidHexColor(hex)) return;
      try {
        localStorage.setItem(STORAGE_KEYS.customAccent, hex);
        localStorage.setItem(STORAGE_KEYS.accent, "custom");
        window.dispatchEvent(new Event(PREFS_EVENT));
      } catch {
        // Ignorar errores si el almacenamiento está bloqueado
      }
    };

    const setCurrency = (next: Currency) => {
      persistPreference(STORAGE_KEYS.currency, next);
    };

    const formatPrice = (ars: number, usd: number) => {
      if (prefs.currency === "ARS") {
        return `$${ars.toLocaleString("es-AR")} ARS`;
      }
      return `USD $${usd.toLocaleString("en-US")}`;
    };

    return {
      theme,
      toggleTheme,
      setTheme,
      direction: prefs.direction,
      setDirection,
      accentId: prefs.accentId,
      setAccentId,
      customAccent: prefs.customAccent,
      setCustomAccent,
      currency: prefs.currency,
      setCurrency,
      formatPrice,
    };
  }, [prefs, theme]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp debe usarse dentro de un AppProvider");
  }
  return context;
}

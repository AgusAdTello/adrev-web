"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import type { Currency, PalettePresetId, ThemeMode } from "@/types/agency";
import {
  COLOR_PRESETS,
  DEFAULT_CUSTOM_ACCENT,
  DEFAULT_PALETTE_ID,
  computeThemeCssVars,
  isValidHexColor,
} from "@/lib/theme/colorimetry";

const STORAGE_KEYS = {
  theme: "adrev_theme_v2",
  palette: "adrev_palette_v2",
  customAccent: "adrev_custom_accent_v2",
  currency: "adrev_currency",
} as const;

const PREFS_EVENT = "adrev-prefs-changed";

interface StoredPreferences {
  theme: ThemeMode;
  paletteId: PalettePresetId;
  customAccent: string;
  currency: Currency;
}

const SERVER_SNAPSHOT: StoredPreferences = {
  theme: "light",
  paletteId: DEFAULT_PALETTE_ID,
  customAccent: DEFAULT_CUSTOM_ACCENT,
  currency: "ARS",
};

const VALID_PRESETS = new Set<string>([
  ...COLOR_PRESETS.map((p) => p.id),
  "custom",
]);

let cachedKey = "";
let cachedSnapshot: StoredPreferences = SERVER_SNAPSHOT;

function readPreferencesFromStorage(): StoredPreferences {
  if (typeof window === "undefined") {
    return SERVER_SNAPSHOT;
  }

  try {
    const rawTheme = localStorage.getItem(STORAGE_KEYS.theme);
    const rawPalette = localStorage.getItem(STORAGE_KEYS.palette);
    const rawCustom = localStorage.getItem(STORAGE_KEYS.customAccent);
    const rawCurrency = localStorage.getItem(STORAGE_KEYS.currency);

    const theme: ThemeMode = rawTheme === "dark" ? "dark" : "light";
    const paletteId: PalettePresetId =
      rawPalette && VALID_PRESETS.has(rawPalette)
        ? (rawPalette as PalettePresetId)
        : DEFAULT_PALETTE_ID;
    const customAccent =
      rawCustom && isValidHexColor(rawCustom)
        ? rawCustom
        : DEFAULT_CUSTOM_ACCENT;
    const currency: Currency = rawCurrency === "USD" ? "USD" : "ARS";

    const nextKey = `${theme}|${paletteId}|${customAccent}|${currency}`;
    if (nextKey === cachedKey) {
      return cachedSnapshot;
    }

    cachedKey = nextKey;
    cachedSnapshot = { theme, paletteId, customAccent, currency };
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
  paletteId: PalettePresetId;
  setPaletteId: (next: PalettePresetId) => void;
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

  useEffect(() => {
    const root = document.documentElement;
    if (prefs.theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute("content", prefs.theme);
    }

    const vars = computeThemeCssVars(
      prefs.paletteId,
      prefs.customAccent,
      prefs.theme
    );
    for (const [key, val] of Object.entries(vars)) {
      root.style.setProperty(key, val);
    }
  }, [prefs.theme, prefs.paletteId, prefs.customAccent]);

  const value = useMemo<AppContextType>(() => {
    const setTheme = (next: ThemeMode) => {
      persistPreference(STORAGE_KEYS.theme, next);
    };

    const toggleTheme = () => {
      setTheme(prefs.theme === "dark" ? "light" : "dark");
    };

    const setPaletteId = (next: PalettePresetId) => {
      persistPreference(STORAGE_KEYS.palette, next);
    };

    const setCustomAccent = (hex: string) => {
      if (!isValidHexColor(hex)) return;
      try {
        localStorage.setItem(STORAGE_KEYS.customAccent, hex);
        localStorage.setItem(STORAGE_KEYS.palette, "custom");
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
      theme: prefs.theme,
      toggleTheme,
      setTheme,
      paletteId: prefs.paletteId,
      setPaletteId,
      customAccent: prefs.customAccent,
      setCustomAccent,
      currency: prefs.currency,
      setCurrency,
      formatPrice,
    };
  }, [prefs]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp debe usarse dentro de un AppProvider");
  }
  return context;
}

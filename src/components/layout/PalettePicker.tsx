"use client";

import { useState } from "react";
import { Check, Palette, RotateCcw } from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  COLOR_PRESETS,
  DEFAULT_PALETTE_ID,
  getThemeContrastSummary,
  isValidHexColor,
} from "@/lib/theme/colorimetry";

export function PalettePicker() {
  const {
    theme,
    paletteId,
    setPaletteId,
    customAccent,
    setCustomAccent,
  } = useApp();

  const [hexDraft, setHexDraft] = useState(customAccent);

  const contrast = getThemeContrastSummary(paletteId, customAccent, theme);
  const activePreset = COLOR_PRESETS.find((p) => p.id === paletteId);
  const activeSwatch =
    paletteId === "custom"
      ? customAccent
      : activePreset
        ? theme === "dark"
          ? activePreset.swatchDark
          : activePreset.swatchLight
        : COLOR_PRESETS[0].swatchDark;

  const handleHexInput = (raw: string) => {
    const normalized = raw.startsWith("#") ? raw : `#${raw}`;
    setHexDraft(normalized.slice(0, 7));
    if (isValidHexColor(normalized)) {
      setCustomAccent(normalized);
    }
  };

  return (
    <div className="relative">
      <button
        type="button"
        popoverTarget="palette-popover"
        aria-label="Cambiar colorimetría del sitio"
        title="Colorimetría"
        className="inline-flex h-11 min-w-11 sm:h-9 sm:min-w-0 sm:px-3 items-center justify-center gap-2 rounded-full border border-border bg-card/70 hover:bg-surface-elevated text-xs font-medium text-foreground transition-colors cursor-pointer"
      >
        <span
          className="h-3.5 w-3.5 rounded-full border border-foreground/20 shrink-0"
          style={{ backgroundColor: activeSwatch }}
          aria-hidden="true"
        />
        <Palette className="h-4 w-4 text-muted-foreground sm:hidden" strokeWidth={1.5} />
        <span className="hidden lg:inline">Tema</span>
      </button>

      <div
        id="palette-popover"
        popover="auto"
        aria-label="Selector de paleta y color de acento"
        className="palette-popover glass-surface rounded-[22px] p-4 w-[304px] text-foreground shadow-2xl"
      >
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-border">
          <div>
            <p className="text-sm font-semibold text-foreground">
              Paleta y acento
            </p>
            <p className="text-xs text-muted-foreground">
              Contraste automático en claro y oscuro
            </p>
          </div>
          <span className="rounded-full bg-brand-accent-soft px-2.5 py-1 font-mono text-[11px] font-medium tabular-nums text-brand-text">
            {contrast.grade} {contrast.buttonRatio}:1
          </span>
        </div>

        <div className="mt-3 space-y-1.5">
          {COLOR_PRESETS.map((preset) => {
            const selected = paletteId === preset.id;
            const dotColor =
              theme === "dark" ? preset.swatchDark : preset.swatchLight;
            const bgColor =
              theme === "dark"
                ? preset.dark.background
                : preset.light.background;

            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setPaletteId(preset.id)}
                aria-pressed={selected}
                className={`w-full min-h-11 flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors cursor-pointer ${
                  selected
                    ? "bg-brand-accent-soft text-foreground border border-primary/40"
                    : "hover:bg-surface-elevated/80 text-foreground border border-transparent"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border"
                    style={{ backgroundColor: bgColor }}
                    aria-hidden="true"
                  >
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: dotColor }}
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold truncate">
                      {preset.name}
                    </p>
                    <p className="text-[11px] text-muted-foreground truncate">
                      {preset.description}
                    </p>
                  </div>
                </div>

                {selected ? (
                  <Check
                    className="h-4 w-4 text-brand-text shrink-0"
                    strokeWidth={1.75}
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="mt-3 pt-3 border-t border-border space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="custom-brand-color"
              className="text-xs font-medium text-foreground"
            >
              Color propio de tu marca
            </label>
            {paletteId === "custom" ? (
              <button
                type="button"
                onClick={() => setPaletteId(DEFAULT_PALETTE_ID)}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" strokeWidth={1.5} />
                Restablecer
              </button>
            ) : null}
          </div>

          <div className="flex items-center gap-2">
            <input
              id="custom-brand-color"
              type="color"
              value={isValidHexColor(customAccent) ? customAccent : "#38bdf8"}
              onChange={(e) => {
                setHexDraft(e.target.value);
                setCustomAccent(e.target.value);
              }}
              aria-label="Elegir color personalizado"
              className="h-10 w-12 shrink-0 cursor-pointer rounded-xl border border-border bg-card p-1"
            />
            <input
              type="text"
              value={paletteId === "custom" ? hexDraft : customAccent}
              onChange={(e) => handleHexInput(e.target.value)}
              placeholder="#38bdf8"
              maxLength={7}
              aria-label="Código hexadecimal del color de marca"
              className="h-10 w-full rounded-xl border border-border bg-background px-3 font-mono text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

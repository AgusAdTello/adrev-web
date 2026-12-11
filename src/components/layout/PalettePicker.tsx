"use client";

import { useState } from "react";
import { Check, Palette, RotateCcw } from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  ACCENT_PRESETS,
  DEFAULT_ACCENT_ID,
  DEFAULT_CUSTOM_ACCENT,
  DEFAULT_SURFACE_DIRECTION,
  getDirectionContrastSummary,
  isValidHexColor,
  resolveAccentHex,
  SURFACE_DIRECTIONS,
} from "@/lib/theme/colorimetry";

export function PalettePicker() {
  const {
    direction,
    setDirection,
    accentId,
    setAccentId,
    customAccent,
    setCustomAccent,
  } = useApp();

  const [hexDraft, setHexDraft] = useState<string | null>(null);

  const contrast = getDirectionContrastSummary(
    direction,
    accentId,
    customAccent
  );
  const activeAccentHex = resolveAccentHex(accentId, customAccent, direction);
  const activeDirectionCode =
    SURFACE_DIRECTIONS.find((d) => d.id === direction)?.code ?? "C";
  const displayedHex = hexDraft ?? customAccent;

  const handleHexInput = (raw: string) => {
    const normalized = raw.startsWith("#") ? raw : `#${raw}`;
    setHexDraft(normalized.slice(0, 7));
    if (isValidHexColor(normalized)) {
      setCustomAccent(normalized.toLowerCase());
      setHexDraft(null);
    }
  };

  const handleReset = () => {
    setDirection(DEFAULT_SURFACE_DIRECTION);
    setCustomAccent(DEFAULT_CUSTOM_ACCENT);
    setAccentId(DEFAULT_ACCENT_ID);
    setHexDraft(null);
  };

  return (
    <div className="relative">
      <button
        type="button"
        popoverTarget="palette-popover"
        aria-label="Personalizar superficie y acento"
        title="Superficie (C/A/B) y color de acento"
        className="inline-flex h-10 min-w-10 sm:h-9 sm:min-w-0 sm:px-2.5 items-center justify-center gap-2 border border-border bg-card/85 hover:bg-surface-elevated text-xs font-medium text-foreground transition-colors cursor-pointer"
      >
        <span
          className="h-2.5 w-2.5 shrink-0 border border-black/20"
          style={{ backgroundColor: activeAccentHex }}
          aria-hidden="true"
        />
        <Palette className="h-3.5 w-3.5 text-muted-foreground" strokeWidth={1.6} />
        <span className="hidden lg:inline font-mono text-[11px] uppercase tracking-wider">
          Estilo · {activeDirectionCode}
        </span>
      </button>

      <div
        id="palette-popover"
        popover="auto"
        aria-label="Selector de arquitectura visual y acento"
        className="palette-popover glass-floating p-4 w-[min(92vw,340px)] text-foreground space-y-4"
      >
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Superficie y acento
            </p>
            <p className="text-[11px] text-muted-foreground">
              El punto del logo y los trazos se adaptan en vivo.
            </p>
          </div>
          <span className="font-mono text-[10px] px-2 py-0.5 border border-border bg-surface-elevated text-foreground tabular-nums">
            WCAG {contrast.grade} · {contrast.ratio}:1
          </span>
        </div>

        <div className="space-y-1.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Dirección de fondo
          </p>
          <div className="divide-y divide-border border border-border">
            {SURFACE_DIRECTIONS.map((opt) => {
              const selected = direction === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDirection(opt.id)}
                  aria-pressed={selected}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 text-left transition-colors cursor-pointer ${
                    selected
                      ? "bg-surface-elevated"
                      : "bg-card hover:bg-surface-elevated/60"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      aria-hidden="true"
                      className="flex h-5 w-7 shrink-0 overflow-hidden border border-border"
                    >
                      <span
                        className="w-1/2 h-full"
                        style={{ backgroundColor: opt.previewLeft }}
                      />
                      <span
                        className="w-1/2 h-full"
                        style={{ backgroundColor: opt.previewRight }}
                      />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-foreground truncate">
                        {opt.code} · {opt.name}
                      </p>
                      <p className="text-[11px] text-muted-foreground truncate">
                        {opt.description}
                      </p>
                    </div>
                  </div>
                  {selected ? (
                    <Check
                      className="w-3.5 h-3.5 shrink-0 text-brand-accent"
                      strokeWidth={2}
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Acento de marca (a■)
          </p>
          <div className="grid grid-cols-5 gap-1.5">
            {ACCENT_PRESETS.map((preset) => {
              const selected = accentId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setAccentId(preset.id);
                    setHexDraft(null);
                  }}
                  title={preset.name}
                  aria-label={preset.name}
                  aria-pressed={selected}
                  className={`h-9 border flex items-center justify-center transition-colors cursor-pointer ${
                    selected
                      ? "border-foreground bg-surface-elevated ring-1 ring-foreground"
                      : "border-border bg-card hover:bg-surface-elevated"
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 border border-black/20"
                    style={{ backgroundColor: preset.hex }}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-2.5 border-t border-border space-y-2">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="custom-brand-color"
              className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
            >
              Color propio (HEX)
            </label>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 text-[11px] text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" strokeWidth={1.5} />
              Restaurar
            </button>
          </div>

          <div className="flex items-center gap-2">
            <input
              id="custom-brand-color"
              type="color"
              value={
                isValidHexColor(customAccent)
                  ? customAccent
                  : DEFAULT_CUSTOM_ACCENT
              }
              onChange={(e) => {
                setHexDraft(null);
                setCustomAccent(e.target.value.toLowerCase());
              }}
              aria-label="Elegir color personalizado"
              className="h-9 w-10 shrink-0 cursor-pointer border border-border bg-background p-0.5"
            />
            <input
              type="text"
              value={displayedHex}
              onChange={(e) => handleHexInput(e.target.value)}
              placeholder="#e03116"
              maxLength={7}
              aria-label="Código hexadecimal del color de marca"
              className="h-9 flex-1 border border-border bg-background px-2.5 font-mono text-xs text-foreground focus:outline-none focus:border-foreground"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

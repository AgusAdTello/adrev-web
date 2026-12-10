"use client";

import { useState } from "react";
import { AlertTriangle, Printer, Scale, WifiOff } from "lucide-react";

const LOCAL_PRODUCTS = [
  { code: "779001", name: "Queso Cremoso Horma (por kg)", price: 12900, stock: "14.5 kg", low: false, weighable: true },
  { code: "779045", name: "Leche Entera Larga Vida 1 L", price: 1850, stock: "6 u.", low: true, weighable: false },
  { code: "779112", name: "Salame Picado Fino (por kg)", price: 18400, stock: "4.2 kg", low: false, weighable: true },
  { code: "779208", name: "Pan Lactal Grande 550 g", price: 3200, stock: "3 u.", low: true, weighable: false },
];

function formatARS(value: number): string {
  return `$${value.toLocaleString("es-AR")}`;
}

export function DesktopPosPreview() {
  const [selectedCode, setSelectedCode] = useState("779001");
  const [grams, setGrams] = useState(400);

  const selected =
    LOCAL_PRODUCTS.find((p) => p.code === selectedCode) ?? LOCAL_PRODUCTS[0];
  const lineTotal = selected.weighable
    ? Math.round((selected.price * grams) / 1000)
    : selected.price;

  return (
    <div className="glass-surface rounded-[22px] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-elevated/45 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2 text-xs font-medium text-foreground">
          <WifiOff className="w-4 h-4 text-brand-text" strokeWidth={1.5} />
          <span>ADREV POS · Aplicación de escritorio Windows</span>
        </div>
        <span className="font-mono text-[11px] text-muted-foreground">
          Base SQLite local · Sin internet
        </span>
      </div>

      <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 space-y-2.5">
          <p className="text-xs text-muted-foreground">
            Elegí un artículo para simular el cobro y control de stock mínimo
          </p>

          <div className="divide-y divide-border rounded-xl border border-border bg-card/70 overflow-hidden">
            {LOCAL_PRODUCTS.map((item) => {
              const active = item.code === selectedCode;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setSelectedCode(item.code)}
                  className={`w-full min-h-12 px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                    active ? "bg-brand-accent-soft" : "hover:bg-surface-elevated/60"
                  }`}
                >
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-muted-foreground">
                      {item.code}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-foreground truncate">
                      {item.name}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[11px] tabular-nums ${
                        item.low
                          ? "bg-destructive/15 text-destructive font-semibold"
                          : "bg-card text-muted-foreground border border-border"
                      }`}
                    >
                      {item.low ? (
                        <AlertTriangle className="w-3 h-3" strokeWidth={1.75} />
                      ) : null}
                      <span>{item.stock}</span>
                    </span>
                    <span className="font-mono text-sm font-bold tabular-nums text-foreground">
                      {formatARS(item.price)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl border border-border bg-card/80 p-4 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-border pb-2.5">
              <span className="text-xs font-semibold text-foreground">
                Mostrador #1
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                <Printer className="w-3.5 h-3.5" strokeWidth={1.5} />
                Ticket PDF
              </span>
            </div>

            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Artículo activo</p>
              <p className="text-sm font-semibold text-foreground">
                {selected.name}
              </p>
            </div>

            {selected.weighable ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                    <Scale className="w-3.5 h-3.5 text-brand-text" strokeWidth={1.5} />
                    Peso en balanza
                  </span>
                  <span className="font-mono font-semibold tabular-nums">
                    {grams} g
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[250, 400, 750].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGrams(g)}
                      className={`min-h-10 rounded-lg border font-mono text-xs font-semibold cursor-pointer ${
                        grams === g
                          ? "auto-contrast-accent border-transparent"
                          : "border-border bg-background/60 text-foreground"
                      }`}
                    >
                      {g} g
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-xs text-muted-foreground">
                Venta directa por unidad (compatible con lector de código de
                barras USB).
              </p>
            )}
          </div>

          <div className="border-t border-border pt-3 flex items-baseline justify-between">
            <span className="text-xs text-muted-foreground">Importe</span>
            <span className="font-mono text-2xl font-bold tabular-nums text-brand-text">
              {formatARS(lineTotal)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

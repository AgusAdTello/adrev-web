"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  KeyRound,
  Minus,
  Plus,
  Search,
  Scale,
  WifiOff,
  Store,
  Globe,
  Monitor,
} from "lucide-react";
import { brandConfig } from "@/config/brandConfig";

type ShowcaseTab = "adrev-on" | "catalogo" | "escritorio";

const POS_ITEMS = [
  { sku: "ALM-014", name: "Yerba Orgánica 1 kg", price: 6850, stock: 34 },
  { sku: "CAF-009", name: "Café Tostado 500 g", price: 15900, stock: 11 },
  { sku: "BEB-082", name: "Aceite de Oliva 500 ml", price: 12400, stock: 18 },
  { sku: "PAN-021", name: "Galletas Integrales x3", price: 4200, stock: 42 },
];

const CATALOG_ITEMS = [
  {
    sku: "FR-102",
    name: "Muzzarella Barra 4 kg",
    category: "Lácteos",
    unitPrice: 28900,
    bulkPrice: 25400,
    bulkLabel: "desde 4 hormas",
  },
  {
    sku: "FR-215",
    name: "Jamón Cocido Natural x kg",
    category: "Fiambres",
    unitPrice: 13800,
    bulkPrice: 11900,
    bulkLabel: "desde 3 piezas",
  },
  {
    sku: "FR-309",
    name: "Aceite Girasol 1.5 L (Pack x6)",
    category: "Almacén",
    unitPrice: 24600,
    bulkPrice: 22100,
    bulkLabel: "desde 5 packs",
  },
];

const SCALE_PRESETS = [
  { label: "250 g", grams: 250 },
  { label: "500 g", grams: 500 },
  { label: "1 kg", grams: 1000 },
];

function formatARS(value: number): string {
  return `$${value.toLocaleString("es-AR")}`;
}

export function EcosystemShowcase() {
  const [tab, setTab] = useState<ShowcaseTab>("adrev-on");

  // ADREV-ON mini POS
  const [cashier, setCashier] = useState<"Lucía M." | "Mateo R.">("Lucía M.");
  const [cart, setCart] = useState<Record<string, number>>({
    "ALM-014": 2,
    "CAF-009": 1,
  });

  // Catálogo mayorista
  const [query, setQuery] = useState("");
  const [bulkMode, setBulkMode] = useState(true);

  // POS Escritorio
  const [grams, setGrams] = useState(500);
  const kiloPrice = 14800;

  const adjustItem = (sku: string, delta: number) => {
    setCart((prev) => {
      const next = Math.max(0, (prev[sku] ?? 0) + delta);
      const copy = { ...prev };
      if (next === 0) delete copy[sku];
      else copy[sku] = next;
      return copy;
    });
  };

  const posTotal = POS_ITEMS.reduce(
    (sum, item) => sum + item.price * (cart[item.sku] ?? 0),
    0
  );

  const filteredCatalog = CATALOG_ITEMS.filter((item) =>
    `${item.name} ${item.category}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="glass-surface rounded-[22px] overflow-hidden">
      {/* Selector superior de los 3 productos */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border bg-surface-elevated/45 px-4 py-3 sm:px-6">
        <div
          role="tablist"
          aria-label="Demostración interactiva de soluciones ADREV"
          className="flex flex-wrap items-center gap-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "adrev-on"}
            onClick={() => setTab("adrev-on")}
            className={`min-h-10 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              tab === "adrev-on"
                ? "auto-contrast-accent"
                : "text-muted-foreground hover:bg-card/80 hover:text-foreground"
            }`}
          >
            <Store className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>ADREV-ON · POS Web</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={tab === "catalogo"}
            onClick={() => setTab("catalogo")}
            className={`min-h-10 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              tab === "catalogo"
                ? "auto-contrast-accent"
                : "text-muted-foreground hover:bg-card/80 hover:text-foreground"
            }`}
          >
            <Globe className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Catálogo Mayorista</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={tab === "escritorio"}
            onClick={() => setTab("escritorio")}
            className={`min-h-10 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              tab === "escritorio"
                ? "auto-contrast-accent"
                : "text-muted-foreground hover:bg-card/80 hover:text-foreground"
            }`}
          >
            <Monitor className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>POS Escritorio</span>
          </button>
        </div>

        <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
          {tab === "adrev-on"
            ? "Pantallas activas: 2 / 5 · Casa Central"
            : tab === "catalogo"
              ? "700+ artículos · Pedido a WhatsApp"
              : "Base local Windows · Sin internet"}
        </span>
      </div>

      {/* Cuerpo interactivo */}
      <div className="p-4 sm:p-6">
        {tab === "adrev-on" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-medium text-muted-foreground">
                  Sumá o quitá artículos del ticket en vivo
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setCashier((prev) =>
                      prev === "Lucía M." ? "Mateo R." : "Lucía M."
                    )
                  }
                  className="min-h-9 inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 text-xs font-medium text-foreground hover:bg-surface-elevated transition-colors cursor-pointer"
                >
                  <KeyRound className="w-3.5 h-3.5 text-brand-text" strokeWidth={1.5} />
                  <span>Cajero: {cashier} · PIN</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {POS_ITEMS.map((item) => {
                  const qty = cart[item.sku] ?? 0;
                  return (
                    <div
                      key={item.sku}
                      className={`rounded-xl border p-3.5 flex flex-col justify-between gap-3 transition-colors ${
                        qty > 0
                          ? "border-primary/45 bg-brand-accent-soft"
                          : "border-border bg-card/70"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-mono text-[11px] text-muted-foreground">
                            {item.sku}
                          </p>
                          <p className="text-xs font-semibold text-foreground mt-0.5">
                            {item.name}
                          </p>
                        </div>
                        <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                          Stock {item.stock}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-sm font-semibold tabular-nums text-foreground">
                          {formatARS(item.price)}
                        </span>
                        <div className="inline-flex items-center gap-1.5">
                          {qty > 0 ? (
                            <>
                              <button
                                type="button"
                                aria-label={`Quitar ${item.name}`}
                                onClick={() => adjustItem(item.sku, -1)}
                                className="h-8 w-8 rounded-lg border border-border bg-card text-foreground flex items-center justify-center hover:bg-surface-elevated cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" strokeWidth={1.75} />
                              </button>
                              <span className="w-5 text-center font-mono text-xs font-semibold tabular-nums">
                                {qty}
                              </span>
                            </>
                          ) : null}
                          <button
                            type="button"
                            aria-label={`Agregar ${item.name}`}
                            onClick={() => adjustItem(item.sku, 1)}
                            className="h-8 w-8 rounded-lg auto-contrast-accent flex items-center justify-center hover:opacity-90 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl border border-border bg-card/80 p-4 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-border pb-2.5">
                  <div>
                    <p className="text-xs font-semibold text-foreground">
                      Ticket en curso #00482
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Turno #142 · {cashier}
                    </p>
                  </div>
                  <span className="rounded-full bg-brand-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-brand-text">
                    RBAC activo
                  </span>
                </div>

                <ul className="space-y-2 text-xs">
                  {POS_ITEMS.filter((item) => (cart[item.sku] ?? 0) > 0).map(
                    (item) => {
                      const qty = cart[item.sku] ?? 0;
                      return (
                        <li
                          key={item.sku}
                          className="flex items-center justify-between gap-2"
                        >
                          <span className="truncate text-foreground">
                            <span className="font-mono text-muted-foreground tabular-nums">
                              {qty}x
                            </span>{" "}
                            {item.name}
                          </span>
                          <span className="font-mono font-semibold tabular-nums text-foreground shrink-0">
                            {formatARS(item.price * qty)}
                          </span>
                        </li>
                      );
                    }
                  )}
                  {posTotal === 0 ? (
                    <li className="py-4 text-center text-muted-foreground">
                      Agregá un producto para calcular el ticket.
                    </li>
                  ) : null}
                </ul>
              </div>

              <div className="space-y-3 border-t border-border pt-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-muted-foreground">Total</span>
                  <span className="font-mono text-xl font-bold tabular-nums text-brand-text">
                    {formatARS(posTotal)}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={brandConfig.adrevOn.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-11 inline-flex items-center justify-center gap-1.5 rounded-xl auto-contrast-accent px-3 text-xs font-semibold hover:opacity-90 transition-opacity"
                  >
                    <span>Probar ADREV-ON</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </a>
                  <Link
                    href="/pos-online"
                    className="min-h-11 inline-flex items-center justify-center rounded-xl border border-border bg-background/60 px-3 text-xs font-medium text-foreground hover:bg-surface-elevated transition-colors"
                  >
                    Detalles
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {tab === "catalogo" ? (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search
                  className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2"
                  strokeWidth={1.5}
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar producto o rubro"
                  aria-label="Buscar producto en demo de catálogo"
                  className="h-11 w-full rounded-xl border border-border bg-card/80 pl-9 pr-3 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              <div
                role="group"
                aria-label="Lista de precios"
                className="inline-flex items-center rounded-full border border-border bg-card/80 p-1 self-start sm:self-auto"
              >
                <button
                  type="button"
                  onClick={() => setBulkMode(false)}
                  aria-pressed={!bulkMode}
                  className={`min-h-9 px-3 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    !bulkMode
                      ? "auto-contrast-accent"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Lista unidad
                </button>
                <button
                  type="button"
                  onClick={() => setBulkMode(true)}
                  aria-pressed={bulkMode}
                  className={`min-h-9 px-3 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    bulkMode
                      ? "auto-contrast-accent"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Lista por bulto
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {filteredCatalog.map((item) => (
                <div
                  key={item.sku}
                  className="rounded-xl border border-border bg-card/75 p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <p className="font-mono text-[11px] text-muted-foreground">
                      {item.sku} · {item.category}
                    </p>
                    <p className="text-sm font-semibold text-foreground mt-1">
                      {item.name}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-border flex items-baseline justify-between gap-2">
                    <span className="font-mono text-base font-bold tabular-nums text-brand-text">
                      {formatARS(bulkMode ? item.bulkPrice : item.unitPrice)}
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      {bulkMode ? item.bulkLabel : "por unidad"}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="text-xs text-muted-foreground">
                Precios actualizables desde planilla Excel o Google Sheets.
              </p>
              <Link
                href="/desarrollo-web"
                className="min-h-10 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-text hover:underline"
              >
                <span>Ver planes web y catálogos</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        ) : null}

        {tab === "escritorio" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground">
                <WifiOff className="w-3.5 h-3.5 text-brand-text" strokeWidth={1.5} />
                <span>Modo local activo · Funciona sin conexión</span>
              </div>

              <h3 className="text-base font-semibold text-foreground">
                Cálculo rápido para productos pesables en mostrador
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Seleccioná el peso del artículo para ver cómo POS Escritorio
                calcula el importe al instante sin depender de internet.
              </p>

              <div className="flex flex-wrap gap-2">
                {SCALE_PRESETS.map((preset) => (
                  <button
                    key={preset.grams}
                    type="button"
                    onClick={() => setGrams(preset.grams)}
                    aria-pressed={grams === preset.grams}
                    className={`min-h-11 px-4 rounded-xl border text-xs font-mono font-semibold transition-colors cursor-pointer ${
                      grams === preset.grams
                        ? "auto-contrast-accent border-transparent"
                        : "border-border bg-card text-foreground hover:bg-surface-elevated"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl border border-border bg-card/80 p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-border pb-2.5">
                <div className="flex items-center gap-2">
                  <Scale className="w-4 h-4 text-brand-text" strokeWidth={1.5} />
                  <span className="text-xs font-semibold text-foreground">
                    Queso Tybo Barra (por kg)
                  </span>
                </div>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {formatARS(kiloPrice)}/kg
                </span>
              </div>

              <div className="flex items-baseline justify-between py-2">
                <span className="text-xs text-muted-foreground">
                  Peso ingresado:{" "}
                  <strong className="font-mono text-foreground tabular-nums">
                    {grams} g
                  </strong>
                </span>
                <span className="font-mono text-2xl font-bold tabular-nums text-brand-text">
                  {formatARS(Math.round((kiloPrice * grams) / 1000))}
                </span>
              </div>

              <Link
                href="/pos-escritorio"
                className="min-h-11 w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-background/70 hover:bg-surface-elevated text-xs font-semibold text-foreground transition-colors"
              >
                <span>Ver licencias de POS Escritorio</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

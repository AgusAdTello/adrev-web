"use client";

import { useState } from "react";
import { Minus, Plus, Search, ShoppingBag } from "lucide-react";

const SAMPLE_PRODUCTS = [
  {
    sku: "FR-102",
    name: "Queso Muzzarella Barra 4 kg",
    category: "Lácteos",
    unitPrice: 28900,
    bulkPrice: 25400,
    minBulk: 4,
  },
  {
    sku: "FR-215",
    name: "Jamón Cocido Natural x kg",
    category: "Fiambres",
    unitPrice: 13800,
    bulkPrice: 11900,
    minBulk: 3,
  },
  {
    sku: "FR-309",
    name: "Aceite Girasol 1.5 L (Pack x6)",
    category: "Almacén",
    unitPrice: 24600,
    bulkPrice: 22100,
    minBulk: 5,
  },
  {
    sku: "FR-411",
    name: "Lavandina Concentrada 5 L",
    category: "Limpieza",
    unitPrice: 7400,
    bulkPrice: 6300,
    minBulk: 6,
  },
];

const CATEGORIES = ["Todos", "Lácteos", "Fiambres", "Almacén", "Limpieza"];

function formatARS(value: number): string {
  return `$${value.toLocaleString("es-AR")}`;
}

export function CatalogPreview() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todos");
  const [quantities, setQuantities] = useState<Record<string, number>>({
    "FR-102": 4,
    "FR-215": 2,
  });

  const adjust = (sku: string, delta: number) => {
    setQuantities((prev) => {
      const next = Math.max(0, (prev[sku] ?? 0) + delta);
      return { ...prev, [sku]: next };
    });
  };

  const visibleProducts = SAMPLE_PRODUCTS.filter((item) => {
    const matchesCat = category === "Todos" || item.category === category;
    const matchesText = item.name.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesText;
  });

  const orderTotal = SAMPLE_PRODUCTS.reduce((sum, item) => {
    const qty = quantities[item.sku] ?? 0;
    const price = qty >= item.minBulk ? item.bulkPrice : item.unitPrice;
    return sum + qty * price;
  }, 0);

  return (
    <div className="glass-surface rounded-[22px] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface-elevated/45 px-4 py-3 sm:px-6">
        <span className="font-mono text-xs text-muted-foreground">
          fratellidistribuidora2.vercel.app
        </span>
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs">
          <ShoppingBag className="w-3.5 h-3.5 text-brand-text" strokeWidth={1.5} />
          <span className="text-muted-foreground">Pedido:</span>
          <span className="font-mono font-bold tabular-nums text-foreground">
            {formatARS(orderTotal)}
          </span>
        </div>
      </div>

      <div className="p-4 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search
              className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2"
              strokeWidth={1.5}
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar artículo"
              aria-label="Buscar producto en demo de catálogo"
              className="h-11 w-full rounded-xl border border-border bg-card/80 pl-9 pr-3 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`min-h-9 px-3 rounded-full border text-xs font-medium transition-colors cursor-pointer ${
                  category === cat
                    ? "auto-contrast-accent border-transparent"
                    : "border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {visibleProducts.map((item) => {
            const qty = quantities[item.sku] ?? 0;
            const isBulkApplied = qty >= item.minBulk;
            const activePrice = isBulkApplied ? item.bulkPrice : item.unitPrice;

            return (
              <div
                key={item.sku}
                className="rounded-xl border border-border bg-card/75 p-4 flex items-center justify-between gap-4"
              >
                <div className="min-w-0 space-y-1">
                  <p className="font-mono text-[11px] text-muted-foreground">
                    {item.sku} · {item.category}
                  </p>
                  <p className="text-sm font-semibold text-foreground truncate">
                    {item.name}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono font-bold tabular-nums text-brand-text">
                      {formatARS(activePrice)}
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      {isBulkApplied
                        ? `Precio por bulto aplicado (${item.minBulk}+ u.)`
                        : `Bulto (${item.minBulk}+ u.): ${formatARS(item.bulkPrice)}`}
                    </span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    aria-label={`Restar ${item.name}`}
                    onClick={() => adjust(item.sku, -1)}
                    className="h-9 w-9 rounded-lg border border-border bg-background/70 flex items-center justify-center hover:bg-surface-elevated cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </button>
                  <span className="w-6 text-center font-mono text-xs font-semibold tabular-nums">
                    {qty}
                  </span>
                  <button
                    type="button"
                    aria-label={`Sumar ${item.name}`}
                    onClick={() => adjust(item.sku, 1)}
                    className="h-9 w-9 rounded-lg auto-contrast-accent flex items-center justify-center hover:opacity-90 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

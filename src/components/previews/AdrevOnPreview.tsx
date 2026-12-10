"use client";

import { useState } from "react";
import {
  ShoppingCart,
  Package,
  Wallet,
  BarChart3,
  Plus,
  Minus,
  KeyRound,
  EyeOff,
  Eye,
  AlertTriangle,
  Building2,
} from "lucide-react";

type ModuleKey = "pos" | "inventario" | "caja" | "estadisticas";

const POS_CATALOG = [
  { sku: "ALM-014", name: "Yerba Orgánica 1 kg", category: "Almacén", price: 6850, stock: 34 },
  { sku: "BEB-082", name: "Aceite de Oliva 500 ml", category: "Despensa", price: 12400, stock: 18 },
  { sku: "CAF-009", name: "Café Tostado 500 g", category: "Cafetería", price: 15900, stock: 11 },
  { sku: "PAN-021", name: "Galletas Integrales x3", category: "Panificados", price: 4200, stock: 42 },
];

const INVENTORY_ROWS = [
  { sku: "ALM-014", name: "Yerba Orgánica 1 kg", branch: "Casa Central", stock: 34, min: 15, price: 6850, cost: 4300 },
  { sku: "CAF-009", name: "Café Tostado 500 g", branch: "Casa Central", stock: 4, min: 10, price: 15900, cost: 10200 },
  { sku: "BEB-082", name: "Aceite de Oliva 500 ml", branch: "Sucursal Norte", stock: 18, min: 12, price: 12400, cost: 8100 },
  { sku: "LIM-105", name: "Detergente Concentrado 5 L", branch: "Sucursal Norte", stock: 3, min: 8, price: 9600, cost: 5900 },
];

const CASH_MOVEMENTS = [
  { time: "09:00", concept: "Apertura de turno", type: "in" as const, amount: 45000, actor: "Lucía M." },
  { time: "10:42", concept: "Ventas en efectivo (18 tickets)", type: "in" as const, amount: 186400, actor: "Sistema POS" },
  { time: "12:15", concept: "Pago proveedor lácteos", type: "out" as const, amount: -32000, actor: "Carlos G." },
  { time: "14:05", concept: "Retiro parcial a caja fuerte", type: "out" as const, amount: -50000, actor: "Carlos G." },
];

const STATS_BY_PERIOD = {
  hoy: {
    label: "Hoy",
    revenue: 642800,
    tickets: 54,
    avgTicket: 11904,
    marginPct: 34.2,
    bars: [
      { label: "09h", pct: 28 },
      { label: "11h", pct: 58 },
      { label: "13h", pct: 84 },
      { label: "15h", pct: 46 },
      { label: "17h", pct: 95 },
      { label: "19h", pct: 36 },
    ],
  },
  "7d": {
    label: "7 días",
    revenue: 4218500,
    tickets: 368,
    avgTicket: 11463,
    marginPct: 33.8,
    bars: [
      { label: "Lun", pct: 52 },
      { label: "Mar", pct: 61 },
      { label: "Mié", pct: 57 },
      { label: "Jue", pct: 74 },
      { label: "Vie", pct: 94 },
      { label: "Sáb", pct: 100 },
    ],
  },
} as const;

const MODULE_TABS: Array<{
  id: ModuleKey;
  label: string;
  desc: string;
  icon: typeof ShoppingCart;
}> = [
  { id: "pos", label: "POS Mostrador", desc: "Cobro ágil y cambio por PIN", icon: ShoppingCart },
  { id: "inventario", label: "Inventario", desc: "Stock y permisos RBAC", icon: Package },
  { id: "caja", label: "Caja y turnos", desc: "Arqueo ciego por turno", icon: Wallet },
  { id: "estadisticas", label: "Estadísticas", desc: "Márgenes por sucursal", icon: BarChart3 },
];

function formatARS(value: number): string {
  return `$${value.toLocaleString("es-AR")}`;
}

export function AdrevOnPreview() {
  const [activeTab, setActiveTab] = useState<ModuleKey>("pos");
  const [cart, setCart] = useState<Record<string, number>>({
    "ALM-014": 2,
    "CAF-009": 1,
  });
  const [cashier, setCashier] = useState<"Lucía M." | "Mateo R.">("Lucía M.");
  const [paymentMethod, setPaymentMethod] = useState<"Efectivo" | "Débito" | "Transferencia">("Efectivo");
  const [onlyLowStock, setOnlyLowStock] = useState(false);
  const [roleView, setRoleView] = useState<"OWNER" | "EMPLOYEE">("OWNER");
  const [blindClose, setBlindClose] = useState(true);
  const [period, setPeriod] = useState<keyof typeof STATS_BY_PERIOD>("7d");

  const updateCart = (sku: string, delta: number) => {
    setCart((prev) => {
      const next = Math.max(0, (prev[sku] ?? 0) + delta);
      const copy = { ...prev };
      if (next === 0) delete copy[sku];
      else copy[sku] = next;
      return copy;
    });
  };

  const cartLines = POS_CATALOG.filter((item) => (cart[item.sku] ?? 0) > 0).map(
    (item) => ({
      ...item,
      qty: cart[item.sku] ?? 0,
      lineTotal: item.price * (cart[item.sku] ?? 0),
    })
  );
  const cartTotal = cartLines.reduce((acc, item) => acc + item.lineTotal, 0);
  const filteredInventory = onlyLowStock
    ? INVENTORY_ROWS.filter((row) => row.stock <= row.min)
    : INVENTORY_ROWS;
  const expectedCash = CASH_MOVEMENTS.reduce((acc, m) => acc + m.amount, 0);
  const activeStats = STATS_BY_PERIOD[period];

  return (
    <div className="space-y-4">
      <div
        role="tablist"
        aria-label="Módulos interactivos de ADREV-ON"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
      >
        {MODULE_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-11 rounded-[18px] border p-3.5 text-left transition-colors cursor-pointer flex flex-col gap-1.5 ${
                active
                  ? "glass-surface border-primary/50"
                  : "border-border bg-card/50 hover:bg-card"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`h-8 w-8 rounded-xl flex items-center justify-center ${
                    active
                      ? "auto-contrast-accent"
                      : "bg-surface-elevated text-muted-foreground"
                  }`}
                >
                  <Icon className="w-4 h-4" strokeWidth={1.5} />
                </span>
                {active ? (
                  <span className="rounded-full bg-brand-accent-soft px-2 py-0.5 text-[11px] font-medium text-brand-text">
                    Activo
                  </span>
                ) : null}
              </div>
              <span className="text-xs sm:text-sm font-semibold text-foreground">
                {tab.label}
              </span>
              <span className="hidden sm:block text-[11px] text-muted-foreground">
                {tab.desc}
              </span>
            </button>
          );
        })}
      </div>

      <div className="glass-surface rounded-[22px] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-elevated/45 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2 text-xs">
            <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
            <span className="font-semibold text-foreground">
              Distribuidora Sur · Casa Central
            </span>
          </div>
          <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
            Pantallas activas: 2 / 5
          </span>
        </div>

        <div className="p-4 sm:p-6">
          {activeTab === "pos" ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs text-muted-foreground">
                    Simulá un cobro y cambiá el cajero por PIN
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setCashier((prev) =>
                        prev === "Lucía M." ? "Mateo R." : "Lucía M."
                      )
                    }
                    className="min-h-9 inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 text-xs font-medium text-foreground hover:bg-surface-elevated cursor-pointer"
                  >
                    <KeyRound className="w-3.5 h-3.5 text-brand-text" strokeWidth={1.5} />
                    <span>Cajero: {cashier}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {POS_CATALOG.map((item) => {
                    const qty = cart[item.sku] ?? 0;
                    return (
                      <div
                        key={item.sku}
                        className={`rounded-xl border p-3.5 flex flex-col justify-between gap-3 ${
                          qty > 0
                            ? "border-primary/45 bg-brand-accent-soft"
                            : "border-border bg-card/70"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-mono text-[11px] text-muted-foreground">
                              {item.sku} · {item.category}
                            </p>
                            <p className="text-xs font-semibold text-foreground mt-0.5">
                              {item.name}
                            </p>
                          </div>
                          <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                            {item.stock} u.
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
                                  onClick={() => updateCart(item.sku, -1)}
                                  className="h-8 w-8 rounded-lg border border-border bg-card flex items-center justify-center hover:bg-surface-elevated cursor-pointer"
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
                              onClick={() => updateCart(item.sku, 1)}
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
                        Cajero: {cashier}
                      </p>
                    </div>
                    <span className="rounded-full border border-border px-2.5 py-0.5 text-[11px] text-muted-foreground">
                      Comprobante
                    </span>
                  </div>

                  <ul className="space-y-2 text-xs">
                    {cartLines.map((line) => (
                      <li
                        key={line.sku}
                        className="flex items-center justify-between gap-2"
                      >
                        <span className="truncate text-foreground">
                          <span className="font-mono text-muted-foreground tabular-nums">
                            {line.qty}x
                          </span>{" "}
                          {line.name}
                        </span>
                        <span className="font-mono font-semibold tabular-nums shrink-0">
                          {formatARS(line.lineTotal)}
                        </span>
                      </li>
                    ))}
                    {cartLines.length === 0 ? (
                      <li className="py-5 text-center text-muted-foreground">
                        Sumá artículos para simular el ticket.
                      </li>
                    ) : null}
                  </ul>
                </div>

                <div className="space-y-3 border-t border-border pt-3">
                  <div className="grid grid-cols-3 gap-1.5">
                    {(["Efectivo", "Débito", "Transferencia"] as const).map(
                      (method) => (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setPaymentMethod(method)}
                          className={`min-h-9 rounded-lg border text-[11px] font-medium transition-colors cursor-pointer ${
                            paymentMethod === method
                              ? "border-primary bg-brand-accent-soft text-brand-text font-semibold"
                              : "border-border bg-background/60 text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {method}
                        </button>
                      )
                    )}
                  </div>

                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-muted-foreground">
                      Total ({paymentMethod})
                    </span>
                    <span className="font-mono text-xl font-bold tabular-nums text-brand-text">
                      {formatARS(cartTotal)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {activeTab === "inventario" ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setOnlyLowStock(false)}
                    className={`min-h-9 rounded-full border px-3 text-xs font-medium cursor-pointer ${
                      !onlyLowStock
                        ? "auto-contrast-accent border-transparent"
                        : "border-border bg-card text-muted-foreground"
                    }`}
                  >
                    Todos ({INVENTORY_ROWS.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setOnlyLowStock(true)}
                    className={`min-h-9 inline-flex items-center gap-1.5 rounded-full border px-3 text-xs font-medium cursor-pointer ${
                      onlyLowStock
                        ? "border-primary bg-brand-accent-soft text-brand-text"
                        : "border-border bg-card text-muted-foreground"
                    }`}
                  >
                    <AlertTriangle className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>Stock bajo (2)</span>
                  </button>
                </div>

                <div className="inline-flex rounded-full border border-border bg-card p-0.5 text-xs font-medium">
                  {(["OWNER", "EMPLOYEE"] as const).map((role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setRoleView(role)}
                      className={`min-h-8 rounded-full px-3 cursor-pointer ${
                        roleView === role
                          ? "auto-contrast-accent"
                          : "text-muted-foreground"
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto rounded-xl border border-border">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-border bg-surface-elevated/60 text-muted-foreground">
                    <tr>
                      <th className="px-3.5 py-2.5 font-semibold">SKU</th>
                      <th className="px-3.5 py-2.5 font-semibold">Producto</th>
                      <th className="px-3.5 py-2.5 font-semibold">Sucursal</th>
                      <th className="px-3.5 py-2.5 text-right font-semibold">Stock</th>
                      <th className="px-3.5 py-2.5 text-right font-semibold">Venta</th>
                      {roleView === "OWNER" ? (
                        <th className="px-3.5 py-2.5 text-right font-semibold">Costo</th>
                      ) : null}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border bg-card/60">
                    {filteredInventory.map((row) => (
                      <tr key={row.sku}>
                        <td className="px-3.5 py-2.5 font-mono text-[11px] text-muted-foreground">
                          {row.sku}
                        </td>
                        <td className="px-3.5 py-2.5 font-medium text-foreground">
                          {row.name}
                        </td>
                        <td className="px-3.5 py-2.5 text-muted-foreground">
                          {row.branch}
                        </td>
                        <td className="px-3.5 py-2.5 text-right font-mono tabular-nums">
                          {row.stock}
                        </td>
                        <td className="px-3.5 py-2.5 text-right font-mono font-semibold tabular-nums">
                          {formatARS(row.price)}
                        </td>
                        {roleView === "OWNER" ? (
                          <td className="px-3.5 py-2.5 text-right font-mono tabular-nums text-muted-foreground">
                            {formatARS(row.cost)}
                          </td>
                        ) : null}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}

          {activeTab === "caja" ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-5 rounded-xl border border-border bg-card/80 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-foreground">
                      Turno #142 · Abierto
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Casa Central · Desde 09:00 hs
                    </p>
                  </div>
                  <span className="rounded-full bg-brand-accent-soft px-2.5 py-0.5 text-[11px] font-medium text-brand-text">
                    Activo
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-border bg-background/60 p-3">
                  <div>
                    <p className="text-[11px] text-muted-foreground">
                      Efectivo esperado en caja
                    </p>
                    <p className="font-mono text-lg font-bold tabular-nums text-foreground mt-0.5">
                      {blindClose ? "••••••••" : formatARS(expectedCash)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setBlindClose((prev) => !prev)}
                    className="min-h-9 inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 text-[11px] font-medium text-foreground hover:bg-surface-elevated cursor-pointer"
                  >
                    {blindClose ? (
                      <>
                        <Eye className="w-3.5 h-3.5 text-brand-text" strokeWidth={1.5} />
                        <span>Ver como dueño</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
                        <span>Arqueo ciego</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 rounded-xl border border-border bg-card/80 p-4">
                <p className="text-xs font-semibold text-foreground mb-3">
                  Movimientos del turno
                </p>
                <div className="divide-y divide-border">
                  {CASH_MOVEMENTS.map((mov) => (
                    <div
                      key={`${mov.time}-${mov.concept}`}
                      className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-medium text-foreground">
                          {mov.concept}
                        </p>
                        <p className="font-mono text-[11px] text-muted-foreground">
                          {mov.time} · {mov.actor}
                        </p>
                      </div>
                      <span className="font-mono font-semibold tabular-nums shrink-0 text-foreground">
                        {mov.type === "in" ? "+" : ""}
                        {formatARS(mov.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {activeTab === "estadisticas" ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Building2 className="w-4 h-4 text-brand-text" strokeWidth={1.5} />
                  <span>Consolidado de 3 sucursales</span>
                </div>
                <div className="inline-flex rounded-full border border-border bg-card p-0.5 text-xs font-medium">
                  {(["hoy", "7d"] as const).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setPeriod(key)}
                      className={`min-h-8 rounded-full px-3 cursor-pointer ${
                        period === key
                          ? "auto-contrast-accent"
                          : "text-muted-foreground"
                      }`}
                    >
                      {STATS_BY_PERIOD[key].label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-xl border border-border bg-card/75 p-4">
                  <p className="text-[11px] text-muted-foreground">
                    Facturación ({activeStats.label})
                  </p>
                  <p className="font-mono text-xl font-bold tabular-nums text-foreground mt-1">
                    {formatARS(activeStats.revenue)}
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-card/75 p-4">
                  <p className="text-[11px] text-muted-foreground">
                    Ticket promedio ({activeStats.tickets} ventas)
                  </p>
                  <p className="font-mono text-xl font-bold tabular-nums text-foreground mt-1">
                    {formatARS(activeStats.avgTicket)}
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-card/75 p-4">
                  <p className="text-[11px] text-muted-foreground">
                    Margen neto promedio
                  </p>
                  <p className="font-mono text-xl font-bold tabular-nums text-brand-text mt-1">
                    {activeStats.marginPct}%
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card/75 p-4">
                <p className="text-xs font-semibold text-foreground mb-4">
                  Ritmo de ventas ({activeStats.label})
                </p>
                <div className="flex h-28 items-end gap-3">
                  {activeStats.bars.map((bar) => (
                    <div
                      key={bar.label}
                      className="flex-1 flex flex-col items-center gap-1.5"
                    >
                      <div className="h-20 w-full flex items-end">
                        <div
                          className="w-full rounded-t-lg bg-primary/85 transition-colors"
                          style={{ height: `${bar.pct}%` }}
                        />
                      </div>
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {bar.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

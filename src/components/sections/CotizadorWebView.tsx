"use client";

import { useState } from "react";
import {
  Calculator,
  Check,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { brandConfig } from "@/config/brandConfig";
import { useApp } from "@/context/AppContext";

export function CotizadorWebView() {
  const { formatPrice } = useApp();

  const [selectedPlanId, setSelectedPlanId] =
    useState<string>("b2b-whitelabel");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [clientType, setClientType] = useState<
    "pyme" | "mayorista" | "corporativo"
  >("mayorista");

  const currentPlan =
    brandConfig.webPlans.find((p) => p.id === selectedPlanId) ??
    brandConfig.webPlans[2];

  const includedSet = new Set(currentPlan.includedAddons ?? []);

  const extraSelectedIds = selectedAddons.filter((id) => !includedSet.has(id));

  const toggleAddon = (id: string) => {
    if (includedSet.has(id)) return;
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addonsTotalARS = extraSelectedIds.reduce((acc, addonId) => {
    const mod = brandConfig.addonModules.find((m) => m.id === addonId);
    return acc + (mod ? mod.priceARS : 0);
  }, 0);

  const addonsTotalUSD = extraSelectedIds.reduce((acc, addonId) => {
    const mod = brandConfig.addonModules.find((m) => m.id === addonId);
    return acc + (mod ? mod.priceUSD : 0);
  }, 0);

  const totalARS = currentPlan.priceARS + addonsTotalARS;
  const totalUSD = currentPlan.priceUSD + addonsTotalUSD;
  const advanceARS = Math.round(totalARS * 0.5);
  const advanceUSD = Math.round(totalUSD * 0.5);

  const includedNames = brandConfig.addonModules
    .filter((m) => includedSet.has(m.id))
    .map((m) => m.name);

  const extraNames = extraSelectedIds
    .map((id) => brandConfig.addonModules.find((m) => m.id === id)?.name)
    .filter((n): n is string => Boolean(n));

  const waText = `SOLICITUD DE COTIZACIÓN WEB - ADREV
---------------------------------------
Tipo de negocio: ${clientType.toUpperCase()}
Plan base elegido: ${currentPlan.name}
Incluidos en el plan:
${
  includedNames.length > 0
    ? includedNames.map((name) => ` - ${name}`).join("\n")
    : " - Funciones estándar del plan"
}
Módulos adicionales (${extraNames.length}):
${
  extraNames.length > 0
    ? extraNames.map((name) => ` - ${name}`).join("\n")
    : " - Ninguno"
}

Presupuesto estimado: ${formatPrice(totalARS, totalUSD)}
Anticipo sugerido (50%): ${formatPrice(advanceARS, advanceUSD)}
Plazo estimado: ${currentPlan.deliveryTime}
---------------------------------------
Hola Agustín, armé esta estimación en el cotizador de ADREV y quiero coordinar los detalles.`;

  const waUrl = `https://wa.me/${brandConfig.brand.whatsapp}?text=${encodeURIComponent(
    waText
  )}`;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12">
      {/* Encabezado */}
      <section className="max-w-3xl space-y-4 animate-hero-enter">
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/75 px-3.5 py-1.5 text-xs font-semibold text-brand-text">
          <Calculator className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>Cotizador interactivo</span>
        </p>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.02em] leading-[1.08] text-foreground">
          Calculá el presupuesto estimado de tu página web
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Elegí el plan base, sumá funciones extra si tu proyecto las necesita y
          envianos el detalle por WhatsApp sin doble cobro de módulos incluidos.
        </p>
      </section>

      {/* Grilla Configurador + Resumen */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          {/* Paso 1 */}
          <section className="glass-surface rounded-[22px] p-6 space-y-4">
            <div className="border-b border-border pb-3">
              <span className="font-mono text-xs text-brand-text block">
                Paso 1
              </span>
              <h2 className="text-lg font-bold text-foreground">
                Elegí la base de tu página web
              </h2>
            </div>

            <div className="space-y-3">
              {brandConfig.webPlans.map((plan) => {
                const isSelected = selectedPlanId === plan.id;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setSelectedPlanId(plan.id)}
                    aria-pressed={isSelected}
                    className={`w-full min-h-14 text-left p-4 rounded-xl border transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      isSelected
                        ? "border-primary bg-brand-accent-soft"
                        : "border-border hover:border-primary/45 bg-background/55"
                    }`}
                  >
                    <div className="space-y-0.5">
                      <span className="font-semibold text-sm text-foreground block">
                        {plan.name}
                      </span>
                      <span className="text-xs text-muted-foreground block">
                        {plan.tagline}
                      </span>
                    </div>
                    <div className="sm:text-right shrink-0">
                      <span className="font-mono text-sm font-bold tabular-nums text-brand-text block">
                        {formatPrice(plan.priceARS, plan.priceUSD)}
                      </span>
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {plan.deliveryTime}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Paso 2 */}
          <section className="glass-surface rounded-[22px] p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <span className="font-mono text-xs text-brand-text block">
                  Paso 2
                </span>
                <h2 className="text-lg font-bold text-foreground">
                  Sumá funciones opcionales
                </h2>
              </div>
              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                {extraSelectedIds.length} extra(s)
              </span>
            </div>

            <div className="space-y-3">
              {brandConfig.addonModules.map((addon) => {
                const isIncluded = includedSet.has(addon.id);
                const isChecked = isIncluded || extraSelectedIds.includes(addon.id);

                return (
                  <button
                    key={addon.id}
                    type="button"
                    disabled={isIncluded}
                    onClick={() => toggleAddon(addon.id)}
                    aria-pressed={isChecked}
                    className={`w-full min-h-14 text-left p-4 rounded-xl border transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      isIncluded
                        ? "border-border bg-surface-elevated/55 cursor-default"
                        : isChecked
                          ? "border-primary bg-brand-accent-soft cursor-pointer"
                          : "border-border hover:border-primary/45 bg-background/55 cursor-pointer"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`w-5 h-5 rounded-md border mt-0.5 flex items-center justify-center shrink-0 ${
                          isChecked
                            ? "border-transparent auto-contrast-accent"
                            : "border-border"
                        }`}
                      >
                        {isChecked ? (
                          <Check className="w-3.5 h-3.5" strokeWidth={2} />
                        ) : null}
                      </span>
                      <div>
                        <span className="font-semibold text-sm text-foreground block">
                          {addon.name}
                        </span>
                        <span className="text-xs text-muted-foreground block">
                          {addon.description}
                        </span>
                      </div>
                    </div>

                    {isIncluded ? (
                      <span className="rounded-full bg-brand-accent-soft px-3 py-1 text-[11px] font-semibold text-brand-text shrink-0 self-start sm:self-center">
                        Incluido en el plan
                      </span>
                    ) : (
                      <span className="font-mono text-sm font-bold tabular-nums text-brand-text shrink-0 pl-8 sm:pl-0">
                        +{formatPrice(addon.priceARS, addon.priceUSD)}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Paso 3 */}
          <section className="glass-surface rounded-[22px] p-6 space-y-4">
            <div className="border-b border-border pb-3">
              <span className="font-mono text-xs text-brand-text block">
                Paso 3
              </span>
              <h2 className="text-lg font-bold text-foreground">
                Tipo de negocio
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                { id: "pyme", label: "Comercio o PyME" },
                { id: "mayorista", label: "Distribuidora" },
                { id: "corporativo", label: "Empresa o marca" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() =>
                    setClientType(t.id as "pyme" | "mayorista" | "corporativo")
                  }
                  aria-pressed={clientType === t.id}
                  className={`min-h-11 px-3 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                    clientType === t.id
                      ? "auto-contrast-accent border-transparent"
                      : "border-border bg-background/55 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Resumen flotante */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="glass-surface rounded-[22px] p-6 space-y-6 border-primary/45">
            <div className="border-b border-border pb-4">
              <span className="font-mono text-xs text-brand-text block">
                Resumen estimado
              </span>
              <h2 className="text-xl font-bold text-foreground">
                Detalle de tu proyecto
              </h2>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-border gap-2">
                <span className="font-semibold text-foreground">
                  {currentPlan.name}
                </span>
                <span className="font-mono font-bold tabular-nums text-foreground shrink-0">
                  {formatPrice(currentPlan.priceARS, currentPlan.priceUSD)}
                </span>
              </div>

              {includedNames.map((name) => (
                <div
                  key={name}
                  className="flex items-center justify-between text-muted-foreground gap-2"
                >
                  <span className="truncate">{name}</span>
                  <span className="font-mono text-[11px] text-brand-text shrink-0">
                    Incluido
                  </span>
                </div>
              ))}

              {extraSelectedIds.map((id) => {
                const mod = brandConfig.addonModules.find((m) => m.id === id);
                if (!mod) return null;
                return (
                  <div
                    key={id}
                    className="flex items-center justify-between text-foreground gap-2"
                  >
                    <span className="truncate">+ {mod.name}</span>
                    <span className="font-mono font-semibold tabular-nums shrink-0">
                      {formatPrice(mod.priceARS, mod.priceUSD)}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="p-4 rounded-xl bg-background/55 border border-border space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-medium text-muted-foreground">
                  Total estimado
                </span>
                <span className="font-mono text-2xl font-bold tabular-nums text-brand-text">
                  {formatPrice(totalARS, totalUSD)}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border">
                <span>Anticipo sugerido (50%)</span>
                <span className="font-mono font-semibold tabular-nums text-foreground">
                  {formatPrice(advanceARS, advanceUSD)}
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-12 w-full auto-contrast-accent font-semibold text-sm py-3 px-5 rounded-full flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
                <span>Enviar resumen por WhatsApp</span>
              </a>
              <p className="text-xs text-center text-muted-foreground">
                Abre WhatsApp con el detalle precargado, sin compromiso.
              </p>
            </div>

            <div className="pt-4 border-t border-border space-y-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-brand-text shrink-0" strokeWidth={1.5} />
                <span>3 rondas de ajuste estético incluidas</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-brand-text shrink-0" strokeWidth={1.5} />
                <span>Plazo estimado: {currentPlan.deliveryTime}</span>
              </div>
              <div className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-brand-text shrink-0" strokeWidth={1.5} />
                <span>Código propio sin comisiones por venta</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

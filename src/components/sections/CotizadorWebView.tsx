"use client";

import { useState } from "react";
import { brandConfig } from "@/config/brandConfig";
import { useApp } from "@/context/AppContext";
import {
  Calculator,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  Zap,
  RefreshCw,
} from "lucide-react";

export function CotizadorWebView() {
  const { formatPrice } = useApp();

  const [selectedPlanId, setSelectedPlanId] =
    useState<string>("b2b-whitelabel");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([
    "mod-sheets",
    "mod-dual-price",
  ]);
  const [clientType, setClientType] = useState<
    "pyme" | "mayorista" | "corporativo"
  >("mayorista");

  const currentPlan =
    brandConfig.webPlans.find((p) => p.id === selectedPlanId) ||
    brandConfig.webPlans[2];

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addonsTotalARS = selectedAddons.reduce((acc, addonId) => {
    const mod = brandConfig.addonModules.find((m) => m.id === addonId);
    return acc + (mod ? mod.priceARS : 0);
  }, 0);

  const addonsTotalUSD = selectedAddons.reduce((acc, addonId) => {
    const mod = brandConfig.addonModules.find((m) => m.id === addonId);
    return acc + (mod ? mod.priceUSD : 0);
  }, 0);

  const totalARS = currentPlan.priceARS + addonsTotalARS;
  const totalUSD = currentPlan.priceUSD + addonsTotalUSD;
  const advanceARS = Math.round(totalARS * 0.5);
  const advanceUSD = Math.round(totalUSD * 0.5);

  const addonsSelectedNames = selectedAddons
    .map((id) => brandConfig.addonModules.find((m) => m.id === id)?.name)
    .filter(Boolean);

  const waText = `SOLICITUD DE COTIZACIÓN WEB - ADREV
---------------------------------------
Tipo de negocio: ${clientType.toUpperCase()}
Plan base elegido: ${currentPlan.name}
Módulos adicionales (${selectedAddons.length}):
${
  addonsSelectedNames.length > 0
    ? addonsSelectedNames.map((name) => ` - ${name}`).join("\n")
    : " - Ninguno (solo plan base)"
}

Presupuesto estimado: ${formatPrice(totalARS, totalUSD)}
Anticipo al iniciar (50%): ${formatPrice(advanceARS, advanceUSD)}
Plazo estimado: ${currentPlan.deliveryTime}
---------------------------------------
Hola Agustín, armé esta estimación en el cotizador de ADREV y me gustaría coordinar los detalles.`;

  const waUrl = `https://wa.me/${brandConfig.brand.whatsapp}?text=${encodeURIComponent(
    waText
  )}`;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12">
      {/* Encabezado */}
      <section className="max-w-3xl space-y-3">
        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-text">
          <Calculator className="w-4 h-4" />
          <span>Cotizador Interactivo</span>
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-foreground">
          Calculá el presupuesto estimado de tu página web
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Elegí el tipo de sitio base, sumá solo las funciones que necesitás y
          envianos el resumen por WhatsApp para recibir una propuesta cerrada.
        </p>
      </section>

      {/* Grilla Configurador + Resumen */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-8">
          {/* Paso 1 */}
          <section className="bg-card border border-border rounded-2xl p-6 space-y-4">
            <div className="border-b border-border pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-text block">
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
                    className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      isSelected
                        ? "border-2 border-primary bg-accent/50"
                        : "border-border hover:border-primary/50 bg-background"
                    }`}
                  >
                    <div className="space-y-0.5">
                      <span className="font-bold text-sm text-foreground block">
                        {plan.name}
                      </span>
                      <span className="text-xs text-muted-foreground block">
                        {plan.tagline}
                      </span>
                    </div>
                    <div className="sm:text-right shrink-0">
                      <span className="text-sm font-extrabold text-brand-text block">
                        {formatPrice(plan.priceARS, plan.priceUSD)}
                      </span>
                      <span className="text-[11px] text-muted-foreground">
                        {plan.deliveryTime}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Paso 2 */}
          <section className="bg-card border border-border rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-text block">
                  Paso 2
                </span>
                <h2 className="text-lg font-bold text-foreground">
                  Sumá funciones opcionales
                </h2>
              </div>
              <span className="text-xs font-medium text-muted-foreground">
                {selectedAddons.length} seleccionados
              </span>
            </div>

            <div className="space-y-3">
              {brandConfig.addonModules.map((addon) => {
                const isChecked = selectedAddons.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    aria-pressed={isChecked}
                    className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      isChecked
                        ? "border-2 border-primary bg-accent/50"
                        : "border-border hover:border-primary/50 bg-background"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`w-5 h-5 rounded-md border mt-0.5 flex items-center justify-center shrink-0 ${
                          isChecked
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border"
                        }`}
                      >
                        {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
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

                    <span className="text-sm font-extrabold text-brand-text shrink-0 pl-8 sm:pl-0">
                      +{formatPrice(addon.priceARS, addon.priceUSD)}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Paso 3 */}
          <section className="bg-card border border-border rounded-2xl p-6 space-y-4">
            <div className="border-b border-border pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-text block">
                Paso 3
              </span>
              <h2 className="text-lg font-bold text-foreground">
                Tipo de negocio
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                { id: "pyme", label: "Comercio / PyME" },
                { id: "mayorista", label: "Distribuidora" },
                { id: "corporativo", label: "Empresa / Marca" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() =>
                    setClientType(t.id as "pyme" | "mayorista" | "corporativo")
                  }
                  aria-pressed={clientType === t.id}
                  className={`p-3 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                    clientType === t.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-secondary/50 text-muted-foreground hover:text-foreground"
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
          <div className="bg-card border-2 border-primary/50 rounded-2xl p-6 space-y-6 shadow-sm">
            <div className="border-b border-border pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-text block">
                Resumen estimado
              </span>
              <h2 className="text-xl font-extrabold text-foreground">
                Detalle de tu proyecto
              </h2>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-border">
                <span className="font-semibold text-foreground">
                  {currentPlan.name}
                </span>
                <span className="font-bold text-foreground">
                  {formatPrice(currentPlan.priceARS, currentPlan.priceUSD)}
                </span>
              </div>

              {selectedAddons.map((id) => {
                const mod = brandConfig.addonModules.find((m) => m.id === id);
                if (!mod) return null;
                return (
                  <div
                    key={id}
                    className="flex items-center justify-between text-muted-foreground gap-2"
                  >
                    <span className="truncate">+ {mod.name}</span>
                    <span className="font-semibold shrink-0">
                      {formatPrice(mod.priceARS, mod.priceUSD)}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="p-4 rounded-xl bg-secondary/70 border border-border space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-muted-foreground uppercase">
                  Total estimado
                </span>
                <span className="text-2xl font-extrabold text-brand-text">
                  {formatPrice(totalARS, totalUSD)}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border">
                <span>Anticipo sugerido (50%):</span>
                <span className="font-bold text-foreground">
                  {formatPrice(advanceARS, advanceUSD)}
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-primary hover:bg-primary-hover text-primary-foreground font-semibold text-sm py-3.5 px-5 rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enviar resumen por WhatsApp</span>
              </a>
              <p className="text-[11px] text-center text-muted-foreground">
                Sin compromiso. Se abre WhatsApp con el detalle precargado.
              </p>
            </div>

            <div className="pt-4 border-t border-border space-y-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-brand-text shrink-0" />
                <span>3 rondas de ajuste estético incluidas</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-brand-text shrink-0" />
                <span>Plazo estimado: {currentPlan.deliveryTime}</span>
              </div>
              <div className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-brand-text shrink-0" />
                <span>Código propio sin comisiones por venta</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
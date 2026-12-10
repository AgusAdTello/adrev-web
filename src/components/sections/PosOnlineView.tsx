"use client";

import { ArrowUpRight, MessageCircle } from "lucide-react";
import { ProductMediaShowcase } from "@/components/shared/ProductMediaShowcase";
import { brandConfig } from "@/config/brandConfig";
import { ADREV_ON_MEDIA } from "@/config/showcaseMedia";
import { useApp } from "@/context/AppContext";

const ARCHITECTURE_ITEMS = [
  {
    index: "01",
    title: "Datos aislados por empresa",
    description:
      "Cada comercio trabaja en su propio entorno separado en la base de datos. Nadie puede ver ni cruzar información de otro local.",
  },
  {
    index: "02",
    title: "Pantallas simultáneas bajo control",
    description:
      "El cupo de dispositivos activos se controla según tu plan y podés cerrar sesiones remotamente desde el panel.",
  },
  {
    index: "03",
    title: "Cambio de cajero por PIN de 4 dígitos",
    description:
      "Dos o más empleados pueden turnarse en la misma computadora en segundos dejando registrado quién cobró cada ticket.",
  },
  {
    index: "04",
    title: "Roles separados y arqueo ciego",
    description:
      "Los empleados venden y consultan stock sin ver costos de compra ni márgenes. Al cerrar turno, declaran efectivo sin ver el total esperado.",
  },
];

export function PosOnlineView() {
  const { formatPrice } = useApp();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-20">
      {/* 1. ENCABEZADO EDITORIAL */}
      <section className="max-w-3xl space-y-5 animate-hero-enter">
        <p className="font-mono text-xs font-medium text-brand-text">
          ADREV-ON · POS Web y Backoffice
        </p>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-tighter leading-[1.06] text-foreground">
          ADREV-ON: mostrador, stock y caja online desde cualquier navegador
        </h1>

        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Entrás desde Chrome o Safari en tu computadora, tablet o teléfono sin
          instalar nada. Seguís la caja del local en vivo, controlás varias
          sucursales y manejás permisos claros por empleado.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href={brandConfig.adrevOn.url}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-12 auto-contrast-accent px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2 hover:opacity-90 transition-opacity"
          >
            <span>Abrir ADREV-ON</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
          </a>

          <a
            href={brandConfig.adrevOn.plansUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-12 bg-card hover:bg-surface-elevated border border-border px-6 py-3 rounded-full text-sm font-semibold text-foreground inline-flex items-center gap-2 transition-colors"
          >
            <span>Simular planes en /planes</span>
            <ArrowUpRight className="w-4 h-4 text-brand-text" strokeWidth={1.5} />
          </a>
        </div>
      </section>

      {/* 2. CAPTURAS REALES DEL SISTEMA */}
      <section className="space-y-6">
        <div className="space-y-1.5">
          <p className="font-mono text-xs font-medium text-brand-text">
            Capturas reales
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Recorré las pantallas del sistema en producción
          </h2>
        </div>

        <ProductMediaShowcase items={ADREV_ON_MEDIA} />
      </section>

      {/* 3. PLANES SINCRONIZADOS CON ADREV-ON */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="font-mono text-xs font-medium text-brand-text">
              Planes y precios
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Pagás según las pantallas simultáneas que usás
            </h2>
            <p className="text-sm text-muted-foreground">
              En la calculadora de ADREV-ON podés sumar pantallas, dueños,
              encargados o cajeros adicionales.
            </p>
          </div>

          <a
            href={brandConfig.adrevOn.plansUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-11 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-text hover:underline self-start sm:self-auto"
          >
            <span>Abrir calculadora completa</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
          </a>
        </div>

        <div className="border-y border-border divide-y divide-border bg-card rounded-2xl border-x overflow-hidden">
          {brandConfig.adrevOn.plans.map((plan) => {
            const waMsg = `Hola Agustín, quiero consultar por el ${plan.name} de ADREV-ON (${formatPrice(
              plan.priceARS,
              plan.priceUSD
            )}/mes).`;
            const waUrl = `https://wa.me/${brandConfig.brand.whatsapp}?text=${encodeURIComponent(
              waMsg
            )}`;

            return (
              <article
                key={plan.code}
                className="p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start lg:items-center"
              >
                <div className="lg:col-span-4 space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-lg font-bold text-foreground">
                      {plan.name}
                    </h3>
                    {plan.highlighted ? (
                      <span className="rounded-full bg-brand-accent-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand-text">
                        Recomendado
                      </span>
                    ) : null}
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {plan.tagline}
                  </p>
                </div>

                <div className="lg:col-span-3 space-y-1 text-xs text-foreground">
                  <p className="font-mono font-semibold text-brand-text">
                    {plan.screensLabel}
                  </p>
                  <p className="text-muted-foreground">
                    {plan.includedOwners} dueño, {plan.includedManagers}{" "}
                    encargado(s), {plan.includedEmployees} cajeros incluidos
                  </p>
                </div>

                <div className="lg:col-span-2 lg:text-right">
                  <span className="font-mono text-xl font-bold tabular-nums text-foreground">
                    {formatPrice(plan.priceARS, plan.priceUSD)}
                  </span>
                  <span className="text-xs text-muted-foreground"> / mes</span>
                </div>

                <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-2">
                  <a
                    href={`${brandConfig.adrevOn.plansUrl}?plan=${plan.code}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-11 auto-contrast-accent px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 hover:opacity-90 transition-opacity"
                  >
                    <span>Elegir en ADREV-ON</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </a>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Consultar ${plan.name} por WhatsApp`}
                    className="min-h-11 border border-border bg-background hover:bg-surface-elevated px-3.5 py-2 rounded-full text-xs font-medium text-foreground inline-flex items-center gap-1.5 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. ARQUITECTURA Y CONTROL OPERATIVO */}
      <section className="pt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 space-y-2">
          <p className="font-mono text-xs font-medium text-brand-text">
            Seguridad operativa
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Pensado para cuidar la caja cuando no estás en el local
          </h2>
        </div>

        <div className="lg:col-span-8 border-t border-border divide-y divide-border">
          {ARCHITECTURE_ITEMS.map((item) => (
            <div
              key={item.index}
              className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2"
            >
              <div className="sm:col-span-5 flex items-baseline gap-3">
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {item.index}
                </span>
                <h3 className="text-sm font-semibold text-foreground">
                  {item.title}
                </h3>
              </div>
              <p className="sm:col-span-7 text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

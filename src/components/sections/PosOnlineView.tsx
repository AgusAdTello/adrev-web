"use client";

import { ArrowUpRight, MessageCircle } from "lucide-react";
import { AdrevLogo } from "@/components/brand/AdrevLogo";
import { ProductMediaShowcase } from "@/components/shared/ProductMediaShowcase";
import { brandConfig } from "@/config/brandConfig";
import { ADREV_ON_MEDIA } from "@/config/showcaseMedia";
import { useApp } from "@/context/AppContext";

const ARCHITECTURE_ITEMS = [
  {
    index: "01",
    title: "Datos aislados por empresa",
    description:
      "Cada comercio trabaja en su propio entorno separado en la base de datos (PostgreSQL + RLS). Nadie puede ver ni cruzar información de otro local.",
  },
  {
    index: "02",
    title: "Pantallas simultáneas bajo control",
    description:
      "El cupo de dispositivos activos se controla según tu plan y podés cerrar sesiones remotamente desde el panel.",
  },
  {
    index: "03",
    title: "Usuario y clave propios por empleado",
    description:
      "Cada cajero ingresa con su usuario y contraseña para operar solo con sus permisos, con cambio rápido de sesión desde la barra superior.",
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
    <div>
      {/* BANDA CARBÓN: ENCABEZADO + CAPTURAS REALES */}
      <section data-band="carbon" className="border-b border-border bg-background">
        <div className="mx-auto max-w-6xl border-x border-border">
          <div className="p-6 sm:p-10 lg:p-12 border-b border-border space-y-5 animate-hero-enter">
            <div className="flex flex-wrap items-center gap-3">
              <AdrevLogo variant="on" className="h-6 w-auto text-foreground" />
              <span className="font-mono text-xs text-muted-foreground">
                · POS Web y Backoffice Multi-Sucursal
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tighter leading-[1.06] text-foreground max-w-4xl">
              Mostrador, stock y caja online desde cualquier navegador
            </h1>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-3xl">
              Entrás desde Chrome o Safari en tu computadora, tablet o teléfono sin
              instalar nada (también instalable como PWA). Seguís la caja en vivo,
              controlás varias sucursales y manejás permisos claros por empleado.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={brandConfig.adrevOn.url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 auto-contrast-accent px-6 py-2.5 text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <span>Abrir adrev.on</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
              </a>

              <a
                href={brandConfig.adrevOn.plansUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 bg-card hover:bg-surface-elevated border border-border px-6 py-2.5 text-sm font-medium text-foreground inline-flex items-center gap-2 transition-colors"
              >
                <span>Simular planes en /planes</span>
                <ArrowUpRight className="w-4 h-4 text-brand-accent" strokeWidth={1.6} />
              </a>
            </div>
          </div>

          <div className="p-4 sm:p-8 lg:p-10 space-y-4">
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-wider text-brand-text">
                Capturas reales
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Recorré el sistema real por dentro
              </h2>
            </div>

            <ProductMediaShowcase items={ADREV_ON_MEDIA} />
          </div>
        </div>
      </section>

      {/* BANDA PIEDRA: PLANES SINCRONIZADOS + ARQUITECTURA */}
      <section data-band="stone" className="bg-background">
        <div className="mx-auto max-w-6xl border-x border-border">
          <div className="border-b border-border p-6 sm:p-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-wider text-brand-text">
                Planes y precios
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Pagás según las pantallas simultáneas que usás
              </h2>
              <p className="text-sm text-muted-foreground">
                7 días de prueba gratis exclusivos en Plan Inicial. Además podés pagar mensual o{" "}
                <strong className="font-semibold text-foreground">anual con 15% OFF</strong> y sumar pantallas o roles.
              </p>
            </div>

            <a
              href={brandConfig.adrevOn.plansUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-10 border border-border bg-card hover:bg-surface-elevated px-4 py-2 inline-flex items-center gap-1.5 text-xs font-semibold text-foreground self-start sm:self-auto transition-colors"
            >
              <span>Abrir calculadora completa</span>
              <ArrowUpRight className="w-4 h-4 text-brand-accent" strokeWidth={1.75} />
            </a>
          </div>

          <div className="divide-y divide-border bg-card">
            {brandConfig.adrevOn.plans.map((plan) => {
              const waMsg = `Hola Agustín, quiero consultar por el ${plan.name} de adrev.on (${formatPrice(
                plan.priceARS,
                plan.priceUSD
              )}/mes).`;
              const waUrl = `https://wa.me/${brandConfig.brand.whatsapp}?text=${encodeURIComponent(
                waMsg
              )}`;

              return (
                <article
                  key={plan.code}
                  className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start lg:items-center"
                >
                  <div className="lg:col-span-4 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-lg font-bold text-foreground">
                        {plan.name}
                      </h3>
                      {plan.trialDays && plan.trialDays > 0 ? (
                        <span className="border border-border bg-brand-accent-soft px-2 py-0.5 font-mono text-[11px] font-semibold text-brand-text">
                          {plan.trialDays} días gratis
                        </span>
                      ) : null}
                      {plan.highlighted ? (
                        <span className="border border-border bg-brand-accent-soft px-2 py-0.5 font-mono text-[11px] font-semibold text-brand-text">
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
                      className="min-h-10 auto-contrast-accent px-4 py-2 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Elegir en adrev.on</span>
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </a>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Consultar ${plan.name} por WhatsApp`}
                      className="min-h-10 border border-border bg-background hover:bg-surface-elevated px-3.5 py-2 text-xs font-medium text-foreground inline-flex items-center gap-1.5 transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="border-t border-border grid grid-cols-1 divide-y divide-border lg:grid-cols-12 lg:divide-y-0 lg:divide-x">
            <div className="p-6 sm:p-10 lg:col-span-4 space-y-2 bg-card/35">
              <p className="font-mono text-xs uppercase tracking-wider text-brand-text">
                Seguridad operativa
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Pensado para cuidar la caja cuando no estás en el local
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-border">
              {ARCHITECTURE_ITEMS.map((item) => (
                <div
                  key={item.index}
                  className="p-6 sm:px-8 grid grid-cols-1 sm:grid-cols-12 gap-2"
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
          </div>
        </div>
      </section>
    </div>
  );
}

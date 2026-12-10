"use client";

import {
  ArrowUpRight,
  Check,
  KeyRound,
  Lock,
  MessageCircle,
  MonitorSmartphone,
  ShieldCheck,
  Store,
} from "lucide-react";
import { brandConfig } from "@/config/brandConfig";
import { useApp } from "@/context/AppContext";
import { AdrevOnPreview } from "@/components/previews/AdrevOnPreview";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Aislamiento por comercio",
    description:
      "Cada negocio opera en su entorno separado a nivel de base de datos, sin cruce de información.",
  },
  {
    icon: MonitorSmartphone,
    title: "Pantallas simultáneas controladas",
    description:
      "Cupo claro según el plan elegido, con verificación activa y cierre remoto de dispositivos.",
  },
  {
    icon: KeyRound,
    title: "Cambio de cajero por PIN",
    description:
      "Rotá empleados en el mismo mostrador con PIN de 4 dígitos y trazabilidad exacta por ticket.",
  },
  {
    icon: Lock,
    title: "Roles y arqueo ciego",
    description:
      "Solo el dueño ve costos y márgenes. Al cerrar turno, el cajero declara sin ver el esperado.",
  },
];

export function PosOnlineView() {
  const { formatPrice } = useApp();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-20">
      {/* 1. ENCABEZADO ADREV-ON */}
      <section className="max-w-3xl space-y-5 animate-hero-enter">
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/75 px-3.5 py-1.5 text-xs font-semibold text-brand-text">
          <Store className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>ADREV-ON · POS Web y Backoffice Multi-Sucursal</span>
        </p>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.02em] leading-[1.08] text-foreground">
          ADREV-ON: ventas, caja e inventario online en tiempo real
        </h1>

        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Entrás desde Chrome o Safari en tu computadora, tablet o teléfono sin
          instalar programas. Controlá mostradores, sucursales y cierres de
          caja desde una sola cuenta.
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
            className="min-h-12 glass-surface hover:bg-surface-elevated px-6 py-3 rounded-full text-sm font-semibold text-foreground inline-flex items-center gap-2 transition-colors"
          >
            <span>Ver calculadora en /planes</span>
            <ArrowUpRight className="w-4 h-4 text-brand-text" strokeWidth={1.5} />
          </a>
        </div>
      </section>

      {/* 2. PREVIEW INTERACTIVO DE MÓDULOS */}
      <section className="space-y-6">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-brand-text">
            Explorá el sistema
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
            Cuatro módulos integrados sin planillas paralelas
          </h2>
        </div>

        <AdrevOnPreview />
      </section>

      {/* 3. PLANES SINCRONIZADOS CON ADREV-ON */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-brand-text">
              Planes de ADREV-ON
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Pagás por las pantallas simultáneas que usás
            </h2>
            <p className="text-sm text-muted-foreground">
              Podés sumar pantallas, dueños, encargados o cajeros adicionales en
              el simulador de ADREV-ON.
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                className={`glass-surface rounded-[22px] p-6 flex flex-col justify-between gap-6 ${
                  plan.highlighted ? "border-primary/60" : ""
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-foreground">
                      {plan.name}
                    </h3>
                    {plan.highlighted ? (
                      <span className="rounded-full bg-brand-accent-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand-text">
                        Más elegido
                      </span>
                    ) : null}
                  </div>

                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {plan.tagline}
                  </p>

                  <div className="rounded-xl border border-border bg-background/55 p-4">
                    <span className="font-mono text-2xl font-bold tabular-nums text-brand-text">
                      {formatPrice(plan.priceARS, plan.priceUSD)}
                    </span>
                    <span className="text-xs text-muted-foreground"> / mes</span>
                    <p className="font-mono text-xs text-foreground mt-1.5">
                      {plan.screensLabel}
                    </p>
                  </div>

                  <ul className="space-y-2 text-xs text-foreground">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-brand-text shrink-0" strokeWidth={1.75} />
                      <span>
                        {plan.includedOwners} dueño, {plan.includedManagers}{" "}
                        encargado(s), {plan.includedEmployees} cajeros incluidos
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-brand-text shrink-0" strokeWidth={1.75} />
                      <span>Cambio por PIN y arqueo ciego de caja</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-brand-text shrink-0" strokeWidth={1.75} />
                      <span>Acceso inmediato desde navegador</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-2 pt-4 border-t border-border">
                  <a
                    href={`${brandConfig.adrevOn.plansUrl}?plan=${plan.code}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-11 w-full auto-contrast-accent rounded-full text-xs font-semibold flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
                  >
                    <span>Configurar en ADREV-ON</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </a>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-11 w-full rounded-full border border-border bg-card/70 hover:bg-surface-elevated text-xs font-medium text-foreground flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-brand-text" strokeWidth={1.5} />
                    <span>Consultar por WhatsApp</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. PILARES DE ARQUITECTURA */}
      <section className="space-y-6 pt-8 border-t border-border">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-brand-text">
            Seguridad operativa
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
            Control real de tu caja y tus permisos
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="glass-surface rounded-[20px] p-5 space-y-3"
              >
                <div className="w-9 h-9 rounded-xl bg-brand-accent-soft text-brand-text flex items-center justify-center">
                  <Icon className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <h3 className="text-sm font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

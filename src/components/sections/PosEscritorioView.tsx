"use client";

import { ArrowRight } from "lucide-react";
import { AdrevLogo } from "@/components/brand/AdrevLogo";
import { ProductMediaShowcase } from "@/components/shared/ProductMediaShowcase";
import { brandConfig } from "@/config/brandConfig";
import { POS_ESCRITORIO_MEDIA } from "@/config/showcaseMedia";
import { useApp } from "@/context/AppContext";

const PILLARS = [
  {
    index: "01",
    title: "100% sin internet",
    description:
      "Productos y ventas se guardan en tu computadora. Si se corta internet en el local, seguís cobrando normalmente.",
  },
  {
    index: "02",
    title: "Por unidad o por kilo",
    description:
      "Pensado para almacenes, fiambrerías, queserías, dietéticas y químicas con artículos fraccionados.",
  },
  {
    index: "03",
    title: "Roles y control de caja",
    description:
      "Perfiles separados para dueño y empleados, con registro de ventas, anulaciones y ajustes de stock.",
  },
  {
    index: "04",
    title: "Tickets PDF y reportes Excel",
    description:
      "Emití comprobantes con el logo de tu comercio y exportá tus cierres por día o por mes.",
  },
];

export function PosEscritorioView() {
  const { formatPrice } = useApp();

  return (
    <div>
      {/* BANDA CARBÓN: ENCABEZADO + RECORRIDO */}
      <section data-band="carbon" className="border-b border-border bg-background">
        <div className="mx-auto max-w-6xl border-x border-border">
          <div className="p-6 sm:p-10 lg:p-12 border-b border-border space-y-5 animate-hero-enter">
            <div className="flex flex-wrap items-center gap-3">
              <AdrevLogo variant="pos" className="h-6.5 w-auto text-foreground" />
              <span className="font-mono text-xs text-muted-foreground">
                · Programa instalable para Windows
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tighter leading-[1.06] text-foreground max-w-4xl">
              Cobro rápido en mostrador sin depender de internet
            </h1>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-3xl">
              Un programa liviano instalado en la computadora de tu local. Abre en
              segundos, no se frena si falla la conexión y te permite llevar stock,
              precios y caja todos los días.
            </p>
          </div>

          <div className="p-4 sm:p-8 lg:p-10 space-y-4">
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-wider text-brand-text">
                Módulos del programa
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Recorrido por las funciones de mostrador
              </h2>
            </div>

            <ProductMediaShowcase
              items={POS_ESCRITORIO_MEDIA}
              emptyNotice="Capturas de la última compilación disponibles a pedido por WhatsApp o videollamada."
            />
          </div>
        </div>
      </section>

      {/* BANDA PIEDRA: QUÉ RESUELVE + LICENCIAS + EXPERIENCIAS */}
      <section data-band="stone" className="bg-background">
        <div className="mx-auto max-w-6xl border-x border-border">
          <div className="grid grid-cols-1 divide-y divide-border lg:grid-cols-12 lg:divide-y-0 lg:divide-x border-b border-border">
            <div className="p-6 sm:p-10 lg:col-span-4 space-y-2 bg-card/35">
              <p className="font-mono text-xs uppercase tracking-wider text-brand-text">
                Operación diaria
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Hecho para locales que no pueden frenar
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-border">
              {PILLARS.map((item) => (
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

          <div className="border-b border-border p-6 sm:p-10 space-y-1">
            <p className="font-mono text-xs uppercase tracking-wider text-brand-text">
              Modalidades de licencia
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Elegí entre abono mensual o pago único definitivo
            </h2>
          </div>

          <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-2 md:divide-y-0 md:divide-x border-b border-border bg-card">
            {brandConfig.posPlans.map((plan) => {
              const waMsg = `Hola Agustín, quiero consultar por "${plan.name}" de adrev.pos Escritorio (${formatPrice(
                plan.priceARS,
                plan.priceUSD
              )}).`;
              const waUrl = `https://wa.me/${brandConfig.brand.whatsapp}?text=${encodeURIComponent(
                waMsg
              )}`;

              return (
                <article
                  key={plan.id}
                  className="p-6 sm:p-8 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <span className="inline-block border border-border bg-brand-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-brand-text">
                      {plan.badge}
                    </span>

                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                        {plan.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {plan.description}
                      </p>
                    </div>

                    <div className="p-4 bg-background border border-border flex items-baseline justify-between gap-2">
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground block">
                          Valor de la licencia
                        </span>
                        <span className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-foreground">
                          {formatPrice(plan.priceARS, plan.priceUSD)}
                        </span>
                      </div>
                      <span className="text-xs font-mono text-muted-foreground">
                        {plan.billingType}
                      </span>
                    </div>

                    <ul className="space-y-2 text-sm text-foreground border-t border-border pt-4">
                      {plan.features.map((feat) => (
                        <li key={feat} className="leading-relaxed">
                          · {feat}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 border-t border-border">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-11 w-full auto-contrast-accent font-semibold text-sm py-2.5 px-4 flex items-center justify-center gap-2 transition-colors"
                    >
                      <span>Solicitar información por WhatsApp</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="p-6 sm:p-10 border-b border-border space-y-1">
            <p className="font-mono text-xs uppercase tracking-wider text-brand-text">
              Experiencias en locales
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Comercios de atención rápida
            </h2>
          </div>

          <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-2 md:divide-y-0 md:divide-x bg-card/55">
            <article className="p-6 sm:p-8 space-y-3">
              <div className="border-b border-border pb-3">
                <h3 className="font-semibold text-base text-foreground">
                  Fiambrería y Lácteos Don Bosco
                </h3>
                <p className="text-xs font-mono text-muted-foreground">
                  Mostrador con productos pesables · Zona Oeste
                </p>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Con fila en el mostrador cargan los gramos de queso o fiambre, el
                programa calcula el importe al instante y emite el ticket sin
                demoras de red.
              </p>
            </article>

            <article className="p-6 sm:p-8 space-y-3">
              <div className="border-b border-border pb-3">
                <h3 className="font-semibold text-base text-foreground">
                  Minimercado La Esquina
                </h3>
                <p className="text-xs font-mono text-muted-foreground">
                  Almacén minorista · Licencia definitiva
                </p>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Siguieron cobrando con normalidad durante cortes de internet en la
                zona y usan las alertas de stock mínimo para reponer a tiempo.
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}

"use client";

import {
  ArrowRight,
  Check,
  FileSpreadsheet,
  Monitor,
  Receipt,
  Scale,
  ShieldCheck,
  WifiOff,
} from "lucide-react";
import { brandConfig } from "@/config/brandConfig";
import { useApp } from "@/context/AppContext";
import { DesktopPosPreview } from "@/components/previews/DesktopPosPreview";

export function PosEscritorioView() {
  const { formatPrice } = useApp();

  const pillars = [
    {
      icon: WifiOff,
      title: "100% sin internet",
      description:
        "Productos y ventas se guardan en tu PC. Si se corta internet en el local, seguís cobrando normalmente.",
    },
    {
      icon: Scale,
      title: "Por unidad o por kilo",
      description:
        "Pensado para almacenes, fiambrerías, queserías, dietéticas y químicas con artículos fraccionados.",
    },
    {
      icon: ShieldCheck,
      title: "Roles y control de caja",
      description:
        "Perfiles separados para dueño y empleados, con registro de ventas, anulaciones y ajustes de stock.",
    },
    {
      icon: Receipt,
      title: "Tickets PDF y reportes Excel",
      description:
        "Emití comprobantes con el logo de tu comercio y exportá tus cierres por día o por mes.",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-20">
      {/* 1. ENCABEZADO */}
      <section className="max-w-3xl space-y-5 animate-hero-enter">
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/75 px-3.5 py-1.5 text-xs font-semibold text-brand-text">
          <Monitor className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>Programa instalable para Windows</span>
        </p>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.02em] leading-[1.08] text-foreground">
          POS Escritorio: cobro rápido en mostrador sin depender de internet
        </h1>

        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Un programa liviano instalado en la computadora de tu local. Abre en
          segundos, no se frena si falla la conexión y te permite llevar stock,
          precios y caja todos los días.
        </p>
      </section>

      {/* 2. PILARES */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {pillars.map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.title}
              className="glass-surface rounded-[20px] p-5 space-y-3"
            >
              <div className="w-9 h-9 rounded-xl bg-brand-accent-soft text-brand-text flex items-center justify-center">
                <Icon className="w-4 h-4" strokeWidth={1.5} />
              </div>
              <h2 className="text-sm font-semibold text-foreground">
                {item.title}
              </h2>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </article>
          );
        })}
      </section>

      {/* 3. VISTA INTERACTIVA */}
      <section className="space-y-6">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-brand-text">
            Vista interactiva del mostrador
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
            Diseñado para cobrar en segundos
          </h2>
        </div>

        <DesktopPosPreview />
      </section>

      {/* 4. LICENCIAS Y PRECIOS */}
      <section className="space-y-6">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-brand-text">
            Modalidades de licencia
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
            Elegí entre abono mensual o pago único definitivo
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {brandConfig.posPlans.map((plan) => {
            const waMsg = `Hola Agustín, quiero consultar por "${plan.name}" de ADREV POS Escritorio (${formatPrice(
              plan.priceARS,
              plan.priceUSD
            )}).`;
            const waUrl = `https://wa.me/${brandConfig.brand.whatsapp}?text=${encodeURIComponent(
              waMsg
            )}`;

            return (
              <article
                key={plan.id}
                className={`glass-surface rounded-[22px] p-6 sm:p-7 flex flex-col justify-between ${
                  plan.highlighted ? "border-primary/60" : ""
                }`}
              >
                <div className="space-y-4">
                  <span className="inline-block text-[11px] font-semibold px-3 py-1 rounded-full bg-brand-accent-soft text-brand-text">
                    {plan.badge}
                  </span>

                  <div>
                    <h3 className="text-2xl font-bold text-foreground">
                      {plan.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {plan.description}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-background/55 border border-border flex items-baseline justify-between gap-2">
                    <div>
                      <span className="text-xs text-muted-foreground block">
                        Valor de la licencia
                      </span>
                      <span className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-brand-text">
                        {formatPrice(plan.priceARS, plan.priceUSD)}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-muted-foreground">
                      {plan.billingType}
                    </span>
                  </div>

                  <ul className="space-y-2 text-sm text-foreground">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className="w-4 h-4 text-brand-text shrink-0 mt-0.5"
                          strokeWidth={1.75}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-border">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-11 w-full auto-contrast-accent font-semibold text-sm py-3 px-4 rounded-full flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                  >
                    <span>Solicitar información por WhatsApp</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. EXPERIENCIAS DE MOSTRADOR */}
      <section className="space-y-6 pt-8 border-t border-border">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-brand-text">
            Experiencias en locales
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
            Comercios de atención rápida
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="glass-surface rounded-[22px] p-6 space-y-3">
            <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
              <div>
                <h3 className="font-semibold text-base text-foreground">
                  Fiambrería y Lácteos Don Bosco
                </h3>
                <p className="text-xs text-muted-foreground">
                  Mostrador con productos pesables · Zona Oeste
                </p>
              </div>
              <FileSpreadsheet className="w-4 h-4 text-brand-text shrink-0" strokeWidth={1.5} />
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Con fila en el mostrador cargan los gramos de queso o fiambre, el
              programa calcula el importe al instante y emite el ticket sin
              demoras de red.
            </p>
          </article>

          <article className="glass-surface rounded-[22px] p-6 space-y-3">
            <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
              <div>
                <h3 className="font-semibold text-base text-foreground">
                  Minimercado La Esquina
                </h3>
                <p className="text-xs text-muted-foreground">
                  Almacén minorista · Licencia definitiva
                </p>
              </div>
              <WifiOff className="w-4 h-4 text-brand-text shrink-0" strokeWidth={1.5} />
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Siguieron cobrando con normalidad durante cortes de internet en la
              zona y usan las alertas de stock mínimo para reponer a tiempo.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}

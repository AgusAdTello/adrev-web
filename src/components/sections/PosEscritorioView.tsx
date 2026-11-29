"use client";

import { brandConfig } from "@/config/brandConfig";
import { useApp } from "@/context/AppContext";
import { ScreenshotFrame } from "@/components/shared/ScreenshotFrame";
import {
  Monitor,
  WifiOff,
  Scale,
  ShieldCheck,
  Receipt,
  CheckCircle2,
  ArrowRight,
  FileSpreadsheet,
} from "lucide-react";

export function PosEscritorioView() {
  const { formatPrice } = useApp();

  const pillars = [
    {
      icon: WifiOff,
      title: "100% sin internet",
      description:
        "Todos tus productos y ventas se guardan en tu PC. Si se corta internet en el local, seguís cobrando normalmente.",
    },
    {
      icon: Scale,
      title: "Productos por unidad o por kilo",
      description:
        "Pensado para almacenes, fiambrerías, queserías, dietéticas y químicas que venden artículos fraccionados.",
    },
    {
      icon: ShieldCheck,
      title: "Roles y control de caja",
      description:
        "Perfiles separados para dueño y empleados, con registro de cada venta, anulación y cambio de stock.",
    },
    {
      icon: Receipt,
      title: "Tickets PDF y reportes Excel",
      description:
        "Emití comprobantes con el logo de tu negocio y exportá tus ventas filtradas por día o por mes.",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-20">
      {/* 1. ENCABEZADO */}
      <section className="max-w-3xl space-y-4">
        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-text">
          <Monitor className="w-4 h-4" />
          <span>Sistema de Gestión · Programa Instalable (Windows)</span>
        </p>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-foreground">
          POS Escritorio: velocidad en mostrador y cobro sin depender de
          internet
        </h1>

        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Un programa liviano instalado directamente en la computadora de tu
          local. Abre en segundos, nunca se frena por problemas de conexión y te
          ayuda a controlar stock, precios y caja todos los días.
        </p>
      </section>

      {/* 2. PILARES PRINCIPALES */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {pillars.map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.title}
              className="bg-card border border-border rounded-2xl p-6 space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-accent text-brand-text flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <h2 className="text-base font-bold text-foreground">
                {item.title}
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </article>
          );
        })}
      </section>

      {/* 3. MARCO LISTO PARA CAPTURAS REALES DEL POS ESCRITORIO */}
      <section className="space-y-6">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-text">
            Vista del programa
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
            Diseñado para cobrar en segundos sin vueltas
          </h2>
          <p className="text-sm text-muted-foreground">
            Estamos finalizando las últimas mejoras visuales de la nueva
            versión. Muy pronto vas a ver aquí las capturas reales del sistema.
          </p>
        </div>

        {/* Cuando tengas tu captura, guardala en public/images/pos-escritorio.webp y agregá imageSrc="/images/pos-escritorio.webp" */}
        <ScreenshotFrame
          title="ADREV POS Escritorio"
          windowLabel="ADREV POS · Aplicación de Escritorio Windows"
          imageAlt="Pantalla principal de cobro y control de stock de ADREV POS Escritorio"
          caption="Software nativo para Windows con base de datos local, lector de código de barras y respaldo simple."
          highlights={[
            "Pantalla de cobro rápida compatible con lector de código de barras y teclado.",
            "Cálculo automático para productos pesables por gramos o kilos.",
            "Alerta visual en rojo cuando un artículo llega al stock mínimo.",
            "Exportación de cierres de caja y movimientos a Excel en un clic.",
          ]}
        />
      </section>

      {/* 4. LICENCIAS Y PRECIOS */}
      <section className="space-y-6">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-text">
            Modalidades de licencia
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
            Elegí entre abono mensual o pago único definitivo
          </h2>
          <p className="text-sm text-muted-foreground">
            Sin costos sorpresa ni comisiones sobre tus ventas.
          </p>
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
                className={`bg-card rounded-2xl p-7 border flex flex-col justify-between shadow-xs ${
                  plan.highlighted
                    ? "border-2 border-primary"
                    : "border-border hover:border-primary/50"
                } transition-colors`}
              >
                <div className="space-y-4">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-accent text-accent-foreground">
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

                  <div className="p-4 rounded-xl bg-secondary/70 border border-border flex items-baseline justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-semibold uppercase text-muted-foreground block">
                        Valor de la licencia
                      </span>
                      <span className="text-2xl sm:text-3xl font-extrabold text-brand-text">
                        {formatPrice(plan.priceARS, plan.priceUSD)}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-muted-foreground">
                      {plan.billingType}
                    </span>
                  </div>

                  <ul className="space-y-2.5 text-sm text-foreground">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-brand-text shrink-0 mt-0.5" />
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
                    className="w-full bg-primary hover:bg-primary-hover text-primary-foreground font-semibold text-sm py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>Solicitar información por WhatsApp</span>
                    <ArrowRight className="w-4 h-4" />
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
          <p className="text-xs font-bold uppercase tracking-widest text-brand-text">
            Experiencias en locales
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
            Ideal para comercios de atención rápida
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="bg-card border border-border rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
              <div>
                <h3 className="font-bold text-base text-foreground">
                  Fiambrería y Lácteos Don Bosco
                </h3>
                <p className="text-xs text-muted-foreground">
                  Mostrador con productos pesables · Zona Oeste
                </p>
              </div>
              <FileSpreadsheet className="w-4 h-4 text-brand-text shrink-0" />
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              &ldquo;Con fila en el mostrador no podés esperar a que cargue una
              web. El programa abre al instante, cargamos los gramos de queso o
              fiambre, calcula el precio y emite el ticket sin demoras.&rdquo;
            </p>
          </article>

          <article className="bg-card border border-border rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
              <div>
                <h3 className="font-bold text-base text-foreground">
                  Minimercado La Esquina
                </h3>
                <p className="text-xs text-muted-foreground">
                  Almacén minorista · Licencia definitiva
                </p>
              </div>
              <WifiOff className="w-4 h-4 text-brand-text shrink-0" />
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              &ldquo;Tuvimos cortes de internet en la zona y seguimos cobrando
              como si nada. Además las alertas de stock mínimo nos avisan antes
              de quedarnos sin mercadería de rotación diaria.&rdquo;
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
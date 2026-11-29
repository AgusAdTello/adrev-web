"use client";

import { useState } from "react";
import { brandConfig } from "@/config/brandConfig";
import { useApp } from "@/context/AppContext";
import { ScreenshotFrame } from "@/components/shared/ScreenshotFrame";
import {
  Cloud,
  Smartphone,
  Users,
  Percent,
  BookOpen,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
} from "lucide-react";

export function PosOnlineView() {
  const { formatPrice } = useApp();
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">(
    "monthly"
  );

  const pillars = [
    {
      icon: Smartphone,
      title: "Desde cualquier dispositivo",
      description:
        "Entrás por el navegador desde tu celular, tablet o computadora sin instalar programas pesados.",
    },
    {
      icon: Users,
      title: "Varios usuarios en simultáneo",
      description:
        "Tus empleados cobran en el local mientras vos mirás la caja y el stock actualizado en tiempo real.",
    },
    {
      icon: Percent,
      title: "Aumentos masivos por rubro",
      description:
        "Actualizá todos los precios de una categoría por porcentaje en segundos y sin errores manuales.",
    },
    {
      icon: BookOpen,
      title: "Libreta digital de fiados",
      description:
        "Llevá las cuentas corrientes de tus clientes ordenadas con historial de entregas y saldos al día.",
    },
  ];

  const discount = billingCycle === "annual" ? 0.8 : 1;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-20">
      {/* 1. ENCABEZADO */}
      <section className="max-w-3xl space-y-4">
        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-text">
          <Cloud className="w-4 h-4" />
          <span>Sistema de Gestión Online · En el Navegador</span>
        </p>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-foreground">
          POS Web: controlá ventas, caja y stock desde tu celular sin instalar
          nada
        </h1>

        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Un sistema de gestión comercial 100% online. Abrís el navegador en tu
          mostrador o en tu teléfono y tenés tus precios, ventas, turnos y
          cuentas corrientes sincronizados en la nube.
        </p>
      </section>

      {/* 2. PILARES ONLINE */}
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

      {/* 3. MARCO LISTO PARA CAPTURAS REALES DEL POS WEB */}
      <section className="space-y-6">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-text">
            Vista del sistema online
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
            Simple de usar en mostrador y claro para controlar a distancia
          </h2>
          <p className="text-sm text-muted-foreground">
            Cuando terminemos la actualización en curso, vas a poder ver aquí
            las capturas reales tanto de escritorio como de celular.
          </p>
        </div>

        {/* Cuando tengas tu captura, guardala en public/images/pos-web.webp y agregá imageSrc="/images/pos-web.webp" */}
        <ScreenshotFrame
          title="ADREV POS Web"
          windowLabel="Aplicación Web · Acceso desde Chrome, Edge o Safari"
          imageAlt="Panel de gestión de ventas online ADREV POS Web"
          caption="Acceso seguro por HTTPS con respaldo automático diario y soporte para múltiples cajas."
          highlights={[
            "Panel rápido para registrar ventas en efectivo, QR, transferencia o tarjeta.",
            "Cierre de caja por turno con diferencia automática.",
            "Actualización de precios por porcentaje para todo un rubro en un clic.",
            "Control de ventas del día desde el teléfono estés donde estés.",
          ]}
        />
      </section>

      {/* 4. PLANES CON TOGGLE FUNCIONAL MENSUAL / ANUAL */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-text">
              Planes mensuales y anuales
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
              Suscripciones flexibles sin permanencia
            </h2>
          </div>

          <div
            role="group"
            aria-label="Frecuencia de facturación"
            className="inline-flex items-center p-1 rounded-xl bg-secondary border border-border self-start sm:self-auto"
          >
            <button
              type="button"
              onClick={() => setBillingCycle("monthly")}
              aria-pressed={billingCycle === "monthly"}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                billingCycle === "monthly"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Mensual
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle("annual")}
              aria-pressed={billingCycle === "annual"}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                billingCycle === "annual"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span>Anual</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-background/20 font-bold">
                -20%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {brandConfig.cloudPosPlans.map((plan) => {
            const displayARS = Math.round(plan.priceARS * discount);
            const displayUSD = Math.round(plan.priceUSD * discount);
            const cycleLabel =
              billingCycle === "annual"
                ? "Plan Anual (-20% OFF)"
                : "Suscripción Mensual";
            const waMsg = `Hola Agustín, quiero consultar por el "${plan.name}" de ADREV POS Web en modalidad ${cycleLabel} (${formatPrice(
              displayARS,
              displayUSD
            )}/mes).`;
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
                        {billingCycle === "annual"
                          ? "Equivalente mensual (bonificado)"
                          : "Abono mensual"}
                      </span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl sm:text-3xl font-extrabold text-brand-text">
                          {formatPrice(displayARS, displayUSD)}
                        </span>
                        {billingCycle === "annual" && (
                          <span className="text-xs line-through text-muted-foreground">
                            {formatPrice(plan.priceARS, plan.priceUSD)}
                          </span>
                        )}
                      </div>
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
                    <MessageCircle className="w-4 h-4" />
                    <span>Reservar acceso anticipado</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. CASOS DE USO */}
      <section className="space-y-6 pt-8 border-t border-border">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-text">
            Casos de uso en la nube
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
            Controlá tu negocio aunque no estés en el local
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="bg-card border border-border rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
              <div>
                <h3 className="font-bold text-base text-foreground">
                  Polirrubro y Kiosco Central
                </h3>
                <p className="text-xs text-muted-foreground">
                  Atención en 2 turnos con empleados · CABA
                </p>
              </div>
              <Smartphone className="w-4 h-4 text-brand-text shrink-0" />
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              &ldquo;No puedo estar todo el día en el mostrador. Abro el sistema
              desde el teléfono y veo al instante cómo viene el turno mañana, el
              turno tarde y el cierre de caja de cada empleado.&rdquo;
            </p>
          </article>

          <article className="bg-card border border-border rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
              <div>
                <h3 className="font-bold text-base text-foreground">
                  Dietética Raíces Verdes
                </h3>
                <p className="text-xs text-muted-foreground">
                  Venta por mayor y menor · Ramos Mejía
                </p>
              </div>
              <BookOpen className="w-4 h-4 text-brand-text shrink-0" />
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              &ldquo;Dejamos atrás el cuaderno de hojas sueltas para los fiados.
              Buscamos al cliente por nombre, registramos la compra o el pago y
              el saldo queda exacto en segundos.&rdquo;
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
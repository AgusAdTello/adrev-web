"use client";

import Link from "next/link";
import { brandConfig } from "@/config/brandConfig";
import { useApp } from "@/context/AppContext";
import { ScreenshotFrame } from "@/components/shared/ScreenshotFrame";
import {
  CheckCircle2,
  ArrowRight,
  Clock,
  CreditCard,
  ShieldCheck,
  Calculator,
  ExternalLink,
  Globe,
} from "lucide-react";

export function DesarrolloWebView() {
  const { formatPrice } = useApp();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-20">
      {/* 1. ENCABEZADO */}
      <section className="max-w-3xl space-y-4">
        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-text">
          <Globe className="w-4 h-4" />
          <span>Desarrollo Web y Catálogos</span>
        </p>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-foreground">
          Páginas web diseñadas para mostrar tus productos y generar consultas
        </h1>

        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Desde una página de presentación profesional hasta catálogos
          mayoristas con cientos de artículos y actualización rápida desde
          Excel. Todo hecho a medida, rápido en celulares y sin comisiones por
          venta.
        </p>

        <div className="pt-2">
          <Link
            href="/cotizador-web"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-primary-foreground font-semibold text-sm px-5 py-3 rounded-xl transition-colors"
          >
            <Calculator className="w-4 h-4" />
            <span>Armar presupuesto a medida</span>
          </Link>
        </div>
      </section>

      {/* 2. PLANES DE DESARROLLO WEB */}
      <section className="space-y-6">
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
            Tipos de páginas web y valores de referencia
          </h2>
          <p className="text-sm text-muted-foreground">
            Elegí la escala que mejor encaje con tu negocio. Los precios se
            muestran en la moneda seleccionada arriba (ARS o USD).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {brandConfig.webPlans.map((plan) => {
            const waMessage = `Hola Agustín, me interesa consultar por el plan "${plan.name}" (${formatPrice(
              plan.priceARS,
              plan.priceUSD
            )}).`;
            const waLink = `https://wa.me/${brandConfig.brand.whatsapp}?text=${encodeURIComponent(
              waMessage
            )}`;

            return (
              <article
                key={plan.id}
                className={`bg-card rounded-2xl p-7 border flex flex-col justify-between relative shadow-xs ${
                  plan.popular
                    ? "border-2 border-primary"
                    : "border-border hover:border-primary/50"
                } transition-colors`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 right-6 bg-primary text-primary-foreground text-[11px] font-bold px-3 py-0.5 rounded-full">
                    Más elegido por distribuidoras
                  </span>
                )}

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold uppercase tracking-wider text-brand-text">
                      {plan.tier}
                    </span>
                    <span className="inline-flex items-center gap-1 text-muted-foreground font-medium">
                      <Clock className="w-3.5 h-3.5 text-brand-text" />
                      {plan.deliveryTime}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-foreground">
                      {plan.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {plan.tagline}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-secondary/70 border border-border flex items-baseline justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-semibold uppercase text-muted-foreground block">
                        Inversión llave en mano
                      </span>
                      <span className="text-2xl font-extrabold text-brand-text">
                        {formatPrice(plan.priceARS, plan.priceUSD)}
                      </span>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-card border border-border text-foreground">
                      0% comisión
                    </span>
                  </div>

                  <p className="text-xs text-muted-foreground">
                    <strong className="text-foreground">Ideal para:</strong>{" "}
                    {plan.idealFor}
                  </p>

                  <ul className="space-y-2.5 text-sm text-foreground">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-brand-text shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                    <li className="flex items-start gap-2.5 text-brand-text font-medium">
                      <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>3 rondas de ajustes estéticos incluidas</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-border space-y-4">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <CreditCard className="w-4 h-4 text-brand-text shrink-0" />
                    <span>
                      <strong className="text-foreground">Forma de pago:</strong>{" "}
                      {plan.paymentPlan}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-primary hover:bg-primary-hover text-primary-foreground font-semibold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <span>Consultar este plan</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <Link
                      href="/cotizador-web"
                      className="bg-secondary hover:bg-secondary/80 text-foreground border border-border font-semibold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Calculator className="w-3.5 h-3.5 text-brand-text" />
                      <span>Personalizar módulos</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. MARCO LISTO PARA CAPTURA REAL DE CATÁLOGO */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-text">
              Proyecto en producción
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
              Catálogo mayorista con pedido a WhatsApp
            </h2>
          </div>

          <a
            href="https://fratellidistribuidora2.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-text hover:underline"
          >
            <span>Ver sitio real en vivo</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Cuando tengas tu captura, guardala en public/images/catalogo-web.webp y agregá imageSrc="/images/catalogo-web.webp" */}
        <ScreenshotFrame
          title="Catálogo Web Mayorista"
          windowLabel="fratellidistribuidora2.vercel.app"
          imageAlt="Vista del catálogo mayorista online desarrollado por ADREV con buscador y pedido por WhatsApp"
          caption="Ejemplo real en producción: más de 700 productos organizados por rubro, doble lista de precios y actualización directa desde Excel."
          highlights={[
            "Buscador instantáneo en más de 700 artículos desde el celular.",
            "Doble precio automático por unidad y por bulto cerrado.",
            "Soporte para productos pesables por kilo (fiambres y quesos).",
            "Resumen del pedido armado y enviado directo al WhatsApp de ventas.",
          ]}
        />
      </section>

      {/* 4. EXPERIENCIAS DE CLIENTES */}
      <section className="space-y-6 pt-8 border-t border-border">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-text">
            Casos reales
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
            Negocios que pasaron del PDF al catálogo web
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="bg-card border border-border rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
              <div>
                <h3 className="font-bold text-base text-foreground">
                  Distribuidora Fratelli
                </h3>
                <p className="text-xs text-muted-foreground">
                  Distribuidora gastronómica · Buenos Aires
                </p>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-accent text-accent-foreground">
                En producción
              </span>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              &ldquo;Antes mandábamos una lista en PDF de decenas de hojas que
              nadie podía leer cómodo desde el teléfono. Ahora los clientes
              buscan lo que necesitan, arman el carrito y nos mandan el pedido
              ordenado por WhatsApp.&rdquo;
            </p>

            <p className="text-xs font-semibold text-brand-text bg-secondary/60 px-3 py-2 rounded-lg">
              Resultado: pedidos más claros y varias horas menos de atención
              manual por día.
            </p>
          </article>

          <article className="bg-card border border-border rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
              <div>
                <h3 className="font-bold text-base text-foreground">
                  Distribuidora San Cayetano
                </h3>
                <p className="text-xs text-muted-foreground">
                  Limpieza y almacén mayorista · Zona Oeste
                </p>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-accent text-accent-foreground">
                Catálogo activo
              </span>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              &ldquo;Lo más práctico es actualizar los precios desde nuestra
              planilla de Excel sin depender de nadie. En segundos la página
              queda actualizada y el descuento por cantidad empuja a que compren
              por bulto.&rdquo;
            </p>

            <p className="text-xs font-semibold text-brand-text bg-secondary/60 px-3 py-2 rounded-lg">
              Resultado: actualización masiva de precios sin editar producto por
              producto.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
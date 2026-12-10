"use client";

import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Check,
  Clock,
  CreditCard,
  ExternalLink,
  Globe,
  ShieldCheck,
} from "lucide-react";
import { brandConfig } from "@/config/brandConfig";
import { useApp } from "@/context/AppContext";
import { CatalogPreview } from "@/components/previews/CatalogPreview";

export function DesarrolloWebView() {
  const { formatPrice } = useApp();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-20">
      {/* 1. ENCABEZADO */}
      <section className="max-w-3xl space-y-5 animate-hero-enter">
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/75 px-3.5 py-1.5 text-xs font-semibold text-brand-text">
          <Globe className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>Desarrollo web y catálogos</span>
        </p>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.02em] leading-[1.08] text-foreground">
          Páginas web diseñadas para mostrar tus productos y recibir pedidos
        </h1>

        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Desde un sitio de presentación hasta catálogos mayoristas con cientos
          de artículos actualizables desde Excel. Todo rápido en celulares y sin
          comisiones por venta.
        </p>

        <div className="pt-1">
          <Link
            href="/cotizador-web"
            className="min-h-12 inline-flex items-center gap-2 auto-contrast-accent font-semibold text-sm px-6 py-3 rounded-full transition-opacity hover:opacity-90"
          >
            <Calculator className="w-4 h-4" strokeWidth={1.75} />
            <span>Armar presupuesto a medida</span>
          </Link>
        </div>
      </section>

      {/* 2. PLANES WEB */}
      <section className="space-y-6">
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
            Tipos de páginas web y valores de referencia
          </h2>
          <p className="text-sm text-muted-foreground">
            Los valores se muestran según la moneda elegida arriba (ARS o USD).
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
                className={`glass-surface rounded-[22px] p-6 sm:p-7 flex flex-col justify-between relative ${
                  plan.popular ? "border-primary/60" : ""
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-brand-text">
                      {plan.tier}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-muted-foreground">
                      <Clock className="w-3.5 h-3.5 text-brand-text" strokeWidth={1.5} />
                      <span>{plan.deliveryTime}</span>
                    </span>
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xl font-bold text-foreground">
                        {plan.name}
                      </h3>
                      {plan.popular ? (
                        <span className="rounded-full bg-brand-accent-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand-text shrink-0">
                          Más elegido
                        </span>
                      ) : null}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {plan.tagline}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-background/55 border border-border flex items-baseline justify-between gap-3">
                    <div>
                      <span className="text-xs text-muted-foreground block">
                        Inversión llave en mano
                      </span>
                      <span className="font-mono text-2xl font-bold tabular-nums text-brand-text">
                        {formatPrice(plan.priceARS, plan.priceUSD)}
                      </span>
                    </div>
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full border border-border bg-card text-foreground">
                      0% comisión
                    </span>
                  </div>

                  <p className="text-xs text-muted-foreground">
                    <strong className="font-semibold text-foreground">
                      Ideal para:
                    </strong>{" "}
                    {plan.idealFor}
                  </p>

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
                    <li className="flex items-start gap-2.5 text-brand-text font-medium">
                      <ShieldCheck
                        className="w-4 h-4 shrink-0 mt-0.5"
                        strokeWidth={1.5}
                      />
                      <span>3 rondas de ajustes estéticos incluidas</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-border space-y-4">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <CreditCard
                      className="w-4 h-4 text-brand-text shrink-0"
                      strokeWidth={1.5}
                    />
                    <span>
                      <strong className="font-semibold text-foreground">
                        Forma de pago:
                      </strong>{" "}
                      {plan.paymentPlan}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-11 auto-contrast-accent font-semibold text-xs py-2.5 px-4 rounded-full flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
                    >
                      <span>Consultar este plan</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </a>
                    <Link
                      href="/cotizador-web"
                      className="min-h-11 bg-card/80 hover:bg-surface-elevated text-foreground border border-border font-semibold text-xs py-2.5 px-4 rounded-full flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Calculator className="w-3.5 h-3.5 text-brand-text" strokeWidth={1.5} />
                      <span>Personalizar módulos</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. DEMO REAL DE CATÁLOGO MAYORISTA */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-brand-text">
              Proyecto en producción
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Catálogo mayorista con pedido a WhatsApp
            </h2>
          </div>

          <a
            href="https://fratellidistribuidora2.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-11 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-text hover:underline"
          >
            <span>Ver sitio real en vivo</span>
            <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
          </a>
        </div>

        <CatalogPreview />
      </section>

      {/* 4. CASOS REALES */}
      <section className="space-y-6 pt-8 border-t border-border">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-brand-text">Casos reales</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
            Negocios que pasaron del PDF al catálogo web
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="glass-surface rounded-[22px] p-6 space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
              <div>
                <h3 className="font-semibold text-base text-foreground">
                  Distribuidora Fratelli
                </h3>
                <p className="text-xs text-muted-foreground">
                  Distribuidora gastronómica · Buenos Aires
                </p>
              </div>
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-brand-accent-soft text-brand-text">
                En producción
              </span>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Reemplazaron una lista en PDF extensa que costaba leer en el
              teléfono por un catálogo buscable. Los clientes arman el carrito y
              mandan el pedido ordenado por WhatsApp.
            </p>
          </article>

          <article className="glass-surface rounded-[22px] p-6 space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
              <div>
                <h3 className="font-semibold text-base text-foreground">
                  Distribuidora San Cayetano
                </h3>
                <p className="text-xs text-muted-foreground">
                  Limpieza y almacén mayorista · Zona Oeste
                </p>
              </div>
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-brand-accent-soft text-brand-text">
                Catálogo activo
              </span>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Actualizan cientos de precios subiendo su planilla Excel sin
              editar artículo por artículo, y muestran la rebaja por bulto
              cerrado directamente en cada producto.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}

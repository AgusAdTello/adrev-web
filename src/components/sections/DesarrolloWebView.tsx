"use client";

import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { ProductMediaShowcase } from "@/components/shared/ProductMediaShowcase";
import { brandConfig } from "@/config/brandConfig";
import { DESARROLLO_WEB_MEDIA } from "@/config/showcaseMedia";
import { useApp } from "@/context/AppContext";

export function DesarrolloWebView() {
  const { formatPrice } = useApp();

  return (
    <div>
      {/* BANDA CARBÓN: ENCABEZADO + PROYECTO EN PRODUCCIÓN */}
      <section data-band="carbon" className="border-b border-border bg-background">
        <div className="mx-auto max-w-6xl border-x border-border">
          <div className="p-6 sm:p-10 lg:p-12 border-b border-border space-y-5 animate-hero-enter">
            <p className="font-mono text-xs uppercase tracking-wider text-brand-text">
              <span className="text-brand-accent">■</span> Desarrollo web y catálogos mayoristas
            </p>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tighter leading-[1.06] text-foreground max-w-4xl">
              Páginas web diseñadas para mostrar tus productos y recibir pedidos
            </h1>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-3xl">
              Desde un sitio de presentación hasta catálogos mayoristas con cientos
              de artículos actualizables desde Excel. Todo rápido en celulares y sin
              comisiones por venta.
            </p>

            <div className="pt-1">
              <Link
                href="/cotizador-web"
                className="min-h-11 inline-flex items-center gap-2 auto-contrast-accent font-semibold text-sm px-6 py-2.5 transition-colors"
              >
                <span>Armar presupuesto a medida</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </Link>
            </div>
          </div>

          <div className="p-4 sm:p-8 lg:p-10 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="font-mono text-xs uppercase tracking-wider text-brand-text">
                  Proyecto en producción
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                  Catálogo mayorista con pedido a WhatsApp
                </h2>
              </div>

              <a
                href="https://fratellidistribuidora2.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-10 border border-border bg-card hover:bg-surface-elevated px-4 py-2 inline-flex items-center gap-1.5 text-xs font-semibold text-foreground transition-colors self-start sm:self-auto"
              >
                <span>Ver sitio real en vivo</span>
                <ExternalLink className="w-3.5 h-3.5 text-brand-accent" strokeWidth={1.6} />
              </a>
            </div>

            <ProductMediaShowcase items={DESARROLLO_WEB_MEDIA} />
          </div>
        </div>
      </section>

      {/* BANDA PIEDRA: PLANES WEB + CASOS REALES */}
      <section data-band="stone" className="bg-background">
        <div className="mx-auto max-w-6xl border-x border-border">
          <div className="border-b border-border p-6 sm:p-10 space-y-1">
            <p className="font-mono text-xs uppercase tracking-wider text-brand-text">
              Planes de desarrollo
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Tipos de páginas web y valores de referencia
            </h2>
            <p className="text-sm text-muted-foreground">
              Los valores se muestran según la moneda elegida arriba (ARS o USD).
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-2 border-b border-border bg-card">
            {brandConfig.webPlans.map((plan, idx) => {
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
                  className={`p-6 sm:p-8 flex flex-col justify-between gap-6 ${
                    idx % 2 === 0 ? "md:border-r md:border-border" : ""
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-semibold text-brand-text uppercase tracking-wider">
                        {plan.tier}
                      </span>
                      <span className="font-mono text-muted-foreground">
                        {plan.deliveryTime}
                      </span>
                    </div>

                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-xl font-bold text-foreground">
                          {plan.name}
                        </h3>
                        {plan.popular ? (
                          <span className="border border-border bg-brand-accent-soft px-2 py-0.5 font-mono text-[11px] font-semibold text-brand-text shrink-0">
                            Más elegido
                          </span>
                        ) : null}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {plan.tagline}
                      </p>
                    </div>

                    <div className="p-4 bg-background border border-border flex items-baseline justify-between gap-3">
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground block">
                          Inversión llave en mano
                        </span>
                        <span className="font-mono text-2xl font-bold tabular-nums text-foreground">
                          {formatPrice(plan.priceARS, plan.priceUSD)}
                        </span>
                      </div>
                      <span className="font-mono text-xs font-medium px-2.5 py-1 border border-border bg-card text-foreground">
                        0% comisión
                      </span>
                    </div>

                    <p className="text-xs text-muted-foreground">
                      <strong className="font-semibold text-foreground">
                        Ideal para:
                      </strong>{" "}
                      {plan.idealFor}
                    </p>

                    <ul className="space-y-2 text-sm text-foreground border-t border-border pt-4">
                      {plan.features.map((feat) => (
                        <li key={feat} className="leading-relaxed">
                          · {feat}
                        </li>
                      ))}
                      <li className="text-brand-text font-medium">
                        · 3 rondas de ajustes estéticos incluidas
                      </li>
                    </ul>
                  </div>

                  <div className="pt-5 border-t border-border space-y-4">
                    <p className="text-xs text-muted-foreground">
                      <strong className="font-semibold text-foreground">
                        Forma de pago:
                      </strong>{" "}
                      {plan.paymentPlan}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-11 auto-contrast-accent font-semibold text-xs py-2.5 px-4 flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <span>Consultar este plan</span>
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </a>
                      <Link
                        href="/cotizador-web"
                        className="min-h-11 bg-background hover:bg-surface-elevated text-foreground border border-border font-semibold text-xs py-2.5 px-4 flex items-center justify-center transition-colors"
                      >
                        Personalizar módulos
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="p-6 sm:p-10 border-b border-border space-y-1">
            <p className="font-mono text-xs uppercase tracking-wider text-brand-text">
              Casos reales
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Negocios que pasaron del PDF al catálogo web
            </h2>
          </div>

          <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-2 md:divide-y-0 md:divide-x bg-card/55">
            <article className="p-6 sm:p-8 space-y-3">
              <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
                <div>
                  <h3 className="font-semibold text-base text-foreground">
                    Distribuidora Fratelli
                  </h3>
                  <p className="text-xs font-mono text-muted-foreground">
                    Distribuidora gastronómica · Buenos Aires
                  </p>
                </div>
                <span className="border border-border bg-brand-accent-soft px-2 py-0.5 font-mono text-[11px] font-semibold text-brand-text">
                  En producción
                </span>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">
                Reemplazaron una lista en PDF extensa que costaba leer en el
                teléfono por un catálogo buscable. Los clientes arman el carrito y
                mandan el pedido ordenado por WhatsApp.
              </p>
            </article>

            <article className="p-6 sm:p-8 space-y-3">
              <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
                <div>
                  <h3 className="font-semibold text-base text-foreground">
                    Distribuidora San Cayetano
                  </h3>
                  <p className="text-xs font-mono text-muted-foreground">
                    Limpieza y almacén mayorista · Zona Oeste
                  </p>
                </div>
                <span className="border border-border bg-brand-accent-soft px-2 py-0.5 font-mono text-[11px] font-semibold text-brand-text">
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
        </div>
      </section>
    </div>
  );
}

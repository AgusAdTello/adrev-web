"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { AdrevLogo } from "@/components/brand/AdrevLogo";
import { ContactForm } from "@/components/shared/ContactForm";
import { ProductMediaShowcase } from "@/components/shared/ProductMediaShowcase";
import { brandConfig } from "@/config/brandConfig";
import { ADREV_ON_MEDIA } from "@/config/showcaseMedia";
import { useApp } from "@/context/AppContext";

export function HomeView() {
  const { formatPrice } = useApp();

  const waUrl = `https://wa.me/${brandConfig.brand.whatsapp}?text=${encodeURIComponent(
    "Hola Agustín, vi la web de ADREV y quiero consultar por una página web o un sistema de gestión."
  )}`;

  const solutions = [
    {
      index: "01",
      tag: "Sistema POS Web · En la nube",
      logoVariant: "on" as const,
      title: "adrev.on",
      description:
        "Mostrador desde cualquier navegador, stock entre sucursales, pesables por kilo, arqueo ciego y usuario propio por empleado (7 días gratis en Plan Inicial).",
      priceLabel: "Desde",
      price: `${formatPrice(24000, 22)} / mes`,
      primaryLabel: "Abrir adrev.on",
      primaryHref: brandConfig.adrevOn.url,
      primaryExternal: true,
      secondaryLabel: "Ver detalle",
      secondaryHref: "/pos-online",
    },
    {
      index: "02",
      tag: "Sitios institucionales y B2B",
      logoVariant: null,
      title: "Páginas web y catálogos mayoristas",
      description:
        "Catálogos rápidos en el teléfono con doble lista por bulto y unidad, actualización masiva desde Excel y pedido ordenado a WhatsApp.",
      priceLabel: "Desde",
      price: formatPrice(180000, 160),
      primaryLabel: "Ver planes web",
      primaryHref: "/desarrollo-web",
      primaryExternal: false,
      secondaryLabel: "Cotizador",
      secondaryHref: "/cotizador-web",
    },
    {
      index: "03",
      tag: "Programa Windows · Offline",
      logoVariant: "pos" as const,
      title: "adrev.pos Escritorio",
      description:
        "Software instalado en la PC del local para cobrar por unidad o por kilo y emitir tickets PDF incluso cuando se corta internet.",
      priceLabel: "Licencia desde",
      price: `${formatPrice(30000, 28)} / mes`,
      primaryLabel: "Ver POS Escritorio",
      primaryHref: "/pos-escritorio",
      primaryExternal: false,
    },
  ];

  const heroFacts = [
    {
      code: "01",
      label: "Páginas web",
      value: `Desde ${formatPrice(180000, 160)}`,
      detail: "Entrega llave en mano con dominio propio y formulario protegido.",
    },
    {
      code: "02",
      label: "adrev.on (POS Web)",
      value: `Desde ${formatPrice(24000, 22)} / mes`,
      detail: "7 días gratis en Plan Inicial · 15% OFF anual · Arqueo ciego.",
    },
    {
      code: "03",
      label: "adrev.pos (Windows)",
      value: `Desde ${formatPrice(30000, 28)} / mes`,
      detail: "Funciona 100% sin internet con opción de licencia definitiva.",
    },
    {
      code: "04",
      label: "Comisión por venta",
      value: "0%",
      detail: "Todo lo que cobrás en tu catálogo o mostrador queda en tu local.",
    },
  ];

  return (
    <div>
      {/* BANDA 1 (CARBÓN EN OPCIÓN C): HERO EDITORIAL + VISOR REAL DE ADREV-ON */}
      <section data-band="carbon" className="border-b border-border bg-background">
        <div className="mx-auto max-w-6xl border-x border-border">
          <div className="grid grid-cols-1 divide-y divide-border lg:grid-cols-12 lg:divide-y-0 lg:divide-x animate-hero-enter">
            <div className="p-6 sm:p-10 lg:col-span-8 lg:p-12 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  <span className="text-brand-accent">■</span> Buenos Aires · Desarrollo web y sistemas de venta
                </p>

                <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tighter leading-[1.04] text-foreground">
                  Páginas web y sistemas de ventas hechos para trabajar sin vueltas
                </h1>

                <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
                  Armo catálogos mayoristas con pedido directo a WhatsApp, programas
                  de mostrador para Windows sin internet y{" "}
                  <strong className="font-semibold text-foreground">adrev.on</strong>,
                  el sistema POS web multi-sucursal para cobrar y controlar tu caja en vivo.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={brandConfig.adrevOn.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-11 auto-contrast-accent font-semibold text-sm px-6 py-2.5 inline-flex items-center gap-2 transition-colors"
                >
                  <span>Abrir adrev.on</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                </a>

                <Link
                  href="/cotizador-web"
                  className="min-h-11 bg-card hover:bg-surface-elevated border border-border text-foreground font-medium text-sm px-6 py-2.5 inline-flex items-center gap-2 transition-colors"
                >
                  <span>Cotizar página web</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 divide-y divide-border bg-card/50">
              {heroFacts.map((fact) => (
                <div key={fact.code} className="p-5 sm:px-6 space-y-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      {fact.code} · {fact.label}
                    </span>
                    <span className="font-mono text-sm font-bold tabular-nums text-foreground">
                      {fact.value}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {fact.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* VISOR DE CAPTURAS REALES DE ADREV-ON */}
          <div className="border-t border-border p-4 sm:p-8 lg:p-10 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs uppercase tracking-wider text-brand-text">
                    Producto estrella
                  </span>
                  <span className="text-muted-foreground">·</span>
                  <AdrevLogo variant="on" className="h-4 w-auto text-foreground" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                  Así se ve el sistema web por dentro trabajando con ventas y caja reales
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Capturas directas de{" "}
                  <span className="font-mono text-foreground">
                    adrev-on.vercel.app
                  </span>{" "}
                  operando con mercadería, gráficos y fondos configurables. Hacé clic para ampliar.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={brandConfig.adrevOn.plansUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-10 bg-card hover:bg-surface-elevated border border-border px-4 py-2 text-xs font-semibold text-foreground inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Ver /planes en adrev.on</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-brand-accent" strokeWidth={1.6} />
                </a>
                <Link
                  href="/pos-online"
                  className="min-h-10 border border-border bg-background hover:bg-surface-elevated px-4 py-2 text-xs font-medium text-foreground inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Detalle técnico</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                </Link>
              </div>
            </div>

            <ProductMediaShowcase items={ADREV_ON_MEDIA} />
          </div>
        </div>
      </section>

      {/* BANDA 2 (PIEDRA CÁLIDO EN OPCIÓN C): SOLUCIONES + FORMA DE TRABAJO + CONTACTO */}
      <section id="soluciones" data-band="stone" className="border-b border-border bg-background">
        <div className="mx-auto max-w-6xl border-x border-border">
          <div className="border-b border-border p-6 sm:p-10 lg:px-12 space-y-2">
            <p className="font-mono text-xs uppercase tracking-wider text-brand-text">
              Soluciones ADREV
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Tres herramientas concretas según cómo vendés hoy
            </h2>
          </div>

          <div className="divide-y divide-border">
            {solutions.map((item) => (
              <article
                key={item.index}
                className="p-6 sm:p-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start lg:items-center bg-card/55"
              >
                <div className="lg:col-span-3 space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                      {item.index}
                    </span>
                    <span className="text-xs font-medium text-brand-text">
                      {item.tag}
                    </span>
                  </div>
                  {item.logoVariant ? (
                    <div className="pt-0.5 text-foreground">
                      <AdrevLogo variant={item.logoVariant} className="h-5 w-auto" />
                    </div>
                  ) : null}
                </div>

                <div className="lg:col-span-5 space-y-1.5">
                  <h3 className="text-lg font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="lg:col-span-2 lg:text-right">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground block">
                    {item.priceLabel}
                  </span>
                  <span className="font-mono text-base font-bold tabular-nums text-foreground">
                    {item.price}
                  </span>
                </div>

                <div className="lg:col-span-2 flex flex-wrap lg:justify-end gap-2">
                  {item.primaryExternal ? (
                    <a
                      href={item.primaryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-10 auto-contrast-accent px-4 py-2 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>{item.primaryLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </a>
                  ) : (
                    <Link
                      href={item.primaryHref}
                      className="min-h-10 auto-contrast-accent px-4 py-2 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>{item.primaryLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </Link>
                  )}

                  {item.secondaryLabel && item.secondaryHref ? (
                    <Link
                      href={item.secondaryHref}
                      className="min-h-10 border border-border bg-background hover:bg-surface-elevated px-3.5 py-2 text-xs font-medium text-foreground inline-flex items-center transition-colors"
                    >
                      {item.secondaryLabel}
                    </Link>
                  ) : null}
                </div>
              </article>
            ))}
          </div>

          {/* CÓMO TRABAJAMOS (BLOQUE ASIMÉTRICO 4/8 CON BORDES 1PX) */}
          <div className="border-t border-border grid grid-cols-1 divide-y divide-border lg:grid-cols-12 lg:divide-y-0 lg:divide-x">
            <div className="p-6 sm:p-10 lg:col-span-4 space-y-2 bg-card/35">
              <p className="font-mono text-xs uppercase tracking-wider text-brand-text">
                Forma de trabajo
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Sin vueltas ni intermediarios
              </h2>
              <p className="text-xs leading-relaxed text-muted-foreground pt-1">
                Implementación directa desde Buenos Aires para locales, comercios y distribuidoras de todo el país.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-border">
              <div className="p-6 sm:px-8 grid grid-cols-1 sm:grid-cols-12 gap-2">
                <h3 className="sm:col-span-5 text-sm font-semibold text-foreground">
                  Hablás directo con quien programa
                </h3>
                <p className="sm:col-span-7 text-sm text-muted-foreground leading-relaxed">
                  Revisamos juntos qué necesita tu local o distribuidora, definimos
                  plazos reales y resolvemos soporte técnico sin tickets eternos.
                </p>
              </div>

              <div className="p-6 sm:px-8 grid grid-cols-1 sm:grid-cols-12 gap-2">
                <h3 className="sm:col-span-5 text-sm font-semibold text-foreground">
                  No cobramos porcentaje de tus ventas
                </h3>
                <p className="sm:col-span-7 text-sm text-muted-foreground leading-relaxed">
                  Todo lo que facturás en tu catálogo web o en tu caja queda
                  íntegramente en tu negocio.
                </p>
              </div>

              <div className="p-6 sm:px-8 grid grid-cols-1 sm:grid-cols-12 gap-2">
                <h3 className="sm:col-span-5 text-sm font-semibold text-foreground">
                  Crecés por etapas según tu comercio
                </h3>
                <p className="sm:col-span-7 text-sm text-muted-foreground leading-relaxed">
                  Podés arrancar con una web institucional o una sola caja y sumar
                  listas mayoristas o más sucursales cuando lo necesites.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BANDA 3 (PIEDRA O CARBÓN SEGÚN OPCIÓN C — PIEDRA PARA SEPARAR DEL FOOTER CARBÓN): CONTACTO DIRECTO */}
      <section id="contacto" data-band="stone" className="bg-background">
        <div className="mx-auto max-w-6xl border-x border-border">
          <div className="grid grid-cols-1 divide-y divide-border lg:grid-cols-12 lg:divide-y-0 lg:divide-x bg-card">
            <div className="p-6 sm:p-10 lg:col-span-5 space-y-5">
              <p className="font-mono text-xs uppercase tracking-wider text-brand-text">
                Contacto directo
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Contame qué necesitás para tu negocio
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Mandame un mensaje desde el formulario o escribime por WhatsApp y
                vemos qué sistema o web te conviene.
              </p>

              <div className="pt-2 space-y-3">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-11 w-full sm:w-auto auto-contrast-accent font-semibold text-sm px-6 py-2.5 inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
                  <span>Escribir por WhatsApp</span>
                </a>

                <p className="text-xs text-muted-foreground">
                  Correo:{" "}
                  <a
                    href={`mailto:${brandConfig.brand.email}`}
                    className="inline-flex min-h-9 items-center text-foreground font-medium hover:underline break-all"
                  >
                    {brandConfig.brand.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-10 lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

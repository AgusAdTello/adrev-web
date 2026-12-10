"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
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
      title: "ADREV-ON",
      description:
        "Para cobrar desde el navegador, controlar stock entre sucursales y cerrar turnos con arqueo ciego y PIN por cajero.",
      priceLabel: "Desde",
      price: `${formatPrice(24000, 22)} / mes`,
      primaryLabel: "Abrir ADREV-ON",
      primaryHref: brandConfig.adrevOn.url,
      primaryExternal: true,
      secondaryLabel: "Ver detalle",
      secondaryHref: "/pos-online",
    },
    {
      index: "02",
      tag: "Sitios institucionales y B2B",
      title: "Páginas web y catálogos mayoristas",
      description:
        "Catálogos rápidos en el teléfono con doble lista por bulto y unidad, actualización desde Excel y pedido ordenado a WhatsApp.",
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
      title: "POS Escritorio",
      description:
        "Software instalado en la PC del local para cobrar por unidad o por kilo y emitir tickets PDF incluso cuando se corta internet.",
      priceLabel: "Licencia desde",
      price: `${formatPrice(30000, 28)} / mes`,
      primaryLabel: "Ver POS Escritorio",
      primaryHref: "/pos-escritorio",
      primaryExternal: false,
    },
  ];

  return (
    <div>
      {/* 1. HERO EDITORIAL ASIMÉTRICO */}
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-16 sm:pt-24 sm:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end animate-hero-enter">
          <div className="lg:col-span-8 space-y-6">
            <p className="text-xs font-medium text-muted-foreground">
              Buenos Aires · Desarrollo web y sistemas de venta
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter leading-[1.04] text-foreground">
              Páginas web y sistemas de ventas hechos para trabajar sin vueltas
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Armo catálogos mayoristas con pedido directo a WhatsApp, programas
              de mostrador sin internet y{" "}
              <strong className="font-semibold text-foreground">ADREV-ON</strong>,
              nuestro sistema POS web para comercios con una o varias
              sucursales.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={brandConfig.adrevOn.url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-12 auto-contrast-accent font-semibold text-sm px-6 py-3 rounded-full inline-flex items-center gap-2 transition-opacity hover:opacity-90"
              >
                <span>Abrir ADREV-ON</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
              </a>

              <Link
                href="/cotizador-web"
                className="min-h-12 bg-card hover:bg-surface-elevated border border-border text-foreground font-semibold text-sm px-6 py-3 rounded-full inline-flex items-center gap-2 transition-colors"
              >
                <span>Cotizar página web</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 lg:border-l lg:border-border lg:pl-8 space-y-5 pt-6 lg:pt-0 border-t lg:border-t-0 border-border">
            <div>
              <p className="text-xs text-muted-foreground">Páginas web</p>
              <p className="font-mono text-lg font-bold tabular-nums text-foreground mt-0.5">
                Desde {formatPrice(180000, 160)}
              </p>
            </div>
            <div className="border-t border-border pt-4">
              <p className="text-xs text-muted-foreground">ADREV-ON (POS Web)</p>
              <p className="font-mono text-lg font-bold tabular-nums text-foreground mt-0.5">
                Desde {formatPrice(24000, 22)} / mes
              </p>
            </div>
            <div className="border-t border-border pt-4">
              <p className="text-xs text-muted-foreground">Comisión por venta</p>
              <p className="font-mono text-lg font-bold tabular-nums text-brand-text mt-0.5">
                0%
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ADREV-ON EN PRODUCCIÓN (CAPTURAS REALES) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs font-medium text-brand-text">
              Producto destacado · ADREV-ON
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
              Así se ve el sistema web en mostrador y oficina
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Capturas directas de{" "}
              <span className="font-mono text-foreground">
                adrev-on.vercel.app
              </span>
              . Tocá cualquiera para abrirla en pantalla completa y ver los datos
              de cada módulo.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={brandConfig.adrevOn.plansUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 bg-card hover:bg-surface-elevated border border-border px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-foreground inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Ver /planes</span>
              <ArrowUpRight className="w-4 h-4 text-brand-text" strokeWidth={1.5} />
            </a>
            <Link
              href="/pos-online"
              className="min-h-11 px-3 py-2.5 text-xs sm:text-sm font-semibold text-brand-text hover:underline inline-flex items-center gap-1.5"
            >
              <span>Conocer ADREV-ON</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>
        </div>

        <ProductMediaShowcase items={ADREV_ON_MEDIA} />
      </section>

      {/* 3. ÍNDICE EDITORIAL DE SOLUCIONES */}
      <section
        id="soluciones"
        className="max-w-6xl mx-auto px-4 sm:px-6 pt-20 sm:pt-28 space-y-8"
      >
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs font-medium text-brand-text">
            Soluciones
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
            Tres formas concretas de ordenar tu venta
          </h2>
        </div>

        <div className="border-y border-border divide-y divide-border">
          {solutions.map((item) => (
            <article
              key={item.index}
              className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start lg:items-center"
            >
              <div className="lg:col-span-2 flex items-center gap-3">
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {item.index}
                </span>
                <span className="text-xs font-medium text-brand-text">
                  {item.tag}
                </span>
              </div>

              <div className="lg:col-span-5 space-y-1.5">
                <h3 className="text-xl font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="lg:col-span-2 lg:text-right">
                <span className="text-xs text-muted-foreground block">
                  {item.priceLabel}
                </span>
                <span className="font-mono text-base font-bold tabular-nums text-foreground">
                  {item.price}
                </span>
              </div>

              <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-2">
                {item.primaryExternal ? (
                  <a
                    href={item.primaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-11 auto-contrast-accent px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 hover:opacity-90 transition-opacity"
                  >
                    <span>{item.primaryLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </a>
                ) : (
                  <Link
                    href={item.primaryHref}
                    className="min-h-11 auto-contrast-accent px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 hover:opacity-90 transition-opacity"
                  >
                    <span>{item.primaryLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </Link>
                )}

                {item.secondaryLabel && item.secondaryHref ? (
                  <Link
                    href={item.secondaryHref}
                    className="min-h-11 border border-border bg-card hover:bg-surface-elevated px-4 py-2 rounded-full text-xs font-medium text-foreground inline-flex items-center transition-colors"
                  >
                    {item.secondaryLabel}
                  </Link>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. CÓMO TRABAJAMOS (BLOQUE ASIMÉTRICO 4/8) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-20 sm:pt-28 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 space-y-2">
          <p className="font-mono text-xs font-medium text-brand-text">
            Forma de trabajo
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Sin vueltas ni intermediarios
          </h2>
        </div>

        <div className="lg:col-span-8 border-t border-border divide-y divide-border">
          <div className="py-5 first:pt-5 grid grid-cols-1 sm:grid-cols-12 gap-2">
            <h3 className="sm:col-span-5 text-sm font-semibold text-foreground">
              Hablás directo con quien programa
            </h3>
            <p className="sm:col-span-7 text-sm text-muted-foreground leading-relaxed">
              Revisamos juntos qué necesita tu local o distribuidora, definimos
              plazos reales y resolvemos soporte técnico sin tickets eternos.
            </p>
          </div>

          <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2">
            <h3 className="sm:col-span-5 text-sm font-semibold text-foreground">
              No cobramos porcentaje de tus ventas
            </h3>
            <p className="sm:col-span-7 text-sm text-muted-foreground leading-relaxed">
              Todo lo que facturás en tu catálogo web o en tu caja queda
              íntegramente en tu negocio.
            </p>
          </div>

          <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2">
            <h3 className="sm:col-span-5 text-sm font-semibold text-foreground">
              Crecés por etapas según tu comercio
            </h3>
            <p className="sm:col-span-7 text-sm text-muted-foreground leading-relaxed">
              Podés arrancar con una web institucional o una sola caja y sumar
              listas mayoristas o más sucursales cuando lo necesites.
            </p>
          </div>
        </div>
      </section>

      {/* 5. CONTACTO DIRECTO */}
      <section
        id="contacto"
        className="max-w-6xl mx-auto px-4 sm:px-6 pt-20 sm:pt-28"
      >
        <div className="bg-card border border-border rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono text-xs font-medium text-brand-text">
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
                className="min-h-11 w-full sm:w-auto auto-contrast-accent font-semibold text-sm px-6 py-3 rounded-full inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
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

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}

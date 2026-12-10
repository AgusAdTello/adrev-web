"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  Check,
  Globe,
  MessageCircle,
  Monitor,
  Store,
} from "lucide-react";
import { ContactForm } from "@/components/shared/ContactForm";
import { EcosystemShowcase } from "@/components/previews/EcosystemShowcase";
import { brandConfig } from "@/config/brandConfig";
import { useApp } from "@/context/AppContext";

const HERO_METRICS = [
  { label: "Caja abierta · Casa Central", detail: "18 tickets · Turno #142", value: "$186.400" },
  { label: "Pantallas activas", detail: "Mostrador PC y celular dueño", value: "2 / 5" },
  { label: "Alertas de stock", detail: "Artículos bajo mínimo", value: "2 SKU" },
];

export function HomeView() {
  const { formatPrice } = useApp();

  const waUrl = `https://wa.me/${brandConfig.brand.whatsapp}?text=${encodeURIComponent(
    "Hola Agustín, vi la web de ADREV y quiero consultar por una página web o un sistema de gestión."
  )}`;

  return (
    <div>
      {/* 1. HERO ASIMÉTRICO */}
      <section className="relative border-b border-border overflow-hidden">
        <div
          className="absolute inset-0 bg-ambient-canvas pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-16 sm:pt-20 sm:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center animate-hero-enter">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/75 backdrop-blur-md px-3.5 py-1.5 text-xs font-medium text-brand-text">
              <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
              <span>Buenos Aires · Páginas web y sistemas POS</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.02em] leading-[1.08] text-foreground">
              Páginas web y sistemas de ventas para comercios y distribuidoras
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
              Desarrollamos catálogos con pedido a WhatsApp, programas de
              mostrador offline y nuestra plataforma multi-sucursal{" "}
              <strong className="font-semibold text-foreground">ADREV-ON</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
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
                className="min-h-12 glass-surface hover:bg-surface-elevated text-foreground font-semibold text-sm px-6 py-3 rounded-full inline-flex items-center gap-2 transition-colors"
              >
                <Calculator className="w-4 h-4 text-brand-text" strokeWidth={1.5} />
                <span>Cotizar página web</span>
              </Link>
            </div>

            <p className="text-xs text-muted-foreground font-mono">
              Webs desde {formatPrice(180000, 160)} · ADREV-ON desde{" "}
              {formatPrice(24000, 22)}/mes · Sin comisiones por venta
            </p>
          </div>

          {/* Snapshot operativo de ADREV-ON */}
          <div className="lg:col-span-5">
            <div className="glass-surface rounded-[22px] p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <p className="text-xs font-semibold text-foreground">
                    ADREV-ON · Panel operativo
                  </p>
                  <p className="font-mono text-[11px] text-muted-foreground">
                    3 sucursales sincronizadas
                  </p>
                </div>
                <span className="rounded-full bg-brand-accent-soft px-2.5 py-1 font-mono text-[11px] font-semibold text-brand-text">
                  Online
                </span>
              </div>

              <div className="space-y-2.5">
                {HERO_METRICS.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background/55 px-3.5 py-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-foreground truncate">
                        {item.label}
                      </p>
                      <p className="text-[11px] text-muted-foreground truncate">
                        {item.detail}
                      </p>
                    </div>
                    <span className="font-mono text-sm font-bold tabular-nums text-brand-text shrink-0">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-border flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                  <span>OWNER</span>
                  <span>·</span>
                  <span>MANAGER</span>
                  <span>·</span>
                  <span>EMPLOYEE</span>
                </div>
                <a
                  href={brandConfig.adrevOn.plansUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-1 text-xs font-semibold text-brand-text hover:underline"
                >
                  <span>Ver planes</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PRODUCTO ESTRELLA: ADREV-ON */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24">
        <div className="glass-surface rounded-[24px] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-accent-soft px-3 py-1 text-xs font-semibold text-brand-text">
              <Store className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Producto estrella · POS Web Multi-Sucursal</span>
            </span>

            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
              ADREV-ON: controlá cajas, stock y turnos desde cualquier pantalla
            </h2>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
              {brandConfig.adrevOn.tagline} Funciona directo desde el navegador
              con cambio rápido de cajero por PIN, arqueo ciego y permisos
              separados para dueño, encargado y empleados.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={brandConfig.adrevOn.url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 auto-contrast-accent px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-2 hover:opacity-90 transition-opacity"
              >
                <span>Ir a ADREV-ON</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
              </a>

              <a
                href={brandConfig.adrevOn.plansUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 border border-border bg-card/80 hover:bg-surface-elevated px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-foreground inline-flex items-center gap-2 transition-colors"
              >
                <span>Calculadora /planes</span>
                <ArrowUpRight className="w-4 h-4 text-brand-text" strokeWidth={1.5} />
              </a>

              <Link
                href="/pos-online"
                className="min-h-11 px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium text-brand-text hover:underline inline-flex items-center gap-1.5"
              >
                <span>Ver módulos en detalle</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            {[
              {
                title: "Arqueo ciego",
                desc: "El cajero declara el efectivo sin ver el total esperado.",
              },
              {
                title: "PIN de 4 dígitos",
                desc: "Rotá de empleado en segundos con trazabilidad por ticket.",
              },
              {
                title: "Cupo de pantallas",
                desc: "Planes de 2, 5 o 10+ dispositivos en simultáneo.",
              },
              {
                title: "Precios por rubro",
                desc: "Actualizá márgenes y listas sin planillas paralelas.",
              },
            ].map((feat) => (
              <div
                key={feat.title}
                className="rounded-2xl border border-border bg-background/55 p-4 space-y-1.5"
              >
                <p className="text-xs font-semibold text-foreground">
                  {feat.title}
                </p>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. DEMO INTERACTIVA DEL ECOSISTEMA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 space-y-6">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold text-brand-text">
            Vista interactiva
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Probá cada herramienta antes de consultar
          </h2>
        </div>

        <EcosystemShowcase />
      </section>

      {/* 4. BENTO ASIMÉTRICO DE SOLUCIONES */}
      <section
        id="soluciones"
        className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 space-y-8"
      >
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold text-brand-text">Soluciones</p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
            Elegí la herramienta que necesita tu operación
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Tarjeta destacada ancha: ADREV-ON */}
          <article className="lg:col-span-12 glass-surface glass-card-interactive rounded-[22px] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="h-10 w-10 rounded-xl bg-brand-accent-soft text-brand-text flex items-center justify-center">
                  <Store className="w-5 h-5" strokeWidth={1.5} />
                </span>
                <span className="text-xs font-semibold text-brand-text">
                  Online en la nube · Multi-sucursal
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                ADREV-ON (POS Web y Backoffice)
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Cobrás desde Chrome o Safari en cualquier PC, tablet o celular.
                Incluye control de stock por sucursal, turnos con arqueo ciego y
                auditoría por usuario.
              </p>
            </div>

            <div className="md:col-span-5 flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end justify-between gap-4 border-t md:border-t-0 md:border-l border-border pt-4 md:pt-0 md:pl-6">
              <div className="md:text-right">
                <span className="text-xs text-muted-foreground block">
                  Suscripción desde
                </span>
                <span className="font-mono text-2xl font-bold tabular-nums text-brand-text">
                  {formatPrice(24000, 22)}/mes
                </span>
              </div>

              <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                <a
                  href={brandConfig.adrevOn.plansUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-11 flex-1 sm:flex-initial auto-contrast-accent px-4 py-2.5 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:opacity-90"
                >
                  <span>Planes en ADREV-ON</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </a>
                <Link
                  href="/pos-online"
                  className="min-h-11 flex-1 sm:flex-initial border border-border bg-card/80 hover:bg-surface-elevated px-4 py-2.5 rounded-full text-xs font-semibold text-foreground inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Ver detalles</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          </article>

          {/* Tarjeta 2: Desarrollo Web */}
          <article className="lg:col-span-6 glass-surface glass-card-interactive rounded-[22px] p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="h-10 w-10 rounded-xl bg-brand-accent-soft text-brand-text flex items-center justify-center">
                  <Globe className="w-5 h-5" strokeWidth={1.5} />
                </span>
                <span className="text-xs font-semibold text-brand-text">
                  Páginas web y catálogos B2B
                </span>
              </div>

              <h3 className="text-xl font-bold text-foreground">
                Diseño de Páginas Web
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Sitios institucionales, catálogos con pedido a WhatsApp y listas
                mayoristas con precio por bulto y unidad actualizables desde
                Excel.
              </p>

              <ul className="space-y-2 text-xs sm:text-sm text-foreground pt-1">
                {[
                  "Carga rápida en celulares y SEO técnico base",
                  "Doble precio por bulto y unidad para distribuidoras",
                  "Código propio sin comisiones por venta",
                ].map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <Check
                      className="w-4 h-4 text-brand-text shrink-0 mt-0.5"
                      strokeWidth={1.75}
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
              <div>
                <span className="text-xs text-muted-foreground block">
                  Desde
                </span>
                <span className="font-mono text-lg font-bold tabular-nums text-brand-text">
                  {formatPrice(180000, 160)}
                </span>
              </div>
              <Link
                href="/desarrollo-web"
                className="min-h-11 auto-contrast-accent px-5 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 hover:opacity-90"
              >
                <span>Ver planes web</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </Link>
            </div>
          </article>

          {/* Tarjeta 3: POS Escritorio */}
          <article className="lg:col-span-6 glass-surface glass-card-interactive rounded-[22px] p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="h-10 w-10 rounded-xl bg-brand-accent-soft text-brand-text flex items-center justify-center">
                  <Monitor className="w-5 h-5" strokeWidth={1.5} />
                </span>
                <span className="text-xs font-semibold text-brand-text">
                  Instalable en Windows · Sin internet
                </span>
              </div>

              <h3 className="text-xl font-bold text-foreground">
                Sistema POS Escritorio
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Programa liviano para la computadora del mostrador. Seguís
                cobrando y controlando stock aunque se corte la conexión.
              </p>

              <ul className="space-y-2 text-xs sm:text-sm text-foreground pt-1">
                {[
                  "Funciona 100% offline con base de datos local",
                  "Artículos por unidad o pesables por kilo y gramo",
                  "Tickets PDF, roles de empleados y exportación a Excel",
                ].map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <Check
                      className="w-4 h-4 text-brand-text shrink-0 mt-0.5"
                      strokeWidth={1.75}
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
              <div>
                <span className="text-xs text-muted-foreground block">
                  Licencia desde
                </span>
                <span className="font-mono text-lg font-bold tabular-nums text-brand-text">
                  {formatPrice(30000, 28)}/mes
                </span>
              </div>
              <Link
                href="/pos-escritorio"
                className="min-h-11 auto-contrast-accent px-5 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 hover:opacity-90"
              >
                <span>Ver POS Escritorio</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* 5. CÓMO TRABAJAMOS (FRANJA LIMPIA SIN TARJETAS CLONADAS) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24">
        <div className="border-y border-border py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <span className="font-mono text-xs text-brand-text">01</span>
            <h2 className="text-base font-semibold text-foreground">
              Trato directo con quien programa
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Definís el alcance, los tiempos y los ajustes sin intermediarios
              comerciales.
            </p>
          </div>

          <div className="space-y-2 md:border-l md:border-border md:pl-8">
            <span className="font-mono text-xs text-brand-text">02</span>
            <h2 className="text-base font-semibold text-foreground">
              Cero comisiones sobre tus ventas
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Lo que facturás en tu catálogo o en tu caja queda íntegramente en
              tu comercio.
            </p>
          </div>

          <div className="space-y-2 md:border-l md:border-border md:pl-8">
            <span className="font-mono text-xs text-brand-text">03</span>
            <h2 className="text-base font-semibold text-foreground">
              Escalable según tu momento
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Empezá con una web o una caja y sumá sucursales o módulos cuando
              tu operación lo pida.
            </p>
          </div>
        </div>
      </section>

      {/* 6. CONTACTO DIRECTO */}
      <section
        id="contacto"
        className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24"
      >
        <div className="glass-surface rounded-[24px] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold text-brand-text">
              Contacto directo
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Contame qué necesita tu negocio
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Podés escribir por el formulario o mandar un mensaje directo por
              WhatsApp para evaluar qué solución se ajusta mejor.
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

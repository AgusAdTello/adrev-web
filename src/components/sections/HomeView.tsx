"use client";

import Link from "next/link";
import { ContactForm } from "@/components/shared/ContactForm";
import { brandConfig } from "@/config/brandConfig";
import { useApp } from "@/context/AppContext";
import {
  Globe,
  Monitor,
  Cloud,
  ArrowRight,
  CheckCircle2,
  Calculator,
  MessageCircle,
  ShieldCheck,
  Zap,
  Layers,
} from "lucide-react";

export function HomeView() {
  const { formatPrice } = useApp();

  const waUrl = `https://wa.me/${brandConfig.brand.whatsapp}?text=${encodeURIComponent(
    "Hola Agustín, vi la web de ADREV y quiero consultar por una página web o un sistema de gestión."
  )}`;

  const services = [
    {
      href: "/desarrollo-web",
      icon: Globe,
      badge: "Páginas web y catálogos",
      title: "Diseño de Páginas Web",
      description:
        "Sitios de presentación, catálogos con pedido directo a WhatsApp y plataformas mayoristas a medida para tu negocio.",
      bullets: [
        "Adaptadas a celulares y optimizadas para Google",
        "Catálogos con precio por bulto, unidad y carga desde Excel",
        "Sin comisiones por venta ni plantillas lentas",
      ],
      priceLabel: "Desde",
      price: formatPrice(180000, 160),
      cta: "Ver planes web",
    },
    {
      href: "/pos-escritorio",
      icon: Monitor,
      badge: "Programa instalable · Sin internet",
      title: "Sistema de Gestión POS Escritorio",
      description:
        "Programa para la computadora de tu mostrador. Cobrás y controlás tu stock incluso si se corta internet.",
      bullets: [
        "Funciona 100% offline en Windows, rápido y estable",
        "Ideal para almacenes, fiambrerías y locales (cobra por kilo)",
        "Control de stock, roles de empleados y tickets con tu logo",
      ],
      priceLabel: "Licencia desde",
      price: `${formatPrice(30000, 28)}/mes`,
      cta: "Ver POS Escritorio",
    },
    {
      href: "/pos-online",
      icon: Cloud,
      badge: "100% Online · Sin instalar nada",
      title: "Sistema de Gestión POS Web",
      description:
        "Entrás desde el navegador en tu celular, tablet o PC para cobrar y ver las ventas de tu negocio en tiempo real.",
      bullets: [
        "Sin instalaciones: se usa directo desde Chrome o Safari",
        "Control de caja diaria, turnos y libreta digital de fiados",
        "Aumentos masivos de precios por rubro en segundos",
      ],
      priceLabel: "Suscripción desde",
      price: `${formatPrice(18000, 16)}/mes`,
      cta: "Ver POS Web",
    },
  ];

  return (
    <div>
      {/* 1. HERO SIMPLE Y CLARO */}
      <section className="relative border-b border-border overflow-hidden">
        <div
          className="absolute inset-0 bg-tech-grid mask-radial-hero pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 pt-16 pb-20 sm:pt-24 sm:pb-28 text-center space-y-6">
          <p className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border bg-card text-brand-text text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span>Desarrollo Web y Sistemas de Gestión en Argentina</span>
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-foreground">
            Páginas web y sistemas de ventas{" "}
            <span className="font-serif italic font-normal text-brand-text">
              claros
            </span>{" "}
            para hacer crecer tu negocio
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            En <strong className="text-foreground">{brandConfig.brand.name}</strong>{" "}
            diseñamos páginas web a medida y desarrollamos sistemas de gestión
            comercial, tanto instalables para usar sin internet como 100% online.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#soluciones"
              className="bg-primary hover:bg-primary-hover text-primary-foreground font-semibold text-sm px-6 py-3.5 rounded-xl flex items-center gap-2 transition-colors"
            >
              <span>Ver soluciones</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <Link
              href="/cotizador-web"
              className="bg-card hover:bg-secondary text-foreground border border-border font-semibold text-sm px-6 py-3.5 rounded-xl flex items-center gap-2 transition-colors"
            >
              <Calculator className="w-4 h-4 text-brand-text" />
              <span>Cotizar página web</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. LAS 3 SOLUCIONES PRINCIPALES */}
      <section
        id="soluciones"
        className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-12"
      >
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-text">
            Qué ofrecemos
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Tres herramientas pensadas para vender y ordenar tu comercio
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Elegí la opción que mejor se adapte a tu forma de trabajar para ver
            detalles, precios y ejemplos de uso.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.href}
                className="bg-card border border-border rounded-2xl p-7 flex flex-col justify-between hover:border-primary/60 transition-colors shadow-xs"
              >
                <div className="space-y-4">
                  <div className="w-11 h-11 rounded-xl bg-accent text-brand-text flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>

                  <p className="text-xs font-semibold text-brand-text">
                    {service.badge}
                  </p>

                  <h3 className="text-xl font-bold text-foreground">
                    {service.title}
                  </h3>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-2.5 pt-2 text-xs sm:text-sm text-foreground">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-brand-text shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-border space-y-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-muted-foreground font-medium">
                      {service.priceLabel}
                    </span>
                    <span className="text-lg font-extrabold text-brand-text">
                      {service.price}
                    </span>
                  </div>

                  <Link
                    href={service.href}
                    className="w-full bg-primary hover:bg-primary-hover text-primary-foreground font-semibold text-xs sm:text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>{service.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. POR QUÉ TRABAJAR CON ADREV */}
      <section className="border-y border-border bg-secondary/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card border border-border rounded-2xl p-6 space-y-2">
            <Zap className="w-5 h-5 text-brand-text" />
            <h2 className="text-base font-bold text-foreground">
              Desarrollo directo, sin intermediarios
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Hablás directamente con quien programa tu web o sistema. Respuestas
              claras, plazos reales y soporte cercano.
            </p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6 space-y-2">
            <ShieldCheck className="w-5 h-5 text-brand-text" />
            <h2 className="text-base font-bold text-foreground">
              Sin comisiones ocultas por venta
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Tus ventas son 100% tuyas. No cobramos porcentajes sobre lo que
              facturás en tu catálogo ni en tu local.
            </p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6 space-y-2">
            <Layers className="w-5 h-5 text-brand-text" />
            <h2 className="text-base font-bold text-foreground">
              Pensado para crecer con tu negocio
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Podés empezar con una web simple o una caja en mostrador y sumar
              módulos a medida que tu comercio se expande.
            </p>
          </div>
        </div>
      </section>

      {/* 4. CONTACTO DIRECTO (WHATSAPP + FORMULARIO DE EMAIL) */}
      <section
        id="contacto"
        className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20"
      >
        <div className="bg-card border border-border rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-text">
              Contacto directo
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
              Contame qué necesitás para tu negocio
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Podés enviarme un mensaje desde este formulario o escribirme
              directo por WhatsApp. Respondo personalmente sin compromiso.
            </p>

            <div className="pt-2 space-y-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-primary hover:bg-primary-hover text-primary-foreground font-semibold text-sm px-6 py-3.5 rounded-xl inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Escribir por WhatsApp</span>
              </a>

              <p className="text-xs text-muted-foreground">
                Correo directo:{" "}
                <a
                  href={`mailto:${brandConfig.brand.email}`}
                  className="text-foreground font-medium hover:underline break-all"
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
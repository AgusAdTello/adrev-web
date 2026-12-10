"use client";

import Link from "next/link";
import { brandConfig } from "@/config/brandConfig";
import { MessageCircle, MapPin, Mail, ArrowUpRight } from "lucide-react";

export function Footer() {
  const waUrl = `https://wa.me/${brandConfig.brand.whatsapp}?text=${encodeURIComponent(
    "Hola Agustín, vi la web de ADREV y quiero consultar por una página web o un sistema de gestión."
  )}`;

  return (
    <footer className="border-t border-border bg-card/60 backdrop-blur-md pt-14 pb-24 lg:pb-14 px-4 sm:px-6 mt-24">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-border">
        {/* Identidad */}
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-full auto-contrast-accent flex items-center justify-center font-bold text-xs">
              A
            </span>
            <span className="font-semibold text-base tracking-tight text-foreground">
              {brandConfig.brand.name}
            </span>
          </div>
          <p className="text-muted-foreground text-xs leading-relaxed">
            {brandConfig.brand.slogan}
          </p>
        </div>

        {/* Soluciones */}
        <div>
          <h2 className="font-semibold text-sm text-foreground mb-3">
            Soluciones
          </h2>
          <ul className="space-y-1 text-xs text-muted-foreground">
            {brandConfig.navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-10 items-center hover:text-brand-text transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/cotizador-web"
                className="inline-flex min-h-10 items-center hover:text-brand-text transition-colors"
              >
                Cotizador web
              </Link>
            </li>
            <li>
              <a
                href={brandConfig.adrevOn.plansUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1 text-brand-text font-medium hover:underline"
              >
                <span>Planes ADREV-ON</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </a>
            </li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h2 className="font-semibold text-sm text-foreground mb-3">
            Información legal
          </h2>
          <ul className="space-y-1 text-xs text-muted-foreground">
            {brandConfig.legalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-10 items-center hover:text-brand-text transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contacto */}
        <div>
          <h2 className="font-semibold text-sm text-foreground mb-3">
            Contacto directo
          </h2>
          <ul className="space-y-1.5 text-xs text-muted-foreground">
            <li>
              <a
                href={`mailto:${brandConfig.brand.email}`}
                className="inline-flex min-h-10 items-center gap-2 hover:text-foreground transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-brand-text shrink-0" strokeWidth={1.5} />
                <span>{brandConfig.brand.email}</span>
              </a>
            </li>
            <li className="inline-flex min-h-10 items-center gap-2">
              <MapPin className="w-4 h-4 text-brand-text shrink-0" strokeWidth={1.5} />
              <span>{brandConfig.brand.location}</span>
            </li>
            <li>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1 text-brand-text font-semibold hover:underline"
              >
                <span>Escribir por WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs text-muted-foreground gap-2">
        <p>
          © {new Date().getFullYear()} {brandConfig.brand.name}. Todos los
          derechos reservados.
        </p>
        <p>Buenos Aires, Argentina.</p>
      </div>

      {/* Botón flotante de WhatsApp */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-40 auto-contrast-accent min-h-11 px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2 transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98]"
        aria-label="Contactar a ADREV por WhatsApp"
      >
        <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
        <span className="hidden sm:inline text-xs font-semibold">WhatsApp</span>
      </a>
    </footer>
  );
}

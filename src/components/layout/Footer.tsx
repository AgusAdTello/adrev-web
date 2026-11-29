"use client";

import Link from "next/link";
import { brandConfig } from "@/config/brandConfig";
import { MessageCircle, MapPin, Mail, ArrowUpRight } from "lucide-react";

export function Footer() {
  const waUrl = `https://wa.me/${brandConfig.brand.whatsapp}?text=${encodeURIComponent(
    "Hola Agustín, vi la web de ADREV y quiero consultar por una página web o un sistema de gestión."
  )}`;

  return (
    <footer className="bg-card border-t border-border pt-14 pb-10 px-4 mt-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-border">
        {/* Identidad */}
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-extrabold text-xs">
              A
            </span>
            <span className="font-extrabold text-lg tracking-tight text-foreground">
              {brandConfig.brand.name}
            </span>
          </div>
          <p className="text-muted-foreground text-xs leading-relaxed">
            {brandConfig.brand.slogan}
          </p>
        </div>

        {/* Secciones */}
        <div>
          <h2 className="font-bold text-xs uppercase tracking-wider text-foreground mb-4">
            Soluciones
          </h2>
          <ul className="space-y-2.5 text-xs text-muted-foreground">
            {brandConfig.navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="hover:text-brand-text transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/cotizador-web"
                className="hover:text-brand-text transition-colors"
              >
                Cotizador Web
              </Link>
            </li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h2 className="font-bold text-xs uppercase tracking-wider text-foreground mb-4">
            Información Legal
          </h2>
          <ul className="space-y-2.5 text-xs text-muted-foreground">
            {brandConfig.legalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="hover:text-brand-text transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contacto */}
        <div>
          <h2 className="font-bold text-xs uppercase tracking-wider text-foreground mb-4">
            Contacto Directo
          </h2>
          <ul className="space-y-2.5 text-xs text-muted-foreground">
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-brand-text shrink-0" />
              <a
                href={`mailto:${brandConfig.brand.email}`}
                className="hover:text-foreground transition-colors break-all"
              >
                {brandConfig.brand.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-brand-text shrink-0" />
              <span>{brandConfig.brand.location}</span>
            </li>
            <li className="pt-1">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-brand-text font-semibold hover:underline"
              >
                <span>Escribir por WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-muted-foreground gap-2">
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
        className="fixed bottom-5 right-5 z-40 bg-primary hover:bg-primary-hover text-primary-foreground px-4 py-3 rounded-full shadow-lg flex items-center gap-2 transition-transform hover:scale-105"
        aria-label="Contactar a ADREV por WhatsApp"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline text-xs font-semibold">WhatsApp</span>
      </a>
    </footer>
  );
}
"use client";

import Link from "next/link";
import { AdrevLogo } from "@/components/brand/AdrevLogo";
import { brandConfig } from "@/config/brandConfig";
import { MessageCircle, MapPin, Mail, ArrowUpRight } from "lucide-react";

export function Footer() {
  const waUrl = `https://wa.me/${brandConfig.brand.whatsapp}?text=${encodeURIComponent(
    "Hola Agustín, vi la web de ADREV y quiero consultar por una página web o un sistema de gestión."
  )}`;

  return (
    <footer data-band="carbon" className="border-t border-border bg-background pb-20 lg:pb-0">
      <div className="mx-auto max-w-6xl border-x border-border">
        <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-12 lg:divide-x">
          {/* Identidad */}
          <div className="space-y-4 p-6 sm:p-8 lg:col-span-4">
            <Link
              href="/"
              aria-label="adrev."
              className="inline-flex items-center text-foreground"
            >
              <AdrevLogo variant="full" className="h-6 w-auto" />
            </Link>
            <p className="text-muted-foreground text-xs leading-relaxed max-w-xs">
              {brandConfig.brand.slogan}
            </p>
            <p className="font-mono text-[11px] text-muted-foreground">
              Desarrollo web · adrev.on · adrev.pos
            </p>
          </div>

          {/* Soluciones */}
          <div className="p-6 sm:p-8 lg:col-span-3 space-y-3">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground">
              Soluciones
            </h2>
            <ul className="space-y-1 text-xs text-muted-foreground">
              {brandConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-9 items-center hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/cotizador-web"
                  className="inline-flex min-h-9 items-center hover:text-foreground transition-colors"
                >
                  Cotizador web
                </Link>
              </li>
              <li>
                <a
                  href={brandConfig.adrevOn.plansUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-1 text-brand-text font-medium hover:underline"
                >
                  <span>Planes adrev.on</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="p-6 sm:p-8 lg:col-span-2 space-y-3">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground">
              Legal
            </h2>
            <ul className="space-y-1 text-xs text-muted-foreground">
              {brandConfig.legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-9 items-center hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div className="p-6 sm:p-8 lg:col-span-3 space-y-3">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground">
              Contacto directo
            </h2>
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              <li>
                <a
                  href={`mailto:${brandConfig.brand.email}`}
                  className="inline-flex min-h-9 items-center gap-2 hover:text-foreground transition-colors break-all"
                >
                  <Mail className="w-3.5 h-3.5 text-brand-accent shrink-0" strokeWidth={1.6} />
                  <span>{brandConfig.brand.email}</span>
                </a>
              </li>
              <li className="inline-flex min-h-9 items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-brand-accent shrink-0" strokeWidth={1.6} />
                <span>{brandConfig.brand.location}</span>
              </li>
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-1 text-brand-text font-semibold hover:underline"
                >
                  <span>Escribir por WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border px-6 py-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs text-muted-foreground gap-2">
          <p>
            © {new Date().getFullYear()} {brandConfig.brand.name}. Todos los
            derechos reservados.
          </p>
          <p>Buenos Aires, Argentina.</p>
        </div>
      </div>

      {/* Botón flotante de WhatsApp */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-40 auto-contrast-accent min-h-11 px-4 py-2.5 rounded-full shadow-md flex items-center gap-2 transition-colors border border-border"
        aria-label="Contactar a ADREV por WhatsApp"
      >
        <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
        <span className="hidden sm:inline text-xs font-semibold">WhatsApp</span>
      </a>
    </footer>
  );
}

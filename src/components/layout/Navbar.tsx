"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, Moon, Menu, X, ArrowUpRight } from "lucide-react";
import { AdrevLogo } from "@/components/brand/AdrevLogo";
import { brandConfig } from "@/config/brandConfig";
import { useApp } from "@/context/AppContext";
import { PalettePicker } from "@/components/layout/PalettePicker";

export function Navbar() {
  const pathname = usePathname();
  const { direction, toggleTheme, currency, setCurrency } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      data-band="carbon"
      className="sticky top-0 z-50 border-b border-border bg-background/92 backdrop-blur-md"
    >
      <div className="mx-auto max-w-6xl border-x border-border px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Marca ADREV */}
        <div className="flex items-center gap-7">
          <Link
            href="/"
            aria-label="adrev. — Inicio"
            className="inline-flex items-center text-foreground shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
          >
            <AdrevLogo variant="full" className="h-5 sm:h-5.5 w-auto" />
          </Link>

          {/* Navegación Desktop */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-1 text-xs font-medium"
          >
            {brandConfig.navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`px-3 py-1.5 transition-colors ${
                    isActive
                      ? "bg-surface-elevated text-foreground font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Controles y CTA */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <PalettePicker />

          {/* Selector ARS / USD */}
          <div
            role="group"
            aria-label="Seleccionar moneda"
            className="hidden sm:flex items-center border border-border bg-card p-0.5 text-[11px] font-mono font-semibold"
          >
            <button
              type="button"
              onClick={() => setCurrency("ARS")}
              aria-pressed={currency === "ARS"}
              className={`px-2 py-1 transition-colors cursor-pointer ${
                currency === "ARS"
                  ? "auto-contrast-accent"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              ARS
            </button>
            <button
              type="button"
              onClick={() => setCurrency("USD")}
              aria-pressed={currency === "USD"}
              className={`px-2 py-1 transition-colors cursor-pointer ${
                currency === "USD"
                  ? "auto-contrast-accent"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              USD
            </button>
          </div>

          {/* Toggle Claro / Oscuro */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              direction === "carbon-mate"
                ? "Cambiar a superficie Piedra clara"
                : "Cambiar a superficie Carbón oscura"
            }
            title={
              direction === "carbon-mate"
                ? "Superficie Piedra (Claro)"
                : "Superficie Carbón (Oscuro)"
            }
            className="inline-flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center border border-border bg-card/85 hover:bg-surface-elevated transition-colors cursor-pointer text-foreground"
          >
            {direction === "carbon-mate" ? (
              <Sun className="w-4 h-4" strokeWidth={1.6} />
            ) : (
              <Moon className="w-4 h-4" strokeWidth={1.6} />
            )}
          </button>

          {/* Botón Cotizar */}
          <Link
            href="/cotizador-web"
            className="hidden sm:inline-flex h-9 items-center gap-1.5 auto-contrast-accent font-semibold text-xs px-3.5 transition-colors"
          >
            <span>Cotizar</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
          </Link>

          {/* Botón Menú Móvil */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center border border-border bg-card text-foreground cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" strokeWidth={1.6} />
            ) : (
              <Menu className="w-4 h-4" strokeWidth={1.6} />
            )}
          </button>
        </div>
      </div>

      {/* Menú Móvil */}
      {mobileMenuOpen ? (
        <div className="md:hidden border-t border-border bg-card px-4 py-4 space-y-3">
          <nav
            aria-label="Navegación móvil"
            className="flex flex-col divide-y divide-border border border-border"
          >
            {brandConfig.navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex min-h-11 items-center px-3.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-surface-elevated text-foreground font-semibold"
                      : "text-foreground hover:bg-surface-elevated"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-2 flex items-center justify-between gap-2">
            <div
              role="group"
              aria-label="Seleccionar moneda en móvil"
              className="flex items-center border border-border bg-background p-0.5 text-xs font-mono font-semibold"
            >
              <button
                type="button"
                onClick={() => setCurrency("ARS")}
                aria-pressed={currency === "ARS"}
                className={`min-h-10 px-3 cursor-pointer ${
                  currency === "ARS"
                    ? "auto-contrast-accent"
                    : "text-muted-foreground"
                }`}
              >
                ARS
              </button>
              <button
                type="button"
                onClick={() => setCurrency("USD")}
                aria-pressed={currency === "USD"}
                className={`min-h-10 px-3 cursor-pointer ${
                  currency === "USD"
                    ? "auto-contrast-accent"
                    : "text-muted-foreground"
                }`}
              >
                USD
              </button>
            </div>

            <Link
              href="/cotizador-web"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 min-h-11 inline-flex items-center justify-center auto-contrast-accent font-semibold text-xs px-4 transition-colors"
            >
              Cotizar web
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, Moon, Menu, X, ArrowUpRight } from "lucide-react";
import { brandConfig } from "@/config/brandConfig";
import { useApp } from "@/context/AppContext";
import { PalettePicker } from "@/components/layout/PalettePicker";

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, currency, setCurrency } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-3 z-50 px-3 sm:px-6 pointer-events-none">
      <div className="pointer-events-auto mx-auto max-w-6xl glass-pill px-3 sm:px-4 h-14 sm:h-15 flex items-center justify-between gap-2">
        {/* Marca ADREV */}
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 pl-1 rounded-full"
        >
          <span className="h-8 w-8 rounded-full auto-contrast-accent flex items-center justify-center font-bold text-xs tracking-tight">
            A
          </span>
          <span className="font-semibold text-base tracking-tight text-foreground">
            {brandConfig.brand.name}
          </span>
        </Link>

        {/* Navegación Desktop */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-1 text-sm font-medium"
        >
          {brandConfig.navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-full px-3.5 py-2 text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-brand-accent-soft text-brand-text font-semibold"
                    : "text-muted-foreground hover:bg-surface-elevated/80 hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Controles y CTA */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <PalettePicker />

          {/* Selector ARS / USD */}
          <div
            role="group"
            aria-label="Seleccionar moneda"
            className="hidden sm:flex items-center border border-border rounded-full bg-card/70 p-0.5 text-xs font-semibold"
          >
            <button
              type="button"
              onClick={() => setCurrency("ARS")}
              aria-pressed={currency === "ARS"}
              className={`px-2.5 py-1.5 rounded-full transition-colors cursor-pointer ${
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
              className={`px-2.5 py-1.5 rounded-full transition-colors cursor-pointer ${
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
              theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
            }
            className="inline-flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-border bg-card/70 hover:bg-surface-elevated transition-colors cursor-pointer text-foreground"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4" strokeWidth={1.5} />
            ) : (
              <Moon className="w-4 h-4" strokeWidth={1.5} />
            )}
          </button>

          {/* Botón Cotizar */}
          <Link
            href="/cotizador-web"
            className="hidden sm:inline-flex h-9 items-center gap-1.5 auto-contrast-accent font-semibold text-xs px-4 rounded-full transition-opacity hover:opacity-90"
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
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card/70 text-foreground cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" strokeWidth={1.5} />
            ) : (
              <Menu className="w-4 h-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Menú Móvil */}
      {mobileMenuOpen ? (
        <div className="pointer-events-auto md:hidden mx-auto max-w-6xl mt-2 glass-surface rounded-[22px] p-4 space-y-3">
          <nav aria-label="Navegación móvil" className="space-y-1">
            {brandConfig.navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex min-h-11 items-center px-3.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-brand-accent-soft text-brand-text font-semibold"
                      : "text-foreground hover:bg-surface-elevated"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-border flex items-center justify-between gap-3">
            <div
              role="group"
              aria-label="Seleccionar moneda en móvil"
              className="flex items-center border border-border rounded-full bg-card/70 p-0.5 text-xs font-semibold"
            >
              <button
                type="button"
                onClick={() => setCurrency("ARS")}
                aria-pressed={currency === "ARS"}
                className={`min-h-10 px-3.5 rounded-full cursor-pointer ${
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
                className={`min-h-10 px-3.5 rounded-full cursor-pointer ${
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
              className="flex-1 min-h-11 inline-flex items-center justify-center auto-contrast-accent font-semibold text-xs px-4 rounded-full transition-opacity hover:opacity-90"
            >
              Cotizar web
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}

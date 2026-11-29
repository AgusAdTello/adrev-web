"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { brandConfig } from "@/config/brandConfig";
import { useApp } from "@/context/AppContext";
import { Sun, Moon, Menu, X, ArrowUpRight } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, currency, setCurrency } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Marca ADREV */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <span className="w-7 h-7 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-extrabold text-xs tracking-tight shadow-xs">
            A
          </span>
          <span className="font-extrabold text-lg tracking-tight text-foreground">
            {brandConfig.brand.name}
          </span>
        </Link>

        {/* Navegación Desktop (4 enlaces) */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {brandConfig.navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-1 transition-colors ${
                  isActive
                    ? "text-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute -bottom-[21px] left-0 right-0 h-[2px] bg-primary" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Controles y CTA */}
        <div className="flex items-center gap-2">
          {/* Selector ARS / USD */}
          <div
            role="group"
            aria-label="Seleccionar moneda"
            className="hidden sm:flex items-center border border-border rounded-lg bg-secondary/70 p-0.5 text-xs font-semibold"
          >
            <button
              type="button"
              onClick={() => setCurrency("ARS")}
              aria-pressed={currency === "ARS"}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                currency === "ARS"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              ARS
            </button>
            <button
              type="button"
              onClick={() => setCurrency("USD")}
              aria-pressed={currency === "USD"}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                currency === "USD"
                  ? "bg-primary text-primary-foreground"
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
            className="p-2 rounded-lg border border-border bg-card hover:bg-secondary transition-colors cursor-pointer text-foreground"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          {/* Botón Cotizar */}
          <Link
            href="/cotizador-web"
            className="hidden sm:inline-flex items-center gap-1.5 bg-primary hover:bg-primary-hover text-primary-foreground font-semibold text-xs px-4 py-2.5 rounded-lg transition-colors"
          >
            <span>Cotizar</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          {/* Botón Menú Móvil */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Abrir o cerrar menú"
            className="md:hidden p-2 rounded-lg border border-border bg-card text-foreground cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Menú Móvil */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-background border-b border-border px-4 py-4 space-y-3">
          <nav aria-label="Navegación móvil" className="space-y-1">
            {brandConfig.navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-accent text-accent-foreground font-semibold"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-border flex items-center justify-between gap-3">
            <div className="flex items-center border border-border rounded-lg bg-secondary/70 p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setCurrency("ARS")}
                className={`px-3 py-1.5 rounded-md cursor-pointer ${
                  currency === "ARS"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground"
                }`}
              >
                ARS
              </button>
              <button
                type="button"
                onClick={() => setCurrency("USD")}
                className={`px-3 py-1.5 rounded-md cursor-pointer ${
                  currency === "USD"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground"
                }`}
              >
                USD
              </button>
            </div>

            <Link
              href="/cotizador-web"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 text-center bg-primary hover:bg-primary-hover text-primary-foreground font-semibold text-xs px-4 py-2.5 rounded-lg transition-colors"
            >
              Cotizar Proyecto
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
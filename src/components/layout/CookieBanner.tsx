"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const CONSENT_KEY = "adrev_cookie_consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(CONSENT_KEY);
    if (!saved) {
      setVisible(true);
    }
  }, []);

  const handleChoice = (choice: "accepted" | "essential") => {
    localStorage.setItem(CONSENT_KEY, choice);
    window.dispatchEvent(new CustomEvent("adrev-consent-updated", { detail: choice }));
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="dialog"
      aria-label="Aviso de cookies"
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-50 bg-card border border-border rounded-2xl p-4 shadow-xl space-y-3"
    >
      <p className="text-xs text-muted-foreground leading-relaxed">
        Usamos almacenamiento esencial para recordar tu tema y moneda, y
        analíticas opcionales para mejorar el sitio. Conocé más en nuestra{" "}
        <Link href="/privacidad" className="text-brand-text font-medium hover:underline">
          Política de Privacidad
        </Link>
        .
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => handleChoice("accepted")}
          className="flex-1 bg-primary hover:bg-primary-hover text-primary-foreground text-xs font-semibold py-2 px-3 rounded-lg transition-colors cursor-pointer"
        >
          Aceptar todo
        </button>
        <button
          type="button"
          onClick={() => handleChoice("essential")}
          className="flex-1 bg-secondary hover:bg-secondary/80 text-foreground border border-border text-xs font-semibold py-2 px-3 rounded-lg transition-colors cursor-pointer"
        >
          Solo esenciales
        </button>
      </div>
    </aside>
  );
}
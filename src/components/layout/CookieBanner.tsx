"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";

const CONSENT_KEY = "adrev_cookie_consent";
const CONSENT_EVENT = "adrev-consent-updated";

function subscribeConsent(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener(CONSENT_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(CONSENT_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

function getConsentSnapshot(): string | null {
  if (typeof window === "undefined") return "pending-ssr";
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch {
    return "essential";
  }
}

export function CookieBanner() {
  const consent = useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    () => "pending-ssr"
  );

  const handleChoice = (choice: "accepted" | "essential") => {
    try {
      localStorage.setItem(CONSENT_KEY, choice);
      window.dispatchEvent(
        new CustomEvent(CONSENT_EVENT, { detail: choice })
      );
    } catch {
      // Ignorar si localStorage no está disponible
    }
  };

  if (consent !== null) return null;

  return (
    <aside
      role="dialog"
      aria-label="Aviso de cookies"
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm z-40 glass-surface rounded-[20px] p-4 space-y-3"
    >
      <p className="text-xs text-muted-foreground leading-relaxed">
        Usamos almacenamiento local para recordar tu tema, paleta y moneda, y
        métricas opcionales de visita. Más info en{" "}
        <Link
          href="/privacidad"
          className="text-brand-text font-medium hover:underline"
        >
          Política de Privacidad
        </Link>
        .
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => handleChoice("accepted")}
          className="flex-1 min-h-11 auto-contrast-accent text-xs font-semibold py-2 px-3 rounded-xl transition-opacity hover:opacity-90 cursor-pointer"
        >
          Aceptar todo
        </button>
        <button
          type="button"
          onClick={() => handleChoice("essential")}
          className="flex-1 min-h-11 bg-card hover:bg-surface-elevated text-foreground border border-border text-xs font-semibold py-2 px-3 rounded-xl transition-colors cursor-pointer"
        >
          Solo esenciales
        </button>
      </div>
    </aside>
  );
}

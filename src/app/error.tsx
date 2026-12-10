"use client";

import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="max-w-xl mx-auto px-4 sm:px-6 py-24">
      <div className="glass-surface rounded-[24px] p-8 text-center space-y-6">
        <div className="w-12 h-12 rounded-2xl bg-destructive/10 text-destructive flex items-center justify-center mx-auto">
          <AlertTriangle className="w-6 h-6" strokeWidth={1.5} />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            Algo no salió como esperábamos
          </h1>
          <p className="text-sm text-muted-foreground">
            Hubo un inconveniente temporal al cargar esta sección. Podés
            intentar nuevamente o volver a la página principal.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={reset}
            className="min-h-11 auto-contrast-accent font-semibold text-sm px-5 py-2.5 rounded-full inline-flex items-center gap-2 hover:opacity-90 transition-opacity cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" strokeWidth={1.75} />
            <span>Reintentar</span>
          </button>

          <Link
            href="/"
            className="min-h-11 bg-card hover:bg-surface-elevated text-foreground border border-border font-semibold text-sm px-5 py-2.5 rounded-full inline-flex items-center transition-colors"
          >
            Ir al inicio
          </Link>
        </div>
      </div>
    </section>
  );
}

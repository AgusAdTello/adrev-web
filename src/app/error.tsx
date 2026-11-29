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
    <section className="max-w-xl mx-auto px-4 sm:px-6 py-24 text-center space-y-6">
      <div className="w-14 h-14 rounded-2xl bg-destructive/10 text-destructive flex items-center justify-center mx-auto">
        <AlertTriangle className="w-7 h-7" />
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground">
          Algo no salió como esperábamos
        </h1>
        <p className="text-sm text-muted-foreground">
          Hubo un inconveniente temporal al cargar esta sección. Podés intentar
          nuevamente o volver a la página principal.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={reset}
          className="bg-primary hover:bg-primary-hover text-primary-foreground font-semibold text-sm px-5 py-3 rounded-xl inline-flex items-center gap-2 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reintentar</span>
        </button>

        <Link
          href="/"
          className="bg-secondary hover:bg-secondary/80 text-foreground border border-border font-semibold text-sm px-5 py-3 rounded-xl transition-colors"
        >
          Ir al inicio
        </Link>
      </div>
    </section>
  );
}
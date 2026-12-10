import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <section className="max-w-xl mx-auto px-4 sm:px-6 py-24">
      <div className="glass-surface rounded-[24px] p-8 text-center space-y-6">
        <div className="w-12 h-12 rounded-2xl bg-brand-accent-soft text-brand-text flex items-center justify-center mx-auto">
          <SearchX className="w-6 h-6" strokeWidth={1.5} />
        </div>

        <div className="space-y-2">
          <p className="font-mono text-xs font-semibold text-brand-text">
            Error 404
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            No encontramos esta página
          </h1>
          <p className="text-sm text-muted-foreground">
            El enlace que seguiste puede haber cambiado o ya no está disponible.
          </p>
        </div>

        <div className="pt-2">
          <Link
            href="/"
            className="min-h-11 auto-contrast-accent font-semibold text-sm px-6 py-2.5 rounded-full inline-flex items-center gap-2 hover:opacity-90 transition-opacity"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
            <span>Volver al inicio</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

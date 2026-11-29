import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <section className="max-w-xl mx-auto px-4 sm:px-6 py-24 text-center space-y-6">
      <div className="w-14 h-14 rounded-2xl bg-accent text-brand-text flex items-center justify-center mx-auto">
        <SearchX className="w-7 h-7" />
      </div>

      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-text">
          Error 404
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground">
          No encontramos esta página
        </h1>
        <p className="text-sm text-muted-foreground">
          El enlace que seguiste puede haber cambiado o ya no está disponible.
        </p>
      </div>

      <div className="pt-2">
        <Link
          href="/"
          className="bg-primary hover:bg-primary-hover text-primary-foreground font-semibold text-sm px-6 py-3 rounded-xl inline-flex items-center gap-2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al inicio</span>
        </Link>
      </div>
    </section>
  );
}
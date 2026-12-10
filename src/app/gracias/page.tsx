import type { Metadata } from "next";
import Link from "next/link";
import { Check, ArrowLeft, MessageCircle } from "lucide-react";
import { brandConfig } from "@/config/brandConfig";

export const metadata: Metadata = {
  title: "Consulta recibida",
  description: "Confirmación de envío de consulta en ADREV.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function GraciasPage() {
  const waUrl = `https://wa.me/${brandConfig.brand.whatsapp}?text=${encodeURIComponent(
    "Hola Agustín, acabo de enviar una consulta desde el formulario de la web de ADREV."
  )}`;

  return (
    <section className="max-w-xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
      <div className="glass-surface rounded-[24px] p-8 text-center space-y-6">
        <div className="w-12 h-12 rounded-2xl bg-brand-accent-soft text-brand-text flex items-center justify-center mx-auto">
          <Check className="w-6 h-6" strokeWidth={1.75} />
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
          Recibimos tu consulta
        </h1>

        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Gracias por escribirnos. Te respondemos a tu correo a la brevedad. Si
          preferís hablar en el momento, podés escribirnos directo por
          WhatsApp.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="min-h-11 bg-card hover:bg-surface-elevated text-foreground border border-border font-semibold text-sm px-5 py-2.5 rounded-full inline-flex items-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            <span>Volver al inicio</span>
          </Link>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-11 auto-contrast-accent font-semibold text-sm px-5 py-2.5 rounded-full inline-flex items-center gap-2 hover:opacity-90 transition-opacity"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
            <span>Ir a WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}

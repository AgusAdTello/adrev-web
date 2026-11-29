import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowLeft, MessageCircle } from "lucide-react";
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
    <section className="max-w-2xl mx-auto px-4 sm:px-6 py-20 sm:py-28 text-center space-y-6">
      <div className="w-14 h-14 rounded-2xl bg-accent text-brand-text flex items-center justify-center mx-auto">
        <CheckCircle2 className="w-8 h-8" />
      </div>

      <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground">
        ¡Recibimos tu consulta!
      </h1>

      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
        Gracias por escribirnos. Te vamos a responder a tu correo lo antes
        posible. Si preferís una respuesta inmediata, también podés hablarnos
        directo por WhatsApp.
      </p>

      <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="bg-secondary hover:bg-secondary/80 text-foreground border border-border font-semibold text-sm px-5 py-3 rounded-xl inline-flex items-center gap-2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al inicio</span>
        </Link>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-primary hover:bg-primary-hover text-primary-foreground font-semibold text-sm px-5 py-3 rounded-xl inline-flex items-center gap-2 transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Ir a WhatsApp</span>
        </a>
      </div>
    </section>
  );
}
import type { Metadata } from "next";
import { brandConfig } from "@/config/brandConfig";

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description:
    "Información sobre cómo ADREV recopila, utiliza y protege los datos personales enviados a través del sitio web.",
  alternates: {
    canonical: "/privacidad",
  },
};

export default function PrivacidadPage() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="glass-surface rounded-[24px] p-6 sm:p-10 space-y-8">
        <header className="space-y-2 border-b border-border pb-6">
          <p className="text-xs font-semibold text-brand-text">
            Información legal
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
            Política de Privacidad
          </h1>
          <p className="text-xs text-muted-foreground">
            Última actualización: diciembre de 2026
          </p>
        </header>

        <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-semibold text-foreground">
              1. Responsable del tratamiento
            </h2>
            <p>
              El presente sitio web es administrado por{" "}
              <strong className="font-semibold text-foreground">
                Agustín Adriel Tello ({brandConfig.brand.name})
              </strong>
              , con domicilio operativo en {brandConfig.brand.location} y correo
              electrónico de contacto{" "}
              <a
                href={`mailto:${brandConfig.brand.email}`}
                className="text-brand-text hover:underline"
              >
                {brandConfig.brand.email}
              </a>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-foreground">
              2. Datos que recopilamos y finalidad
            </h2>
            <p>
              Únicamente recopilamos los datos que decidís enviarnos de forma
              voluntaria a través del formulario de contacto (nombre, correo
              electrónico, servicio de interés y mensaje) con el fin exclusivo
              de responder tu consulta, elaborar presupuestos y coordinar
              servicios de desarrollo de software.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-foreground">
              3. Almacenamiento local y cookies
            </h2>
            <p>
              El sitio utiliza almacenamiento local esencial para recordar tus
              preferencias de visualización (modo claro/oscuro, paleta de color
              y moneda) y tu decisión sobre el uso de cookies. Las métricas de
              navegación solo se habilitan si otorgás tu consentimiento en el
              aviso correspondiente.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-foreground">
              4. Protección y transferencia de datos
            </h2>
            <p>
              No vendemos, alquilamos ni cedemos tus datos personales a terceros.
              Todas las comunicaciones entre tu navegador y nuestro sitio viajan
              cifradas mediante HTTPS. Para el envío técnico del formulario
              utilizamos proveedores de correo electrónico que cumplen
              estándares internacionales de seguridad.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-foreground">
              5. Derechos del titular (Ley 25.326 — Argentina)
            </h2>
            <p>
              En cumplimiento de la Ley N° 25.326 de Protección de Datos
              Personales, podés ejercer en cualquier momento tus derechos de
              acceso, rectificación, actualización o supresión escribiendo a{" "}
              <a
                href={`mailto:${brandConfig.brand.email}`}
                className="text-brand-text hover:underline"
              >
                {brandConfig.brand.email}
              </a>
              . La Agencia de Acceso a la Información Pública (AAIP), en su
              carácter de Órgano de Control de la Ley N° 25.326, tiene la
              atribución de atender las denuncias y reclamos que interpongan
              quienes resulten afectados en sus derechos.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}

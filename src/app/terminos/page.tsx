import type { Metadata } from "next";
import { brandConfig } from "@/config/brandConfig";

export const metadata: Metadata = {
  title: "Términos y Condiciones",
  description:
    "Condiciones generales de uso del sitio web y contratación de servicios de desarrollo web y sistemas POS de ADREV.",
  alternates: {
    canonical: "/terminos",
  },
};

export default function TerminosPage() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="glass-surface rounded-[24px] p-6 sm:p-10 space-y-8">
        <header className="space-y-2 border-b border-border pb-6">
          <p className="text-xs font-semibold text-brand-text">
            Información legal
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
            Términos y Condiciones
          </h1>
          <p className="text-xs text-muted-foreground">
            Última actualización: diciembre de 2026
          </p>
        </header>

        <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-semibold text-foreground">
              1. Objeto del sitio
            </h2>
            <p>
              Este sitio web tiene carácter informativo y comercial sobre los
              servicios de diseño web, catálogos digitales y sistemas de gestión
              comercial (POS de escritorio y ADREV-ON en la web) ofrecidos por{" "}
              <strong className="font-semibold text-foreground">
                {brandConfig.brand.name}
              </strong>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-foreground">
              2. Precios y presupuestos
            </h2>
            <p>
              Los valores publicados en el sitio y calculados mediante el
              cotizador interactivo son referenciales y están sujetos a
              confirmación formal según el alcance técnico final de cada
              proyecto. Ninguna contratación se considera vigente hasta la
              aceptación expresa de la propuesta acordada entre ambas partes.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-foreground">
              3. Propiedad intelectual y licencias
            </h2>
            <p>
              En los proyectos de desarrollo web a medida, una vez abonada la
              totalidad del presupuesto convenido, el cliente recibe los
              derechos de uso sobre el sitio entregado. En el caso de los
              sistemas de gestión POS, se otorga una licencia de uso (mensual o
              definitiva según el plan contratado) para el comercio autorizado,
              quedando prohibida su reventa o redistribución sin autorización
              previa por escrito.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-foreground">
              4. Uso adecuado del sitio
            </h2>
            <p>
              El usuario se compromete a utilizar el sitio y sus formularios de
              manera lícita, absteniéndose de realizar envíos automatizados,
              pruebas de intrusión no autorizadas o acciones que afecten la
              disponibilidad del servicio.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-foreground">
              5. Jurisdicción y contacto
            </h2>
            <p>
              Estos términos se rigen por las leyes vigentes de la República
              Argentina. Ante cualquier duda o consulta comercial podés escribir a{" "}
              <a
                href={`mailto:${brandConfig.brand.email}`}
                className="text-brand-text hover:underline"
              >
                {brandConfig.brand.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}

import type { Metadata } from "next";
import { DesarrolloWebView } from "@/components/sections/DesarrolloWebView";

export const metadata: Metadata = {
  title: "Diseño de Páginas Web y Catálogos Online",
  description:
    "Desarrollo de páginas web de presentación, catálogos con pedido a WhatsApp y plataformas mayoristas con actualización desde Excel.",
  alternates: {
    canonical: "/desarrollo-web",
  },
};

export default function DesarrolloWebPage() {
  return <DesarrolloWebView />;
}
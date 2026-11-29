import type { Metadata } from "next";
import { CotizadorWebView } from "@/components/sections/CotizadorWebView";

export const metadata: Metadata = {
  title: "Cotizador de Páginas Web y Catálogos",
  description:
    "Calculá el costo estimado de tu sitio web o catálogo mayorista eligiendo plan base y módulos opcionales.",
  alternates: {
    canonical: "/cotizador-web",
  },
};

export default function CotizadorWebPage() {
  return <CotizadorWebView />;
}
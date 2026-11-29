import type { Metadata } from "next";
import { PosEscritorioView } from "@/components/sections/PosEscritorioView";

export const metadata: Metadata = {
  title: "Sistema de Gestión POS Escritorio (Sin Internet)",
  description:
    "Programa de ventas, caja y control de stock para Windows que funciona 100% sin internet. Ideal para almacenes, fiambrerías y comercios.",
  alternates: {
    canonical: "/pos-escritorio",
  },
};

export default function PosEscritorioPage() {
  return <PosEscritorioView />;
}
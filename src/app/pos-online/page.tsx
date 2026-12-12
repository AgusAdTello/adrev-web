import type { Metadata } from "next";
import { PosOnlineView } from "@/components/sections/PosOnlineView";

export const metadata: Metadata = {
  title: "ADREV-ON | Sistema de Gestión POS Web Multi-Sucursal",
  description:
    "ADREV-ON: punto de venta 100% online para cobrar desde el navegador, controlar stock por sucursal, turnos con arqueo ciego y usuarios individuales por empleado.",
  alternates: {
    canonical: "/pos-online",
  },
};

export default function PosOnlinePage() {
  return <PosOnlineView />;
}

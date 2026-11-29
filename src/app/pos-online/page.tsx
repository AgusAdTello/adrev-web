import type { Metadata } from "next";
import { PosOnlineView } from "@/components/sections/PosOnlineView";

export const metadata: Metadata = {
  title: "Sistema de Gestión POS Web (100% Online)",
  description:
    "Sistema de ventas, caja y stock 100% online para usar desde el navegador en celular, tablet o PC sin instalar nada.",
  alternates: {
    canonical: "/pos-online",
  },
};

export default function PosOnlinePage() {
  return <PosOnlineView />;
}
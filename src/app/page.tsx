import type { Metadata } from "next";
import { HomeView } from "@/components/sections/HomeView";

export const metadata: Metadata = {
  title: "Diseño de Páginas Web y Sistemas de Gestión POS",
  description:
    "Diseño de páginas web, catálogos mayoristas y sistemas de gestión comercial (POS offline para PC y POS online en la nube) en Argentina.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return <HomeView />;
}
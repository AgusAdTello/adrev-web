import type { Metadata } from "next";
import { Poppins, Libre_Baskerville } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { StructuredData } from "@/components/seo/StructuredData";
import { ConsentAnalytics } from "@/components/analytics/ConsentAnalytics";
import { brandConfig } from "@/config/brandConfig";

const poppins = Poppins({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

const libreBaskerville = Libre_Baskerville({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-libre-baskerville",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(brandConfig.brand.siteUrl),
  title: {
    default: `${brandConfig.brand.name} | Diseño de Páginas Web y Sistemas de Gestión POS`,
    template: `%s | ${brandConfig.brand.name}`,
  },
  description: brandConfig.brand.slogan,
  keywords: [
    "diseño de páginas web",
    "catálogo online WhatsApp",
    "sistema de gestión de ventas",
    "POS escritorio sin internet",
    "POS web online",
    "software para comercios Argentina",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: brandConfig.brand.siteUrl,
    siteName: brandConfig.brand.name,
    title: `${brandConfig.brand.name} | Diseño de Páginas Web y Sistemas de Gestión POS`,
    description: brandConfig.brand.slogan,
  },
  twitter: {
    card: "summary_large_image",
    title: `${brandConfig.brand.name} | Diseño de Páginas Web y Sistemas de Gestión POS`,
    description: brandConfig.brand.slogan,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${poppins.variable} ${libreBaskerville.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-150">
        <StructuredData />
        <AppProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CookieBanner />
          <ConsentAnalytics />
        </AppProvider>
      </body>
    </html>
  );
}
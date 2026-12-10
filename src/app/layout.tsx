import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { StructuredData } from "@/components/seo/StructuredData";
import { ConsentAnalytics } from "@/components/analytics/ConsentAnalytics";
import { brandConfig } from "@/config/brandConfig";
import { getInlineInitScript } from "@/lib/theme/colorimetry";

const plusJakarta = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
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
    "catálogo mayorista bulto y unidad",
    "ADREV-ON",
    "sistema de gestión POS web",
    "POS escritorio sin internet",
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
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="dark light" />
        <script
          dangerouslySetInnerHTML={{ __html: getInlineInitScript() }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-150">
        <a
          href="#contenido-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-primary-foreground"
        >
          Saltar al contenido
        </a>
        <StructuredData />
        <AppProvider>
          <Navbar />
          <main id="contenido-principal" className="flex-1">
            {children}
          </main>
          <Footer />
          <CookieBanner />
          <ConsentAnalytics />
        </AppProvider>
      </body>
    </html>
  );
}

import { brandConfig } from "@/config/brandConfig";

export function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: brandConfig.brand.name,
    url: brandConfig.brand.siteUrl,
    email: brandConfig.brand.email,
    description: brandConfig.brand.slogan,
    areaServed: {
      "@type": "Country",
      name: "Argentina",
    },
    address: {
      "@type": "PostalAddress",
      addressRegion: "Buenos Aires",
      addressCountry: "AR",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios y Sistemas de ADREV",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Diseño de Páginas Web y Catálogos Online",
            url: `${brandConfig.brand.siteUrl}/desarrollo-web`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "SoftwareApplication",
            name: "ADREV POS Escritorio",
            operatingSystem: "Windows",
            applicationCategory: "BusinessApplication",
            url: `${brandConfig.brand.siteUrl}/pos-escritorio`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "SoftwareApplication",
            name: "ADREV POS Web",
            operatingSystem: "Web",
            applicationCategory: "BusinessApplication",
            url: `${brandConfig.brand.siteUrl}/pos-online`,
          },
        },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
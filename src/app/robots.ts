import type { MetadataRoute } from "next";
import { brandConfig } from "@/config/brandConfig";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = brandConfig.brand.siteUrl;

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/gracias"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
import type { MetadataRoute } from "next";
import { brandConfig } from "@/config/brandConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = brandConfig.brand.siteUrl;
  const now = new Date();

  const routes: Array<{
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }> = [
    { path: "", priority: 1.0, changeFrequency: "weekly" },
    { path: "/desarrollo-web", priority: 0.9, changeFrequency: "weekly" },
    { path: "/pos-escritorio", priority: 0.9, changeFrequency: "weekly" },
    { path: "/pos-online", priority: 0.9, changeFrequency: "weekly" },
    { path: "/cotizador-web", priority: 0.8, changeFrequency: "monthly" },
    { path: "/privacidad", priority: 0.3, changeFrequency: "yearly" },
    { path: "/terminos", priority: 0.3, changeFrequency: "yearly" },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { LEGAL_SLUGS } from "@/i18n/legalDictionary";
import { SITE } from "@/data/site";

// გაშვებისას შეცვალეთ რეალური დომენით
const BASE = "https://nyxavor-store.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  // დემო-რეჟიმში საიტის რუკა ცარიელია
  if (SITE.demo) return [];

  const now = new Date();
  return [
    { url: BASE, lastModified: now },
    { url: `${BASE}/catalog`, lastModified: now },
    ...products.map((p) => ({
      url: `${BASE}/product/${p.slug}`,
      lastModified: now,
    })),
    ...LEGAL_SLUGS.map((s) => ({
      url: `${BASE}/info/${s}`,
      lastModified: now,
    })),
  ];
}

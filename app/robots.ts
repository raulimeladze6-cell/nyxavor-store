import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";

// გაშვებისას შეცვალეთ რეალური დომენით (მაგ. https://nyxavorstore.com)
const BASE = "https://nyxavor-store.vercel.app";

export default function robots(): MetadataRoute.Robots {
  // დემო-რეჟიმში ძებნის სისტემებს ვუკრძალავთ ინდექსაციას
  if (SITE.demo) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api/", "/profile", "/cart", "/checkout"],
    },
    sitemap: `${BASE}/sitemap.xml`,
  };
}

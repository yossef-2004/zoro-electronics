import type { MetadataRoute } from "next";
import { STORE } from "@/data/store";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/cart", "/checkout"] },
    sitemap: `${STORE.siteUrl}/sitemap.xml`,
  };
}

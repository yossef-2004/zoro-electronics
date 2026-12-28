import type { MetadataRoute } from "next";
import { CATEGORIES, PRODUCTS } from "@/data/products";
import { STORE } from "@/data/store";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = STORE.siteUrl;
  const pages = ["", "/products", "/categories", "/gallery", "/about", "/contact"].map((p) => ({ url: `${base}${p}` }));
  return [
    ...pages,
    ...CATEGORIES.map((c) => ({ url: `${base}/categories/${c.slug}` })),
    ...PRODUCTS.map((p) => ({ url: `${base}/products/${p.slug}` })),
  ];
}

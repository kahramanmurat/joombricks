import type { MetadataRoute } from "next";
import { products } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const productPages = products.map((p) => ({
    url: `https://joombricks.com/products/${p.slug}`,
    lastModified: new Date(),
  }));

  return [
    {
      url: "https://joombricks.com",
      lastModified: new Date(),
    },
    ...productPages,
  ];
}

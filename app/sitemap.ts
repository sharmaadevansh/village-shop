import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { DEMO_DOMAIN } from "@/data/translations";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: DEMO_DOMAIN,
      changeFrequency: "weekly",
      priority: 1
    },
    ...products.map((product) => ({
      url: `${DEMO_DOMAIN}/products/${product.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8
    }))
  ];
}

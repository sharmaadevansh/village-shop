import type { MetadataRoute } from "next";
import { products } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.dadalaai.com";

  return [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1
    },
    ...products.map((product) => ({
      url: `${baseUrl}/products/${product.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8
    }))
  ];
}

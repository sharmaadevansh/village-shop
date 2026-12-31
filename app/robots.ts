import type { MetadataRoute } from "next";
import { DEMO_DOMAIN } from "@/data/translations";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/"
    },
    sitemap: `${DEMO_DOMAIN}/sitemap.xml`
  };
}

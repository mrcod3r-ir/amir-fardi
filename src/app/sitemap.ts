import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

/** Generated at /sitemap.xml during `next build`. Single-page site. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}

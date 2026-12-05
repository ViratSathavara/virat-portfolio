import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Crawling stays allowed so search engines can read the noindex tag while indexing is off.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, ...(site.allowIndexing && { sitemap: `${site.url}/sitemap.xml` }) };
}

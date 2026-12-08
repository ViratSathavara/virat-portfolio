import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** AI crawler policy. "allow" lets assistants read and cite the site; change a value to "block" to refuse one. */
const aiBots: Record<string, "allow" | "block"> = {
  GPTBot: "allow", "OAI-SearchBot": "allow", ClaudeBot: "allow", PerplexityBot: "allow", "Google-Extended": "allow",
};

// Crawling stays allowed so search engines can read the noindex tag while indexing is off.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      ...Object.entries(aiBots).map(([userAgent, policy]) => (policy === "allow" ? { userAgent, allow: "/", disallow: "/api/" } : { userAgent, disallow: "/" })),
    ],
    ...(site.allowIndexing && { sitemap: `${site.url}/sitemap.xml` }),
  };
}

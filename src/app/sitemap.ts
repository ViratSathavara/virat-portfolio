import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/case-studies";
import { services } from "@/content/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", "/case-studies", "/resume", "/contact", "/privacy",
    ...services.map((s) => `/services/${s.slug}`), ...caseStudies.map((s) => `/case-studies/${s.slug}`)];
  return pages.map((path) => ({ url: `${site.url}${path}`, lastModified: site.updated }));
}

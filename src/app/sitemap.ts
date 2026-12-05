import type { MetadataRoute } from "next";
import { posts } from "@/content/posts";
import { services } from "@/content/services";
import { work } from "@/content/work";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/services", "/work", "/about", "/blog", "/contact", "/privacy",
    ...services.map((s) => `/services/${s.slug}`), ...work.map((w) => `/work/${w.slug}`), ...posts.map((p) => `/blog/${p.slug}`)];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}

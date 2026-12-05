import { languages, skills } from "@/content/profile";
import { site } from "./site";

const abs = (path: string) => `${site.url}${path}`;
const personId = abs("/#person");

export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person", "@id": personId, name: site.name, url: site.url, image: abs(site.photo), jobTitle: site.role,
      description: site.description, email: `mailto:${site.email}`, telephone: site.phone.replace(/ /g, ""),
      address: { "@type": "PostalAddress", addressRegion: "Gujarat", addressCountry: "IN" },
      brand: { "@type": "Brand", name: site.name, logo: { "@type": "ImageObject", url: abs(site.logo), width: 512, height: 512 } },
      alumniOf: { "@type": "CollegeOrUniversity", name: "S. R. Patel Engineering College, Unjha" },
      knowsAbout: skills.flatMap((s) => s.items), knowsLanguage: languages, sameAs: [site.github, site.linkedin],
    },
    { "@type": "WebSite", "@id": abs("/#website"), url: site.url, name: site.name, publisher: { "@id": personId }, inLanguage: "en" },
  ],
};

export const profileSchema = { "@context": "https://schema.org", "@type": "ProfilePage", url: abs("/about"), mainEntity: { "@id": personId } };

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: abs(item.path) })),
});

export const serviceSchema = (name: string, description: string, path: string) => ({
  "@context": "https://schema.org", "@type": "Service", name, description, url: abs(path), provider: { "@id": personId },
});

export const workSchema = (name: string, description: string, path: string, image: string) => ({
  "@context": "https://schema.org", "@type": "CreativeWork", name, description, url: abs(path), image: abs(image), creator: { "@id": personId },
});

export const postSchema = (title: string, description: string, path: string, date: string) => ({
  "@context": "https://schema.org", "@type": "BlogPosting", headline: title, description, url: abs(path), datePublished: date, author: { "@id": personId }, publisher: { "@id": personId },
});

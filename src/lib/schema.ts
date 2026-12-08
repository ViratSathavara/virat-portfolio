import { education, languages, skills } from "@/content/profile";
import { site } from "./site";

export const abs = (path: string) => `${site.url}${path}`;
const person = { "@id": abs("/#person") };
const context = "https://schema.org";
const description = `${site.statement} ${site.availability}.`;

export const siteSchema = {
  "@context": context,
  "@graph": [
    {
      "@type": "Person", ...person, name: site.name, url: site.url, image: abs(site.photo), jobTitle: site.role, description,
      email: `mailto:${site.email}`, telephone: site.phone.replace(/ /g, ""),
      address: { "@type": "PostalAddress", addressRegion: "Gujarat", addressCountry: "IN" },
      brand: { "@type": "Brand", name: site.name, logo: { "@type": "ImageObject", url: abs(site.logo), width: 512, height: 512 } },
      alumniOf: { "@type": "CollegeOrUniversity", name: education[0].school },
      hasCredential: { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: education[0].degree, recognizedBy: { "@type": "CollegeOrUniversity", name: education[0].school } },
      // Add worksFor and hasOccupation here once the current role is confirmed.
      knowsAbout: skills.flatMap((s) => s.items), knowsLanguage: languages, sameAs: [site.github, site.linkedin],
    },
    { "@type": "WebSite", "@id": abs("/#website"), url: site.url, name: site.name, publisher: person, inLanguage: "en-IN" },
  ],
};

export const profileSchema = (path: string) => ({ "@context": context, "@type": "ProfilePage", url: abs(path), dateModified: site.updated, mainEntity: person });

export type Crumb = { name: string; path: string };
export const breadcrumbSchema = (items: Crumb[]) => ({
  "@context": context, "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: abs(item.path) })),
});

export const faqSchema = (items: { q: string; a: string }[]) => ({
  "@context": context, "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const serviceSchema = (name: string, serviceType: string, text: string, path: string) => ({
  "@context": context, "@type": "Service", name, serviceType, description: text, url: abs(path), areaServed: { "@type": "Country", name: "India" }, provider: person,
});

export const collectionSchema = (name: string, path: string, urls: string[]) => ({
  "@context": context, "@type": "CollectionPage", name, url: abs(path), about: person,
  mainEntity: { "@type": "ItemList", itemListElement: urls.map((u, i) => ({ "@type": "ListItem", position: i + 1, url: abs(u) })) },
});

export const studySchema = (v: { name: string; description: string; path: string; industry: string; keywords: string[] }) => ({
  "@context": context, "@type": "CreativeWork", name: v.name, headline: v.name, description: v.description, url: abs(v.path),
  image: abs(`${v.path}/opengraph-image`), keywords: v.keywords.join(", "), about: v.industry,
  datePublished: site.updated, dateModified: site.updated, author: person, creator: person,
});

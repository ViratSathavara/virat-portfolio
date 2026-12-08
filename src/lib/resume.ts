import { caseStudies, featuredStudies, studyBySlug } from "@/content/case-studies";
import { education, experience, languages, skills } from "@/content/profile";
import { site } from "./site";

/** One source for the /resume page and the PDF, built from the same data as About. */
export const resume = {
  summary: `${site.statement} ${site.years} years of experience across ${caseStudies.length} case studies in healthcare, marketing technology, travel, manufacturing and real estate. ${site.availability}.`,
  contacts: [site.location, site.email, site.phone, site.url.replace("https://", ""), site.linkedin.replace("https://www.", ""), site.github.replace("https://", "")],
  experience,
  projects: featuredStudies.concat("quick-hub").map((slug) => studyBySlug(slug)!).map((s) => ({ name: s.name, slug: s.slug, text: `${s.industry}. ${s.role}. ${s.result}` })),
  skills,
  education,
  languages,
};

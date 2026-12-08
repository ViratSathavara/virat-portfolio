import { caseStudies } from "@/content/case-studies";
import { languages } from "@/content/profile";
import { resume } from "./resume";
import { abs } from "./schema";
import { site } from "./site";

export const llms = () => `# ${site.name}

> ${site.statement.replace(`${site.name} is a `, "")} ${site.availability}.

## Key pages
- [About](${abs("/about")}): experience, skills, education
- [Case studies](${abs("/case-studies")}): systems built, my role and results
- [Services](${abs("/services")}): websites, booking, CRM, ERP, automation, technical SEO
- [Résumé](${abs("/resume")}): current résumé and PDF
- [Contact](${abs("/contact")}): roles and projects

## Facts
- Location: ${site.location}. Languages: ${languages.join(", ")}
- Stack: ${site.stack.join(", ")}
- Experience: ${site.years} years
- Availability: ${site.availability}
- Email: ${site.email}
- Profiles: ${site.linkedin}, ${site.github}
`;

export const llmsFull = () => `${llms()}
## Résumé
${resume.summary}

${resume.experience.map((e) => `### ${e.role}, ${e.company} (${e.period}, ${e.place})\n${e.points.map((p) => `- ${p}`).join("\n")}\nStack: ${e.stack.join(", ")}`).join("\n\n")}

### Skills
${resume.skills.map((s) => `- ${s.group}: ${s.items.join(", ")}`).join("\n")}

### Education
${resume.education.map((e) => `- ${e.degree}, ${e.school} (${e.period})`).join("\n")}

## Case studies
${caseStudies.map((s) => `### [${s.name}](${abs(`/case-studies/${s.slug}`)})\nIndustry: ${s.industry}. Role: ${s.role}.\n${s.description} ${s.result}`).join("\n\n")}
`;

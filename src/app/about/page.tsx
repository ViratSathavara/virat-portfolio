import Image from "next/image";
import { CtaBand } from "@/components/sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button, Container, PageHeader } from "@/components/ui";
import { education, experience, languages, skills } from "@/content/profile";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbSchema, profileSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata = pageMeta("Experience, Skills and Education", "Work experience, skills and education of Virat Sathavara, a React and Next.js Frontend Engineer from Gujarat, India.", "/about");

const h2 = "font-display text-3xl font-bold tracking-tight md:text-4xl";

export default function About() {
  return (
    <>
      <JsonLd data={profileSchema} />
      <JsonLd data={breadcrumbSchema([{ name: "About", path: "/about" }])} />
      <PageHeader eyebrow="About" title="I care about interfaces that are clear and quick." intro="I'm Virat Sathavara, a Frontend Engineer from Gujarat. I have worked on a healthcare workforce portal, marketing and advertising platforms and websites for businesses across several industries." />
      <Container>
        <div className="grid gap-12 py-16 md:grid-cols-[1fr_2fr] md:py-24">
          <aside className="space-y-6 md:sticky md:top-24 md:self-start">
            <div className="relative aspect-[4/5] max-w-xs overflow-hidden rounded-xl"><Image src={site.photo} alt="Portrait of Virat Sathavara" fill sizes="320px" className="object-cover object-top" /></div>
            <p className="text-sm text-soft">{site.location}<br />Speaks {languages.join(", ")}</p>
            <Button href="/contact" variant="outline">Contact me</Button>
          </aside>
          <div>
            <h2 className={h2}>Experience</h2>
            <ol className="mt-8 border-t border-rule">{experience.map((e) => (
              <li key={e.company} className="border-b border-rule py-8">
                <p className="font-mono text-xs uppercase tracking-wider text-soft">{e.period} · {e.place}</p>
                <h3 className="mt-3 font-display text-2xl font-bold">{e.role}, {e.company}</h3>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-soft">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </li>
            ))}</ol>
            <h2 className={`${h2} mt-16`}>Skills</h2>
            <dl className="mt-8 border-t border-rule">{skills.map((s) => <div key={s.group} className="grid gap-2 border-b border-rule py-5 sm:grid-cols-[11rem_1fr]"><dt className="font-semibold">{s.group}</dt><dd className="text-soft">{s.items.join(", ")}</dd></div>)}</dl>
            <h2 className={`${h2} mt-16`}>Education</h2>
            <ul className="mt-8 border-t border-rule">{education.map((e) => <li key={e.school} className="border-b border-rule py-5"><h3 className="font-semibold">{e.degree}</h3><p className="text-soft">{e.school}</p><p className="mt-1 font-mono text-xs text-soft">{[e.period, e.grade].filter(Boolean).join(" · ")}</p></li>)}</ul>
          </div>
        </div>
      </Container>
      <CtaBand />
    </>
  );
}

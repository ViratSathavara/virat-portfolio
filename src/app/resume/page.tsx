import Link from "next/link";
import { Download } from "lucide-react";
import { CtaBand } from "@/components/sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button, Container, PageHeader, Updated, buttonClass } from "@/components/ui";
import { pageMeta } from "@/lib/metadata";
import { resume } from "@/lib/resume";
import { profileSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata = pageMeta("Resume | Virat Sathavara, Frontend Engineer",
  "Resume of Virat Sathavara, Frontend Engineer in Gujarat, India: React, Next.js and TypeScript experience, projects, skills, education and PDF.", "/resume");

const h2 = "mt-12 border-b-2 border-ink pb-2 font-display text-2xl font-bold";

export default function Resume() {
  return (
    <>
      <JsonLd data={profileSchema("/resume")} />
      <PageHeader crumbs={[{ name: "Résumé", path: "/resume" }]} eyebrow="Résumé" title={`${site.name}, ${site.role}`} intro={resume.summary} meta={<Updated date={site.updated} />} />
      <Container>
        <div className="max-w-3xl py-12 md:py-16">
          <div className="flex flex-wrap gap-3">
            <a href={site.resumePdf} download className={buttonClass("solid")}>Download résumé (PDF)<Download aria-hidden className="h-4 w-4" /></a>
            <Button href="/contact?intent=job" variant="outline">Contact me about a role</Button>
          </div>
          <p className="mt-6 break-words text-soft">{resume.contacts.join(" · ")}</p>

          <h2 className={h2}>Experience</h2>
          {resume.experience.map((e) => (
            <section key={e.company} className="mt-6">
              <h3 className="text-lg font-semibold">{e.role}, {e.company}</h3>
              <p className="text-sm text-soft">{e.period} · {e.place}</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-soft">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <p className="mt-2 text-sm"><b>Stack:</b> {e.stack.join(", ")}</p>
            </section>
          ))}

          <h2 className={h2}>Selected case studies</h2>
          <ul className="mt-4 space-y-3">{resume.projects.map((p) => <li key={p.slug}><Link href={`/case-studies/${p.slug}`} className="font-semibold text-brand underline underline-offset-4">{p.name}</Link><span className="text-soft">: {p.text}</span></li>)}</ul>

          <h2 className={h2}>Skills</h2>
          <ul className="mt-4 space-y-2">{resume.skills.map((s) => <li key={s.group}><b>{s.group}:</b> <span className="text-soft">{s.items.join(", ")}</span></li>)}</ul>

          <h2 className={h2}>Education</h2>
          <ul className="mt-4 space-y-3">{resume.education.map((e) => <li key={e.school}><b>{e.degree}</b><span className="block text-soft">{e.school}, {[e.period, e.grade].filter(Boolean).join(", ")}</span></li>)}</ul>

          <h2 className={h2}>Languages</h2>
          <p className="mt-4 text-soft">{resume.languages.join(", ")}</p>
          <p className="mt-10 text-soft">Full details and work preferences are on the <Link href="/about" className="font-semibold text-brand underline underline-offset-4">About page</Link>.</p>
        </div>
      </Container>
      <CtaBand />
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { Award, FileText, GraduationCap, Languages, Mail } from "lucide-react";
import { CtaBand, Faq, QuickFacts } from "@/components/sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button, Container, PageHeader, Updated } from "@/components/ui";
import { TechList, brands } from "@/components/ui/icons";
import { aboutFaqs } from "@/content/faq";
import { education, experience, languages, skills } from "@/content/profile";
import { pageMeta } from "@/lib/metadata";
import { profileSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata = pageMeta("About Virat Sathavara | Frontend Engineer in Gujarat",
  "Frontend Engineer with 2+ years in React, Next.js and TypeScript. See my experience at Coddit64 and Cloudpeak, skills, education and how I work.", "/about");

const h2 = "font-display text-3xl font-bold tracking-tight md:text-4xl";
const link = "inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-brand decoration-2 underline-offset-4 hover:text-brand";

export default function About() {
  return (
    <>
      <JsonLd data={profileSchema("/about")} />
      <PageHeader crumbs={[{ name: "About", path: "/about" }]} eyebrow="About" title="About Virat Sathavara"
        intro="I am a Frontend Engineer based in Gujarat, India. I build websites and business systems with React, Next.js and TypeScript for teams and clients: public sites, booking flows, dashboards, CRM and ERP portals."
        meta={<><span>{site.availability}</span><Updated date={site.updated} /></>} />
      <Container>
        <div className="grid gap-12 py-14 md:grid-cols-[1fr_2fr] md:py-24">
          <aside className="space-y-6 md:sticky md:top-24 md:self-start">
            <div className="relative aspect-[4/5] max-w-xs overflow-hidden rounded-xl md:max-w-[clamp(11rem,calc((100dvh-18rem)*0.8),20rem)]"><Image src={site.photo} alt="Portrait of Virat Sathavara" title="Virat Sathavara, Frontend Engineer" fill sizes="320px" priority className="object-cover object-top" /></div>
            <p className="flex flex-wrap gap-x-5">{(["LinkedIn", "GitHub"] as const).map((name) => {
              const { Icon, color, title } = brands[name];
              return <a key={name} href={name === "LinkedIn" ? site.linkedin : site.github} target="_blank" rel="me noopener noreferrer" title={title} className={link}><Icon aria-hidden className="h-5 w-5" style={{ color }} />{name}</a>;
            })}</p>
            <div className="flex flex-wrap gap-3"><Button href="/resume" variant="outline"><FileText aria-hidden className="h-4 w-4" />Résumé</Button><Button href="/contact"><Mail aria-hidden className="h-4 w-4" />Contact me</Button></div>
          </aside>
          <div className="min-w-0">
            <h2 className={h2}>How I work</h2>
            <div className="prose mt-5">
              <p>I start with the people who will use the screen and the task they need to finish. Then I agree the scope in writing, design the page structure before the visuals, and share preview links as features land, so feedback is on the real thing.</p>
              <p>My work has covered both sides of a business: public websites that bring enquiries, and private portals where staff handle shifts, campaigns, reports and HR records. The <Link href="/case-studies">case studies</Link> say which parts I worked on, and which were team efforts.</p>
              <p>For work preferences: I am open to full-time roles and project work, and I work remotely with teams and clients.</p>
            </div>
            <h2 className={`${h2} mt-16`}>Experience</h2>
            <ol className="mt-8 border-t border-rule">{experience.map((e) => (
              <li key={e.company} className="border-b border-rule py-8">
                <p className="font-mono text-xs uppercase tracking-wider text-soft">{e.period} · {e.place}</p>
                <h3 className="mt-3 font-display text-2xl font-bold">{e.role}, {e.company}</h3>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-soft">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <TechList items={e.stack} className="mt-4" />
              </li>
            ))}</ol>
            <h2 className={`${h2} mt-16`}>Skills</h2>
            <dl className="mt-8 border-t border-rule">{skills.map((s) => <div key={s.group} className="grid gap-2 border-b border-rule py-5 sm:grid-cols-[11rem_1fr]"><dt className="font-semibold">{s.group}</dt><dd><TechList items={s.items} /></dd></div>)}</dl>
            <h2 className={`${h2} mt-16`}>Education</h2>
            <ul className="mt-8 border-t border-rule">{education.map((e) => <li key={e.school} className="flex gap-4 border-b border-rule py-5"><GraduationCap aria-hidden className="mt-0.5 h-6 w-6 shrink-0 text-brand" /><div><h3 className="font-semibold">{e.degree}</h3><p className="text-soft">{e.school}</p><p className="mt-1 flex flex-wrap items-center gap-x-3 font-mono text-xs text-soft">{e.period}{e.grade && <span className="flex items-center gap-1"><Award aria-hidden className="h-3.5 w-3.5" />{e.grade}</span>}</p></div></li>)}</ul>
            <h2 className={`${h2} mt-16`}>Languages</h2>
            <ul className="mt-5 flex flex-wrap gap-2">{languages.map((l) => <li key={l} className="inline-flex items-center gap-2 rounded-md border border-rule bg-card px-3 py-2 font-medium"><Languages aria-hidden className="h-4 w-4 text-brand" />{l}</li>)}</ul>
            <div className="mt-16"><QuickFacts /></div>
            <h2 className={`${h2} mb-6 mt-16`}>Questions about me</h2>
            <Faq items={aboutFaqs} />
          </div>
        </div>
      </Container>
      <CtaBand />
    </>
  );
}

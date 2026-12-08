import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Briefcase, CircleCheck, Clock, Code, Layers, MapPin } from "lucide-react";
import { caseStudies, featuredStudies, studyBySlug } from "@/content/case-studies";
import { experience } from "@/content/profile";
import { bySlug, categories, inCategory, work } from "@/content/work";
import { Mockup, Phone } from "@/components/mockups";
import { QuickFacts } from "@/components/sections";
import { Actions, Button, Container, Eyebrow, SectionHead, heading } from "@/components/ui";
import { TechList, catIcons, type Icon } from "@/components/ui/icons";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative">
      <div aria-hidden className="grid-paper absolute inset-0" />
      <Container>
        <div className="hero relative grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
          <div>
            <p className="rise flex items-center gap-3">
              <span className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-card shadow"><Image src={site.photo} alt={`Portrait of ${site.name}`} title={`${site.name}, ${site.role}`} fill sizes="120px" className="origin-[50%_28%] scale-[2.2] object-cover object-top" priority /></span>
              <span className="leading-tight"><b className="block">{site.name}</b><span className="text-sm text-soft">{site.role}, {site.location}</span></span>
            </p>
            <h1 className="hero-title hero-gap font-display font-bold tracking-tight">
              Frontend Engineer building <span className="text-brand">websites and business systems.</span>
            </h1>
            <p className="hero-gap font-display text-lg font-bold sm:text-xl">Websites and business systems that do real work.</p>
            <p className="mt-2 max-w-xl leading-relaxed text-soft sm:text-lg">I build with React, Next.js and TypeScript: public websites, booking flows, dashboards, CRM and ERP portals, and the automation behind them.</p>
            <ul className="hero-gap flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
              {([[MapPin, site.location], [Clock, `${site.years} years of experience`], [CircleCheck, site.availability]] as const).map(([FactIcon, text]) => <li key={text} className="flex items-center gap-2"><FactIcon aria-hidden className="h-4 w-4 shrink-0 text-brand" />{text}</li>)}
            </ul>
            <div className="hero-gap flex flex-wrap items-center gap-x-5 gap-y-2">
              <Actions />
              <Link href="/case-studies" className="inline-block w-full py-2 text-center sm:w-auto font-semibold underline decoration-brand decoration-2 underline-offset-4 hover:text-brand">View case studies</Link>
            </div>
          </div>
          <div className="hero-visual relative w-full pb-10 pr-6 sm:pr-16">
            <div className="shadow-[0_40px_70px_-40px_rgba(16,27,23,0.55)]"><Mockup item={bySlug("theindia")!} decorative priority sizes="(max-width: 1024px) 90vw, 640px" /></div>
            <div className="absolute -bottom-2 left-0 w-[52%] -rotate-2 shadow-[0_30px_50px_-25px_rgba(16,27,23,0.6)] sm:-left-4"><Mockup item={bySlug("epimech")!} decorative sizes="340px" /></div>
            <Phone item={bySlug("realterz")!} className="absolute -bottom-6 right-0 w-[24%] rotate-3" />
          </div>
        </div>
      </Container>
    </section>
  );
}

export function TrustStrip() {
  const rows: [Icon, string, React.ReactNode][] = [
    [Briefcase, "Teams worked with", ["Olbuz", ...experience.map((e) => e.company.replace(" Pvt. Ltd.", ""))].join(", ")],
    [Code, "Core stack", <TechList key="stack" items={site.stack} />],
    [Layers, "In the work shown", `${work.filter((w) => w.live).length} live public sites and products, ${caseStudies.length} case studies`],
  ];
  return (
    <section aria-label="At a glance" className="border-t border-rule bg-card">
      <Container><dl className="grid gap-6 py-7 md:grid-cols-3">{rows.map(([RowIcon, k, v]) => <div key={k}><dt className="label flex items-center gap-2 text-soft"><RowIcon aria-hidden className="h-4 w-4 shrink-0 text-brand" />{k}</dt><dd className="mt-3 font-semibold leading-snug">{v}</dd></div>)}</dl></Container>
    </section>
  );
}

export function TypeRail() {
  return (
    <section aria-label="Browse case studies by system type" className="border-y border-rule bg-card">
      <Container>
        <ul className="grid grid-cols-2 gap-px bg-rule sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((c) => {
            const CatIcon = catIcons[c.id];
            return (
            <li key={c.id} className="bg-card last:col-span-2 sm:last:col-span-1">
              <Link href={`/case-studies#${c.id}`} className="group flex h-full flex-col gap-1 px-3 py-6 hover:bg-paper sm:px-5">
                <CatIcon aria-hidden className="mb-3 h-7 w-7" style={{ color: c.color }} />
                <span className="flex items-baseline justify-between"><span className="font-display text-4xl font-bold" style={{ color: c.color }}>{String(inCategory(c.id).length).padStart(2, "0")}</span><ArrowUpRight aria-hidden className="h-5 w-5 text-soft group-hover:text-ink" /></span>
                <span className="font-semibold leading-snug">{c.label}</span>
              </Link>
            </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

export function Featured() {
  return (
    <section className="py-16 md:py-28">
      <Container>
        <SectionHead eyebrow="Case studies" title="What I built, and what it does." intro="Company, team and client work. Private systems are shown as illustrations with sample data." />
        <div className="space-y-16 md:space-y-24">
          {featuredStudies.map((slug, i) => {
            const study = studyBySlug(slug)!;
            return (
              <article key={slug} className="reveal grid items-center gap-7 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
                <div className={`rounded-xl bg-ink/[0.05] p-3 sm:p-6 ${i % 2 ? "lg:order-2" : ""}`}><Mockup item={bySlug(study.projects[0])!} sizes="(max-width: 1024px) 100vw, 720px" /></div>
                <div>
                  <p className="label text-soft">{study.industry}</p>
                  <h3 className="mt-3 font-display text-4xl font-bold tracking-tight">{study.name}</h3>
                  <p className="mt-4 text-lg"><b>My role:</b> {study.role}</p>
                  <p className="mt-2 text-lg leading-relaxed text-soft">{study.result}</p>
                  <div className="mt-7"><Button href={`/case-studies/${slug}`} variant="outline">Read the {study.name} case study</Button></div>
                </div>
              </article>
            );
          })}
        </div>
        <div className="mt-16 flex justify-center"><Button href="/case-studies">All case studies</Button></div>
      </Container>
    </section>
  );
}

export function AboutSplit() {
  return (
    <section className="py-16 md:py-28">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="reveal">
            <Eyebrow>About me</Eyebrow>
            <h2 className={`mt-4 ${heading}`}>A frontend engineer who thinks about the business behind the screen.</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-soft">
              <p>I&apos;m Virat, from Gujarat, India, with {site.years} years of experience in React.js, Next.js and TypeScript.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3"><Button href="/about">Experience and skills</Button><Button href="/resume" variant="outline">Read my résumé</Button></div>
          </div>
          <div className="reveal"><QuickFacts /></div>
        </div>
      </Container>
    </section>
  );
}

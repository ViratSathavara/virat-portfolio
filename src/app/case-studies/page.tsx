import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { caseStudies, moreProjects, studyCats } from "@/content/case-studies";
import { bySlug, categories } from "@/content/work";
import { Mockup } from "@/components/mockups";
import { CtaBand, Matrix, StudyCard } from "@/components/sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container, PageHeader, SectionHead, Updated, heading } from "@/components/ui";
import { catIcons } from "@/components/ui/icons";
import { pageMeta } from "@/lib/metadata";
import { collectionSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata = pageMeta("Case Studies: Websites and Systems | Virat Sathavara",
  "Case studies of healthcare, travel, marketing, manufacturing and real estate systems: the problem, Virat Sathavara's role, the build and result.", "/case-studies");

export default function CaseStudies() {
  return (
    <>
      <JsonLd data={collectionSchema("Case studies", "/case-studies", caseStudies.map((s) => `/case-studies/${s.slug}`))} />
      <PageHeader crumbs={[{ name: "Case Studies", path: "/case-studies" }]} eyebrow="Case studies" title="Case studies: websites and business systems."
        intro={`${caseStudies.length} case studies from company, team and client work. Each one states the problem, my role, what was built and what changed.`}
        meta={<Updated date={site.updated} />} />
      <nav aria-label="Filter by system type" className="sticky top-16 z-30 border-b border-rule bg-paper/95 backdrop-blur">
        <Container>
          <ul className="flex gap-2 overflow-x-auto py-3">
            {categories.map((c) => {
              const CatIcon = catIcons[c.id];
              return (
              <li key={c.id} className="shrink-0"><a href={`#${c.id}`} className="flex min-h-11 items-center gap-2 rounded-md border border-rule bg-card px-4 text-sm font-semibold hover:border-ink"><CatIcon aria-hidden className="h-4 w-4" style={{ color: c.color }} />{c.label}</a></li>
              );
            })}
          </ul>
        </Container>
      </nav>
      <Container>
        <div className="grid gap-5 py-14 sm:grid-cols-2 lg:grid-cols-3">{caseStudies.map((s) => <StudyCard key={s.slug} study={s} level="h2" />)}</div>
      </Container>
      <section className="border-y border-rule bg-card py-16 md:py-20">
        <Container>
          <SectionHead eyebrow="By system type" title="Find work like yours." intro="Most products cover more than one type, so a case study can appear in several lists." />
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => {
              const CatIcon = catIcons[c.id];
              return (
              <div key={c.id} id={c.id} className="scroll-mt-36 border-t-2 pt-4" style={{ borderColor: c.color }}>
                <h3 className="flex items-center gap-2.5 font-display text-2xl font-bold"><CatIcon aria-hidden className="h-6 w-6 shrink-0" style={{ color: c.color }} />{c.label}</h3>
                <p className="mt-1 text-soft">{c.blurb}</p>
                <ul className="mt-3">
                  {caseStudies.filter((s) => studyCats(s).includes(c.id)).map((s) => <li key={s.slug}><Link href={`/case-studies/${s.slug}`} className="inline-block py-1.5 font-semibold hover:text-brand">{s.name}</Link></li>)}
                </ul>
              </div>
              );
            })}
          </div>
        </Container>
      </section>
      <section id="more-projects" className="scroll-mt-32 py-16 md:py-20">
        <Container>
          <h2 className={heading}>More projects</h2>
          <p className="mt-3 max-w-2xl text-lg text-soft">Team projects shown briefly. Both are public, so you can visit them.</p>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {moreProjects.map((slug) => {
              const w = bySlug(slug)!;
              return (
                <li key={slug} className="panel p-3">
                  <Mockup item={w} />
                  <h3 className="mt-4 px-1.5 font-display text-2xl font-bold">{w.name}</h3>
                  <p className="mt-2 px-1.5 leading-relaxed text-soft">{w.summary}</p>
                  {w.live && <a href={w.live} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-2 px-1.5 font-semibold text-brand">Visit the {w.name} website<ArrowUpRight aria-hidden className="h-4 w-4" /></a>}
                </li>
              );
            })}
          </ul>
        </Container>
      </section>
      <section className="on-dark bg-ink py-16 text-white md:py-24">
        <Container><SectionHead dark eyebrow="Capability map" title="Everything at a glance." /><Matrix /></Container>
      </section>
      <Container><p className="py-8 text-sm leading-relaxed text-soft">Product names, logos and screenshots belong to their respective owners and are shown to describe project work. Screenshots show public pages only. Private systems appear as illustrations with sample data. Team projects were built together with colleagues.</p></Container>
      <CtaBand />
    </>
  );
}

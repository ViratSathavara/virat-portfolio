import { CtaBand, Matrix, WorkGrid } from "@/components/sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container, PageHeader, SectionHead, heading } from "@/components/ui";
import { categories, inCategory, work } from "@/content/work";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = pageMeta("Portfolio: Websites, Booking, CRM, ERP and Automation", "Real projects by Virat Sathavara, grouped by system type: websites, booking systems, CRM, ERP and HR, automation and AI.", "/work");

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Portfolio", path: "/work" }])} />
      <PageHeader eyebrow="Portfolio" title="Real work, grouped by what it does." intro={`${work.length} company, team and client projects. A product that covers several system types appears under each one, with a note on how that part is used.`} />
      <nav aria-label="System types" className="sticky top-16 z-30 border-b border-rule bg-paper/95 backdrop-blur">
        <Container>
          <ul className="flex gap-2 overflow-x-auto py-3">
            {categories.map((c) => (
              <li key={c.id} className="shrink-0"><a href={`#${c.id}`} className="flex min-h-11 items-center gap-2 rounded-md border border-rule bg-card px-4 text-sm font-semibold hover:border-ink"><span aria-hidden className="h-2 w-2" style={{ background: c.color }} />{c.label}<span className="font-mono text-xs text-soft">{inCategory(c.id).length}</span></a></li>
            ))}
          </ul>
        </Container>
      </nav>
      {categories.map((c, i) => (
        <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className={`scroll-mt-32 py-16 md:py-20 ${i % 2 ? "bg-card" : ""}`}>
          <Container>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b-2 pb-5" style={{ borderColor: c.color }}>
              <div><h2 id={`${c.id}-title`} className={heading}>{c.label}</h2><p className="mt-2 text-lg text-soft">{c.blurb}</p></div>
              <p className="label text-soft">{inCategory(c.id).length} projects</p>
            </div>
            <WorkGrid items={inCategory(c.id)} cat={c.id} />
          </Container>
        </section>
      ))}
      <section className="on-dark bg-ink py-16 text-white md:py-24">
        <Container><SectionHead dark eyebrow="Capability map" title="Everything at a glance." /><Matrix /></Container>
      </section>
      <Container><p className="py-8 text-sm leading-relaxed text-soft">Product names, logos and screenshots belong to their respective owners and are shown to describe project work. Screenshots show public pages only. Private systems appear as illustrations with sample data. Team projects were built together with colleagues.</p></Container>
      <CtaBand />
    </>
  );
}

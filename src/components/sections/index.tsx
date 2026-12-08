import Link from "next/link";
import { ArrowUpRight, Briefcase, CircleCheck, Clock, Code, Languages, Mail, MapPin, Plus, User } from "lucide-react";
import { studyCats, studyHref, type CaseStudy } from "@/content/case-studies";
import { languages } from "@/content/profile";
import { services } from "@/content/services";
import { bySlug, categories, work, type Cat } from "@/content/work";
import { Mockup } from "@/components/mockups";
import { JsonLd } from "@/components/seo/JsonLd";
import { Actions, Container, SectionHead } from "@/components/ui";
import { TechList, catIcons, serviceIcons, type Icon } from "@/components/ui/icons";
import { faqSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const catById = (id: Cat) => categories.find((c) => c.id === id)!;

export function Tags({ cats }: { cats: Cat[] }) {
  return (
    <ul aria-label="System types" className="flex flex-wrap gap-1.5">
      {cats.map(catById).map((c) => {
        const CatIcon = catIcons[c.id];
        return <li key={c.id} className="label flex items-center gap-1.5 rounded border px-2 py-1 !tracking-wider" style={{ color: c.color, borderColor: `${c.color}55` }}><CatIcon aria-hidden className="h-3.5 w-3.5 shrink-0" />{c.singular}</li>;
      })}
    </ul>
  );
}

export function StudyCard({ study, level: Title = "h3" }: { study: CaseStudy; level?: "h2" | "h3" }) {
  return (
    <article className="reveal h-full">
      <Link href={`/case-studies/${study.slug}`} className="panel group flex h-full flex-col p-3 transition duration-300 hover:-translate-y-1 hover:border-ink/40 hover:shadow-[0_24px_40px_-28px_rgba(16,27,23,0.5)]">
        <Mockup item={bySlug(study.projects[0])!} />
        <div className="flex flex-1 flex-col px-1.5 pb-1.5 pt-4">
          <p className="label text-soft">{study.industry}</p>
          <div className="mt-2 flex items-start justify-between gap-3">
            <Title className="font-display text-2xl font-bold tracking-tight">{study.name}</Title>
            <ArrowUpRight aria-hidden className="mt-1.5 h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
          </div>
          <p className="mt-2 text-sm"><b>My role:</b> {study.role}</p>
          <p className="mb-4 mt-2 leading-relaxed text-soft">{study.result}</p>
          <div className="mt-auto"><Tags cats={studyCats(study)} /></div>
        </div>
      </Link>
    </article>
  );
}

/** Projects against system types, so a project covering several types is visible at a glance. */
export function Matrix() {
  return (
    <div tabIndex={0} role="region" aria-label="Projects by system type" className="relative overflow-x-auto rounded-xl border border-white/15">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-white/15">
            <th scope="col" className="label px-3 py-4 text-white/60 sm:px-5">Project</th>
            {categories.map((c) => (
              <th key={c.id} scope="col" className="label px-0.5 py-4 text-center !text-[0.65rem] !tracking-normal text-white/60 sm:px-3 sm:!text-xs sm:!tracking-wider">
                <Link href={`/case-studies#${c.id}`} aria-label={c.label} className="inline-block py-1 hover:text-brand"><span className="sm:hidden">{c.short}</span><span className="hidden sm:inline">{c.singular}</span></Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {work.map((w) => (
            <tr key={w.slug} className="border-b border-white/10 last:border-0 hover:bg-white/[0.04]">
              <th scope="row" className="px-3 text-sm font-medium sm:px-5 sm:text-base"><Link href={studyHref(w.slug)} className="inline-block py-3 hover:text-brand">{w.name}</Link></th>
              {categories.map((c) => (
                <td key={c.id} className="px-0.5 text-center sm:px-3">
                  {w.uses[c.id]
                    ? <span title={w.uses[c.id]} className="inline-block h-3.5 w-3.5 rounded-sm bg-brand"><span className="sr-only">Yes</span></span>
                    : <span className="inline-block h-1 w-1 rounded-full bg-white/25"><span className="sr-only">No</span></span>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ServiceList({ compare = false }: { compare?: boolean }) {
  return (
    <ul className="border-t border-ink/25">
      {services.map((s) => {
        const ServiceIcon = serviceIcons[s.slug];
        return (
        <li key={s.slug} className="reveal border-b border-rule">
          <Link href={`/services/${s.slug}`} className="group grid gap-x-8 gap-y-2 py-7 transition-colors hover:bg-card md:grid-cols-[4rem_1fr_1.2fr_3rem] md:items-center md:px-4">
            <span className="grid h-12 w-12 place-items-center rounded-lg bg-brand text-ink"><ServiceIcon aria-hidden className="h-6 w-6" /></span>
            <h3 className="font-display text-2xl font-bold tracking-tight md:text-[1.75rem]">{s.name}</h3>
            <p className="leading-relaxed text-soft">{s.summary}{compare && <span className="mt-1 block text-ink">{s.choose}</span>}</p>
            <ArrowUpRight aria-hidden className="hidden h-7 w-7 justify-self-end transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brand md:block" />
          </Link>
        </li>
        );
      })}
    </ul>
  );
}

/** Visible questions and answers, with FAQPage markup built from the same text. */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="panel divide-y divide-rule px-5 sm:px-7">
      <JsonLd data={faqSchema(items)} />
      {items.map((f, i) => (
        <details key={f.q} open={i === 0} className="group">
          <summary className="flex min-h-[4.25rem] cursor-pointer list-none items-center justify-between gap-5 py-4">
            <h3 className="text-lg font-semibold">{f.q}</h3><Plus aria-hidden className="h-5 w-5 shrink-0 text-brand transition-transform group-open:rotate-45" />
          </summary>
          <p className="pb-6 leading-relaxed text-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function QuickFacts() {
  const facts: [Icon, string, React.ReactNode][] = [
    [User, "Name", site.name], [Briefcase, "Role", site.role], [MapPin, "Location", site.location], [Clock, "Experience", `${site.years} years`],
    [Code, "Stack", <TechList key="stack" items={site.stack} />], [Languages, "Languages", languages.join(", ")], [CircleCheck, "Availability", site.availability],
    [Mail, "Contact", <a key="mail" href={`mailto:${site.email}`} className="break-all font-medium text-brand underline underline-offset-4">{site.email}</a>],
  ];
  return (
    <div className="panel p-6 sm:p-7">
      <h2 className="font-display text-2xl font-bold">Quick facts</h2>
      <dl className="mt-4 divide-y divide-rule">
        {facts.map(([FactIcon, k, v]) => <div key={k} className="grid gap-2 py-3 sm:grid-cols-[10rem_1fr]"><dt className="label flex items-center gap-2 self-start pt-0.5 text-soft"><FactIcon aria-hidden className="h-4 w-4 shrink-0 text-brand" />{k}</dt><dd className="min-w-0">{v}</dd></div>)}
      </dl>
    </div>
  );
}

export function CtaBand() {
  return (
    <section className="on-brand bg-brand text-ink">
      <Container>
        <div className="flex flex-col gap-8 py-16 md:py-24 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="max-w-2xl font-display text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[1.02] tracking-tight">Have a project or a role in mind?</h2>
            <p className="mt-5 max-w-xl text-lg">Tell me what your team needs. I reply with questions about scope or the role, and with relevant work.</p>
          </div>
          <Actions variant="light" />
        </div>
      </Container>
    </section>
  );
}

export const Block = ({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children: React.ReactNode }) => (
  <section className="py-16 md:py-28"><Container><SectionHead eyebrow={eyebrow} title={title} intro={intro} />{children}</Container></section>
);

import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { services } from "@/content/services";
import { categories, work, type Cat, type Work } from "@/content/work";
import { faqs, process as steps } from "@/content/faq";
import { Mockup } from "@/components/mockups";
import { Button, Container, SectionHead } from "@/components/ui";

export const catById = (id: Cat) => categories.find((c) => c.id === id)!;

export function Tags({ item }: { item: Work }) {
  return (
    <ul aria-label="System types" className="flex flex-wrap gap-1.5">
      {categories.filter((c) => item.uses[c.id]).map((c) => (
        <li key={c.id} className="label rounded border px-2 py-1 !tracking-wider" style={{ color: c.color, borderColor: `${c.color}55` }}>{c.singular}</li>
      ))}
    </ul>
  );
}

/** With `cat`, the card explains how that system type is used in the project. */
export function WorkCard({ item, cat }: { item: Work; cat?: Cat }) {
  return (
    <article className="reveal h-full">
      <Link href={`/work/${item.slug}`} className="panel group flex h-full flex-col p-3 transition duration-300 hover:-translate-y-1 hover:border-ink/40 hover:shadow-[0_24px_40px_-28px_rgba(16,27,23,0.5)]">
        <Mockup item={item} />
        <div className="flex flex-1 flex-col px-1.5 pb-1.5 pt-4">
          <p className="label text-soft">{item.sector}</p>
          <div className="mt-2 flex items-start justify-between gap-3">
            <h3 className="font-display text-2xl font-bold tracking-tight">{item.name}</h3>
            <ArrowUpRight aria-hidden className="mt-1.5 h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
          </div>
          <p className="mb-4 mt-2 leading-relaxed text-soft">{cat ? item.uses[cat] : item.summary}</p>
          <div className="mt-auto"><Tags item={item} /></div>
        </div>
      </Link>
    </article>
  );
}

export const WorkGrid = ({ items = work, cat }: { items?: Work[]; cat?: Cat }) => (
  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{items.map((w) => <WorkCard key={w.slug} item={w} cat={cat} />)}</div>
);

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
                <Link href={`/work#${c.id}`} aria-label={c.label} className="inline-block py-1 hover:text-brand"><span className="sm:hidden">{c.short}</span><span className="hidden sm:inline">{c.singular}</span></Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {work.map((w) => (
            <tr key={w.slug} className="border-b border-white/10 last:border-0 hover:bg-white/[0.04]">
              <th scope="row" className="px-3 text-sm font-medium sm:px-5 sm:text-base"><Link href={`/work/${w.slug}`} className="inline-block py-3 hover:text-brand">{w.name}</Link></th>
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

export function ServiceList() {
  return (
    <ul className="border-t border-ink/25">
      {services.map((s, i) => (
        <li key={s.slug} className="reveal border-b border-rule">
          <Link href={`/services/${s.slug}`} className="group grid gap-x-8 gap-y-2 py-7 transition-colors hover:bg-card md:grid-cols-[4rem_1fr_1.2fr_3rem] md:items-center md:px-4">
            <span className="font-mono text-sm text-soft">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="font-display text-2xl font-bold tracking-tight md:text-[1.75rem]">{s.name}</h3>
            <p className="leading-relaxed text-soft">{s.summary}</p>
            <ArrowUpRight aria-hidden className="hidden h-7 w-7 justify-self-end transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent md:block" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Process() {
  return (
    <ol className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <li key={step.title} className="reveal border-t-2 border-ink pt-5">
          <span className="font-mono text-sm text-accent">Step {i + 1}</span>
          <h3 className="mt-3 font-display text-2xl font-bold">{step.title}</h3>
          <p className="mt-2 leading-relaxed text-soft">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function Faq() {
  return (
    <div className="panel divide-y divide-rule px-5 sm:px-7">
      {faqs.map((f, i) => (
        <details key={f.q} open={i === 0} name="faq" className="group">
          <summary className="flex min-h-[4.25rem] cursor-pointer list-none items-center justify-between gap-5 py-4 text-lg font-semibold">
            {f.q}<Plus aria-hidden className="h-5 w-5 shrink-0 text-accent transition-transform group-open:rotate-45" />
          </summary>
          <p className="pb-6 leading-relaxed text-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand() {
  return (
    <section className="on-brand bg-brand text-ink">
      <Container>
        <div className="flex flex-col gap-8 py-16 md:py-24 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="max-w-2xl font-display text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[1.02] tracking-tight">Have a website or system in mind?</h2>
            <p className="mt-5 max-w-xl text-lg">Tell me what you need. I will reply with honest advice on scope, timeline and next steps.</p>
          </div>
          <div><Button href="/contact" variant="light">Start a project</Button></div>
        </div>
      </Container>
    </section>
  );
}

export const Block = ({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children: React.ReactNode }) => (
  <section className="py-16 md:py-28"><Container><SectionHead eyebrow={eyebrow} title={title} intro={intro} />{children}</Container></section>
);

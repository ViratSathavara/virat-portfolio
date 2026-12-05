import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { skills } from "@/content/profile";
import { bySlug, categories, featured, inCategory, work } from "@/content/work";
import { Mockup, Phone } from "@/components/mockups";
import { Matrix, Tags } from "@/components/sections";
import { Button, Container, Eyebrow, SectionHead, heading } from "@/components/ui";
import { tech, type Tech } from "@/lib/icons";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative">
      <div aria-hidden className="grid-paper absolute inset-0" />
      <Container>
        <div className="relative grid items-center gap-14 py-14 md:py-20 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
          <div>
            <p className="rise flex items-center gap-3">
              <span className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-card shadow"><Image src={site.photo} alt="" fill sizes="48px" className="object-cover object-top" priority /></span>
              <span className="leading-tight"><b className="block">{site.name}</b><span className="text-sm text-soft">{site.role}, {site.location}</span></span>
            </p>
            <h1 className="rise mt-8 font-display text-[clamp(2.6rem,5.6vw,4.75rem)] font-bold leading-[0.98] tracking-tight [animation-delay:.08s]">
              Websites and business systems that <span className="text-accent">do real work.</span>
            </h1>
            <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-soft [animation-delay:.16s]">I build with React, Next.js and TypeScript: public websites, booking flows, CRM and ERP screens, and the automation behind them.</p>
            <div className="rise mt-8 flex flex-wrap gap-3 [animation-delay:.24s]"><Button href="/work">See the work</Button><Button href="/contact" variant="outline">Talk about a project</Button></div>
          </div>
          <div className="rise relative pb-10 pr-6 [animation-delay:.2s] sm:pr-16">
            <div className="shadow-[0_40px_70px_-40px_rgba(16,27,23,0.55)]"><Mockup item={bySlug("theindia")!} priority /></div>
            <div className="absolute -bottom-2 left-0 w-[52%] -rotate-2 shadow-[0_30px_50px_-25px_rgba(16,27,23,0.6)] sm:-left-4"><Mockup item={bySlug("epimech")!} priority sizes="340px" /></div>
            <Phone item={bySlug("realterz")!} className="absolute -bottom-6 right-0 w-[24%] rotate-3" />
          </div>
        </div>
      </Container>
    </section>
  );
}

export function TypeRail() {
  return (
    <section aria-label="Browse work by system type" className="border-y border-rule bg-card">
      <Container>
        <ul className="grid grid-cols-2 gap-px bg-rule sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((c) => (
            <li key={c.id} className="bg-card last:col-span-2 sm:last:col-span-1">
              <Link href={`/work#${c.id}`} className="group flex h-full flex-col gap-1 px-3 py-6 hover:bg-paper sm:px-5">
                <span className="flex items-baseline justify-between"><span className="font-display text-4xl font-bold" style={{ color: c.color }}>{String(inCategory(c.id).length).padStart(2, "0")}</span><ArrowUpRight aria-hidden className="h-5 w-5 text-soft group-hover:text-ink" /></span>
                <span className="font-semibold leading-snug">{c.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function Selected() {
  return (
    <section className="py-16 md:py-28">
      <Container>
        <SectionHead eyebrow="Selected work" title="Real products, live businesses." intro="Company, team and client projects. Private systems are shown as illustrations with sample data." />
        <div className="space-y-16 md:space-y-24">
          {featured.map((slug, i) => {
            const w = bySlug(slug)!;
            return (
              <article key={slug} className="reveal grid items-center gap-7 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
                <Link href={`/work/${slug}`} aria-hidden tabIndex={-1} className={`block rounded-xl bg-ink/[0.05] p-3 transition-colors hover:bg-accent/15 sm:p-6 ${i % 2 ? "lg:order-2" : ""}`}><Mockup item={w} sizes="(max-width: 1024px) 100vw, 720px" /></Link>
                <div>
                  <p className="label text-soft">{w.sector} · {w.origin}</p>
                  <h3 className="mt-3 font-display text-4xl font-bold tracking-tight">{w.name}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-soft">{w.summary}</p>
                  <ul className="mt-5 space-y-2.5">{(w.contribution ?? w.features).slice(0, 3).map((p) => <li key={p} className="flex gap-3"><span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-accent" />{p}</li>)}</ul>
                  <div className="mt-5"><Tags item={w} /></div>
                  <div className="mt-7"><Button href={`/work/${slug}`} variant="outline">View {w.name}</Button></div>
                </div>
              </article>
            );
          })}
        </div>
        <div className="mt-16 flex justify-center"><Button href="/work">All {work.length} projects</Button></div>
      </Container>
    </section>
  );
}

export function Capability() {
  return (
    <section className="on-dark bg-ink py-16 text-white md:py-28">
      <Container>
        <SectionHead dark eyebrow="Capability map" title="Most products are more than a website." intro="A hospital site also takes bookings. An ad platform also automates reports. This map shows what each project involves." />
        <Matrix />
      </Container>
    </section>
  );
}

export function AboutSplit() {
  return (
    <section className="py-16 md:py-28">
      <Container>
        <div className="grid items-center gap-12 md:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div className="reveal relative mx-auto w-full max-w-sm">
            <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 rounded-xl bg-brand" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-ink bg-card"><Image src={site.photo} alt="Virat Sathavara, Frontend Engineer" fill sizes="384px" className="object-cover object-top" /></div>
          </div>
          <div>
            <Eyebrow>About me</Eyebrow>
            <h2 className={`mt-4 ${heading}`}>A frontend engineer who thinks about the business behind the screen.</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-soft">
              <p>I&apos;m Virat, from Gujarat, India, with 2+ years of experience in React.js, Next.js and TypeScript.</p>
              <p>My work spans a healthcare workforce portal, a marketing automation product, an ad performance platform, a travel community and websites for hospitals, real estate, home services and manufacturers.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3"><Button href="/about">Experience and skills</Button><Button href="/contact" variant="outline">Contact me</Button></div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Toolbox() {
  return (
    <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {skills.map((s) => (
        <div key={s.group} className="panel reveal p-6">
          <dt className="font-display text-xl font-bold">{s.group}</dt>
          <dd><ul className="mt-4 space-y-2.5">{s.items.map((i) => {
            const t = tech[i.split(" (")[0] as Tech];
            return <li key={i} className="flex items-center gap-2.5 text-soft">{t ? <t.Icon aria-hidden className="shrink-0 text-ink" /> : <span aria-hidden className="mx-1 h-1.5 w-1.5 shrink-0 bg-ink/40" />}{i}</li>;
          })}</ul></dd>
        </div>
      ))}
    </dl>
  );
}

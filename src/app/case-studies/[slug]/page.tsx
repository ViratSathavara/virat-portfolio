import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Briefcase, Calendar, Clock, Code, Factory, Globe, Layers, Timer, User, Users } from "lucide-react";
import { caseStudies, studyBySlug, studyCats, studyStack } from "@/content/case-studies";
import { services } from "@/content/services";
import { bySlug } from "@/content/work";
import { StudyTracking } from "@/components/layout/Events";
import { Mockup, Phone } from "@/components/mockups";
import { CtaBand, Faq, Tags } from "@/components/sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container, PageHeader, Updated } from "@/components/ui";
import { Prose } from "@/components/ui/Prose";
import { TechList, type Icon } from "@/components/ui/icons";
import { readContent } from "@/lib/content";
import { pageMeta } from "@/lib/metadata";
import { studySchema } from "@/lib/schema";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => caseStudies.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const s = studyBySlug(slug);
  return s ? pageMeta(s.seoTitle, s.description, `/case-studies/${slug}`, true) : {};
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = studyBySlug(slug);
  if (!study) notFound();
  const path = `/case-studies/${slug}`;
  const projects = study.projects.map((p) => bySlug(p)!);
  const single = projects.length === 1 ? projects[0] : null;
  const stack = studyStack(study);
  const service = services.find((s) => s.slug === study.service)!;
  const next = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];
  const facts = ([
    [Factory, "Industry", study.industry], [User, "My role", study.role], [Briefcase, "Context", study.context], [Calendar, "Period", study.period],
    [Users, "Team size", study.teamSize], [Timer, "Duration", study.duration], [Clock, "Year", study.year],
  ] as [Icon, string, string | undefined][]).filter((f): f is [Icon, string, string] => Boolean(f[2]));
  const term = "label flex items-center gap-2 text-soft";
  const termIcon = "h-4 w-4 shrink-0 text-brand";

  // The summary is the first section; the screens sit between it and the rest of the story.
  const source = readContent("case-studies", slug);
  const split = source.indexOf("\n## ");

  return (
    <>
      <JsonLd data={studySchema({ name: study.h1, description: study.description, path, industry: study.industry, keywords: [...stack, study.industry] })} />
      <StudyTracking slug={slug} />
      <PageHeader crumbs={[{ name: "Case Studies", path: "/case-studies" }, { name: study.name, path }]} eyebrow={study.industry} title={study.h1} intro={study.result}
        meta={<><span>By {site.name}</span><Updated date={site.updated} /></>} />
      <Container>
        <div className="grid gap-12 py-12 md:py-20 lg:grid-cols-[1fr_20rem] lg:gap-14">
          <aside className="h-fit space-y-6 lg:sticky lg:top-24 lg:order-2">
            <div className="panel p-6">
              <h2 className="font-display text-xl font-bold">Project facts</h2>
              <dl className="mt-4 space-y-4">
                {facts.map(([FactIcon, k, v]) => <div key={k}><dt className={term}><FactIcon aria-hidden className={termIcon} />{k}</dt><dd className="mt-1 font-semibold">{v}</dd></div>)}
                {stack.length > 0 && <div><dt className={term}><Code aria-hidden className={termIcon} />Stack</dt><dd><TechList items={stack} className="mt-2" /></dd></div>}
                <div>
                  <dt className={term}><Globe aria-hidden className={termIcon} />Live</dt>
                  <dd className="mt-1">
                    {projects.some((p) => p.live)
                      ? <ul>{projects.filter((p) => p.live).map((p) => <li key={p.slug}><a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 py-1.5 font-semibold text-brand underline underline-offset-4">{new URL(p.live!).host.replace("www.", "")}<ArrowUpRight aria-hidden className="h-4 w-4" /></a></li>)}</ul>
                      : "Private system"}
                  </dd>
                </div>
                <div><dt className={term}><Layers aria-hidden className={termIcon} />System types</dt><dd className="mt-2"><Tags cats={studyCats(study)} /></dd></div>
              </dl>
              {study.metrics && <ul className="mt-5 space-y-2 border-t border-rule pt-4 font-semibold">{study.metrics.map((m) => <li key={m}>{m}</li>)}</ul>}
            </div>
          </aside>
          <div className="min-w-0">
            <Prose source={source.slice(0, split)} />
            <figure className="my-10 rounded-xl bg-ink p-4 sm:p-8">
              {single ? (
                <div className={`relative ${single.mobile ? "pb-6 pr-8 sm:pr-16" : ""}`}>
                  <Mockup item={single} priority sizes="(max-width: 1024px) 100vw, 820px" />
                  <Phone item={single} className="absolute bottom-0 right-0 w-[22%] max-w-[11rem]" />
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2">{projects.map((p, i) => <div key={p.slug}><Mockup item={p} priority={i === 0} sizes="(max-width: 640px) 100vw, 420px" /><p className="mt-2 text-sm text-white/80">{p.name}</p></div>)}</div>
              )}
              <figcaption className="label mt-5 text-center text-white/70">{single?.mock ? "Private system. Illustration with sample data, not a real screen." : "Public pages of the live site. Names and images belong to their owners."}</figcaption>
            </figure>
            <Prose source={source.slice(split + 1)} />
            <p className="mt-6 text-lg">Related service: <Link href={`/services/${service.slug}`} className="font-semibold text-brand underline underline-offset-4">{service.name}</Link></p>
            <section className="mt-14">
              <h2 className="mb-6 font-display text-3xl font-bold tracking-tight">Quick answers</h2>
              <Faq items={study.faqs} />
            </section>
            <Link href={`/case-studies/${next.slug}`} className="panel group mt-10 flex items-center justify-between gap-4 p-6 hover:border-ink">
              <span><span className="label block text-soft">Next case study</span><b className="mt-1 block font-display text-xl">{next.name}</b></span>
              <ArrowRight aria-hidden className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </Container>
      <CtaBand />
    </>
  );
}

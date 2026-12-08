import { notFound } from "next/navigation";
import { Clock } from "lucide-react";
import { studyBySlug } from "@/content/case-studies";
import { serviceQuestions, services } from "@/content/services";
import { CtaBand, Faq, StudyCard } from "@/components/sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { Actions, Container, PageHeader, SectionHead } from "@/components/ui";
import { Prose } from "@/components/ui/Prose";
import { serviceIcons } from "@/components/ui/icons";
import { readContent } from "@/lib/content";
import { pageMeta } from "@/lib/metadata";
import { serviceSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s ? pageMeta(s.seoTitle, s.description, `/services/${slug}`, true) : {};
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const path = `/services/${slug}`;
  const ServiceIcon = serviceIcons[slug];
  const faqs = serviceQuestions(s.name).map((q, i) => ({ q, a: s.faqs[i] }));
  const studies = s.studies.map((x) => studyBySlug(x)!);
  return (
    <>
      <JsonLd data={serviceSchema(s.name, s.serviceType, s.description, path)} />
      <PageHeader crumbs={[{ name: "Services", path: "/services" }, { name: s.name, path }]} eyebrow="Service" title={s.name} intro={s.intro} />
      <Container>
        <div className="grid gap-12 py-14 md:py-20 lg:grid-cols-[1fr_20rem] lg:gap-14">
          <div className="min-w-0">
            <Prose source={readContent("services", slug)} />
          </div>
          <aside className="panel h-fit space-y-6 p-7 lg:sticky lg:top-24">
            <span className="grid h-14 w-14 place-items-center rounded-lg bg-brand text-ink"><ServiceIcon aria-hidden className="h-7 w-7" /></span>
            <dl><dt className="label flex items-center gap-2 text-soft"><Clock aria-hidden className="h-4 w-4 text-brand" />Timeline</dt><dd className="mt-2 text-lg font-semibold">{s.timeline}, depending on scope</dd></dl>
            <Actions />
          </aside>
        </div>
      </Container>
      <section className="border-t border-rule bg-card py-16 md:py-24">
        <Container>
          <SectionHead eyebrow="Case studies" title="Related work." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{studies.map((study) => <StudyCard key={study.slug} study={study} />)}</div>
        </Container>
      </section>
      <section className="py-16 md:py-24">
        <Container><div className="max-w-3xl"><h2 className="mb-6 font-display text-3xl font-bold tracking-tight">Common questions</h2><Faq items={faqs} /></div></Container>
      </section>
      <CtaBand />
    </>
  );
}

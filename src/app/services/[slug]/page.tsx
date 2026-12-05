import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { services } from "@/content/services";
import { bySlug, inCategory } from "@/content/work";
import { CtaBand, WorkGrid } from "@/components/sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button, Container, PageHeader, SectionHead } from "@/components/ui";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s ? pageMeta(s.seoTitle, `${s.summary} ${s.timeline}.`, `/services/${slug}`) : {};
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const examples = s.cat ? inCategory(s.cat) : (s.examples ?? []).map((x) => bySlug(x)!);
  return (
    <>
      <JsonLd data={serviceSchema(s.name, s.summary, `/services/${slug}`)} />
      <JsonLd data={breadcrumbSchema([{ name: "Expertise", path: "/services" }, { name: s.name, path: `/services/${slug}` }])} />
      <PageHeader eyebrow="Expertise" title={s.name} intro={s.intro} />
      <Container>
        <div className="grid gap-10 py-16 md:grid-cols-2 md:py-24">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight">What is included</h2>
            <ul className="mt-6 border-t border-rule">{s.includes.map((i) => <li key={i} className="flex gap-3 border-b border-rule py-4"><Check aria-hidden className="h-5 w-5 shrink-0 text-accent" />{i}</li>)}</ul>
          </div>
          <div className="panel h-fit space-y-8 p-8">
            <dl className="space-y-8">
              <div><dt className="label text-soft">Good fit for</dt><dd className="mt-2 text-lg">{s.forWho}</dd></div>
              <div><dt className="label text-soft">Timeline</dt><dd className="mt-2 text-lg">{s.timeline}, depending on scope</dd></div>
            </dl>
            <Button href="/contact">Request a quote</Button>
          </div>
        </div>
      </Container>
      {examples.length > 0 && (
        <section className="border-t border-rule bg-card py-16 md:py-24">
          <Container>
            <SectionHead eyebrow="Related work" title="Projects of this kind." />
            <WorkGrid items={examples} cat={s.cat} />
          </Container>
        </section>
      )}
      <CtaBand />
    </>
  );
}

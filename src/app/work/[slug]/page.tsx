import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { bySlug, categories, work } from "@/content/work";
import { Mockup, Phone } from "@/components/mockups";
import { CtaBand, Tags } from "@/components/sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container, PageHeader, buttonClass } from "@/components/ui";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbSchema, workSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => work.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const w = bySlug(slug);
  return w ? pageMeta(w.title, w.summary, `/work/${slug}`) : {};
}

const h2 = "font-display text-3xl font-bold tracking-tight";
const List = ({ items }: { items: string[] }) => (
  <ul className="mt-5 border-t border-rule">{items.map((p) => <li key={p} className="flex gap-3 border-b border-rule py-3.5"><Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-accent" />{p}</li>)}</ul>
);

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const w = bySlug(slug);
  if (!w) notFound();
  const next = work[(work.indexOf(w) + 1) % work.length];
  const facts = [["Sector", w.sector], ["Context", w.origin], ["Status", w.ongoing ? "Ongoing work" : ""]].filter(([, v]) => v);
  return (
    <>
      <JsonLd data={workSchema(w.title, w.summary, `/work/${slug}`, w.image ?? "/opengraph-image")} />
      <JsonLd data={breadcrumbSchema([{ name: "Portfolio", path: "/work" }, { name: w.name, path: `/work/${slug}` }])} />
      <PageHeader eyebrow={`${w.sector} · ${w.origin}`} title={w.title} intro={w.summary} />
      <div className="bg-ink py-10 md:py-16">
        <Container>
          <div className={`relative mx-auto max-w-5xl ${w.mobile ? "pb-8 pr-8 sm:pr-24" : ""}`}>
            <Mockup item={w} priority sizes="(max-width: 1024px) 100vw, 920px" />
            <Phone item={w} className="absolute bottom-0 right-0 w-[24%] max-w-[13rem]" />
          </div>
          {w.mock && <p className="label mt-5 text-center text-white/70">Private system. Illustration with sample data, not a real screen.</p>}
        </Container>
      </div>
      <Container>
        <div className="grid gap-14 py-16 md:py-24 lg:grid-cols-[1fr_20rem]">
          <div className="space-y-16">
            <section>
              <h2 className={h2}>What it involves</h2>
              <ul className="mt-6 space-y-4">
                {categories.filter((c) => w.uses[c.id]).map((c) => (
                  <li key={c.id} className="panel border-l-4 p-5" style={{ borderLeftColor: c.color }}>
                    <h3 className="label font-bold" style={{ color: c.color }}><Link href={`/work#${c.id}`} className="inline-block py-1 hover:underline">{c.label}</Link></h3>
                    <p className="mt-1 text-lg leading-relaxed">{w.uses[c.id]}</p>
                  </li>
                ))}
              </ul>
            </section>
            {w.contribution && <section><h2 className={h2}>My work</h2><List items={w.contribution} /></section>}
            <section><h2 className={h2}>What the product does</h2><List items={w.features} /></section>
          </div>
          <aside className="h-fit space-y-6 lg:sticky lg:top-24">
            <div className="panel p-6">
              <dl className="space-y-4">
                {facts.map(([k, v]) => <div key={k}><dt className="label text-soft">{k}</dt><dd className="mt-1 font-semibold">{v}</dd></div>)}
                {w.stack.length > 0 && <div><dt className="label text-soft">Technology</dt><dd><ul className="mt-2 flex flex-wrap gap-1.5">{w.stack.map((s) => <li key={s} className="rounded border border-rule bg-paper px-2.5 py-1 text-sm">{s}</li>)}</ul></dd></div>}
                <div><dt className="label text-soft">System types</dt><dd className="mt-2"><Tags item={w} /></dd></div>
              </dl>
              {w.live && <a href={w.live} target="_blank" rel="noopener noreferrer" className={`${buttonClass("solid")} mt-6 w-full`}>Visit live site<ArrowUpRight aria-hidden className="h-4 w-4" /></a>}
            </div>
            <Link href={`/work/${next.slug}`} className="panel group flex items-center justify-between gap-4 p-6 hover:border-ink">
              <span><span className="label block text-soft">Next project</span><b className="mt-1 block font-display text-xl">{next.name}</b></span>
              <ArrowRight aria-hidden className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
          </aside>
        </div>
      </Container>
      <CtaBand />
    </>
  );
}

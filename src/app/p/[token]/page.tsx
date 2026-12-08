import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { proposals } from "@/content/proposals";
import { caseStudies } from "@/content/case-studies";
import { StudyCard } from "@/components/sections";
import { Button, Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Private proposal", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function ProposalPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const p = proposals.find((x) => x.token === token);
  if (!p || Date.now() > Date.parse(`${p.expires}T23:59:59`)) notFound();
  return (
    <>
      <PageHeader eyebrow="Private proposal" title={`Prepared for ${p.client}`} intro={p.problem} />
      <Container>
        <div className="max-w-3xl py-16">
          <h2 className="font-semibold text-3xl">My approach</h2>
          <ol className="mt-5 list-decimal space-y-3 pl-5">{p.approach.map((a) => <li key={a}>{a}</li>)}</ol>
          <h2 className="mt-12 font-semibold text-3xl">Quote</h2>
          <p className="mt-3 text-xl">{p.quote}</p>
          <p className="mb-8 mt-3 text-soft">{p.nextStep}</p>
          <Button href="/contact">Reply to this proposal</Button>
          <div className="mt-16 space-y-12">{caseStudies.filter((s) => s.projects.some((x) => p.workSlugs.includes(x))).map((s) => <StudyCard key={s.slug} study={s} />)}</div>
        </div>
      </Container>
    </>
  );
}

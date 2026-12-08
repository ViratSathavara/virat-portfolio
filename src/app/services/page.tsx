import Link from "next/link";
import { CtaBand, ServiceList } from "@/components/sections";
import { Container, PageHeader } from "@/components/ui";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("Website, CRM and ERP Development | Virat Sathavara",
  "Websites, booking flows, CRM, ERP and HR portals, automation and technical SEO, built with React and Next.js by Virat Sathavara in Gujarat, India.", "/services");

export default function Services() {
  return (
    <>
      <PageHeader crumbs={[{ name: "Services", path: "/services" }]} eyebrow="Services" title="Website, CRM and ERP development."
        intro="I build six kinds of work for teams and clients, from a clear public website to the system behind it. Pick the closest fit; each line says when to choose it." />
      <Container>
        <div className="py-14 md:py-20">
          <h2 className="mb-6 font-display text-3xl font-bold tracking-tight">Compare the six services</h2>
          <ServiceList compare />
          <div className="prose mt-10 max-w-3xl">
            <p>Not sure which applies? Describe the problem in your own words and I will suggest the simplest route, which is sometimes a ready-made tool rather than a custom build. Every project starts with a written scope that lists what is included, what is not, the stages and the quote.</p>
            <p>To see work of each kind, read the <Link href="/case-studies">case studies</Link>, filtered by <Link href="/case-studies#website">websites</Link>, <Link href="/case-studies#booking">booking systems</Link>, <Link href="/case-studies#crm">CRM and leads</Link>, <Link href="/case-studies#erp">ERP and HR</Link> or <Link href="/case-studies#automation">automation and AI</Link>.</p>
          </div>
        </div>
      </Container>
      <CtaBand />
    </>
  );
}

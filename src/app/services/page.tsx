import { Block, CtaBand, Process, ServiceList } from "@/components/sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container, PageHeader } from "@/components/ui";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = pageMeta("Freelance Web, CRM, ERP and Automation Services", "Freelance services by Virat Sathavara: business websites, booking flows, CRM, ERP and HR portals, automation, SEO and speed.", "/services");

export default function Services() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Expertise", path: "/services" }])} />
      <PageHeader eyebrow="My expertise" title="From a clean website to the system behind it." intro="Pick the closest fit. If you are not sure, describe the problem and I will suggest the simplest route." />
      <Container><div className="py-16 md:py-24"><ServiceList /></div></Container>
      <div className="border-t border-rule bg-card"><Block eyebrow="Process" title="How every project runs."><Process /></Block></div>
      <CtaBand />
    </>
  );
}

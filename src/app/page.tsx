import type { Metadata } from "next";
import { Block, CtaBand, Faq, Process, ServiceList } from "@/components/sections";
import { AboutSplit, Capability, Hero, Selected, Toolbox, TypeRail } from "@/components/sections/home";
import { Container, Eyebrow, heading } from "@/components/ui";
import { pageMeta } from "@/lib/metadata";
import { site } from "@/lib/site";

const title = `${site.name} | ${site.tagline}`;
export const metadata: Metadata = { ...pageMeta(title, site.description, "/"), title: { absolute: title } };

export default function Home() {
  return (
    <>
      <Hero />
      <TypeRail />
      <Selected />
      <Capability />
      <Block eyebrow="Expertise" title="What I can build for you." intro="Pick the closest fit. Each one links to real projects of that kind."><ServiceList /></Block>
      <div className="border-y border-rule bg-card"><AboutSplit /></div>
      <Block eyebrow="Toolbox" title="What I work with."><Toolbox /></Block>
      <Block eyebrow="Process" title="From first call to launch."><Process /></Block>
      <section className="pb-16 md:pb-28">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.5fr]">
            <div><Eyebrow>Common questions</Eyebrow><h2 className={`mt-4 ${heading}`}>Before you write to me.</h2></div>
            <Faq />
          </div>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}

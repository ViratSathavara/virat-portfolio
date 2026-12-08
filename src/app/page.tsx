import { Block, CtaBand, Faq, ServiceList } from "@/components/sections";
import { AboutSplit, Featured, Hero, TrustStrip, TypeRail } from "@/components/sections/home";
import { Container, Eyebrow, heading } from "@/components/ui";
import { homeFaqs } from "@/content/faq";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("Virat Sathavara | Frontend Engineer, React and Next.js",
  "Virat Sathavara is a Frontend Engineer in Gujarat, India, building websites and business systems in React, Next.js and TypeScript. Open to roles.", "/");

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <TypeRail />
      <Featured />
      <Block eyebrow="Services" title="What I can build for your team." intro="Pick the closest fit. Each one links to case studies of that kind."><ServiceList /></Block>
      <div className="border-y border-rule bg-card"><AboutSplit /></div>
      <section className="py-16 md:py-28">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.5fr]">
            <div><Eyebrow>Common questions</Eyebrow><h2 className={`mt-4 ${heading}`}>Before you write to me.</h2></div>
            <Faq items={homeFaqs} />
          </div>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}

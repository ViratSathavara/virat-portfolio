import { ContactForm } from "@/components/sections/ContactForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container, PageHeader } from "@/components/ui";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata = pageMeta("Contact and Hire Me", "Contact Virat Sathavara for freelance React and Next.js websites and web apps.", "/contact");

export default function Contact() {
  const channels = [["Email", site.email, `mailto:${site.email}`], ["Phone", site.phone, `tel:${site.phone.replace(/ /g, "")}`], ["WhatsApp", "Send a message", `https://wa.me/${site.whatsapp}`], ["LinkedIn", "Connect", site.linkedin], ["GitHub", "ViratSathavara", site.github]];
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Contact", path: "/contact" }])} />
      <PageHeader eyebrow="Contact" title="Tell me what you are building." intro="A few sentences are enough to begin." />
      <Container>
        <div className="grid gap-12 py-16 md:grid-cols-[1fr_1.6fr]">
          <dl className="h-fit border-t border-rule">{channels.map(([k, v, href]) => <div key={k} className="border-b border-rule py-4"><dt className="font-mono text-xs uppercase tracking-widest text-soft">{k}</dt><dd><a href={href} className="inline-block break-all py-1 text-lg hover:text-accent" {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}>{v}</a></dd></div>)}</dl>
          <ContactForm />
        </div>
      </Container>
    </>
  );
}

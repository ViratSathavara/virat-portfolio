import { Download, Mail, Phone } from "lucide-react";
import { brands, type Icon } from "@/components/ui/icons";
import { ContactForm } from "@/components/sections/ContactForm";
import { Container, PageHeader } from "@/components/ui";
import { pageMeta } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMeta("Contact Virat Sathavara | Roles and Projects",
  "Reach Virat Sathavara about a full-time role or a website, CRM or ERP project by email, phone, WhatsApp, LinkedIn or the short contact form.", "/contact");

export default function Contact() {
  const channels: [string, string, string, Icon, string?][] = [
    ["Email", site.email, `mailto:${site.email}`, Mail],
    ["Phone", site.phone, `tel:${site.phone.replace(/ /g, "")}`, Phone],
    ["WhatsApp", "Send a message", `https://wa.me/${site.whatsapp}`, brands.WhatsApp.Icon, brands.WhatsApp.color],
    ["LinkedIn", "Connect on LinkedIn", site.linkedin, brands.LinkedIn.Icon, brands.LinkedIn.color],
    ["GitHub", "ViratSathavara", site.github, brands.GitHub.Icon, brands.GitHub.color],
    ["Résumé", "Download the PDF", site.resumePdf, Download],
  ];
  return (
    <>
      <PageHeader crumbs={[{ name: "Contact", path: "/contact" }]} eyebrow="Contact" title="Talk to me about a role or a project."
        intro={`${site.availability}. A few sentences are enough to begin.`} />
      <Container>
        <div className="grid gap-12 py-12 md:grid-cols-[1fr_1.6fr] md:py-16">
          <div>
            <h2 className="font-display text-2xl font-bold">What helps me reply well</h2>
            <p className="mt-3 leading-relaxed text-soft"><b className="text-ink">For a role:</b> the company, the position, the stack your team uses and whether it is remote, hybrid or on-site.</p>
            <p className="mt-3 leading-relaxed text-soft"><b className="text-ink">For a project:</b> what you need, who will use it, any deadline and a rough budget. Rough notes are fine.</p>
            {site.replyTime && <p className="mt-3 font-semibold">I reply {site.replyTime}.</p>}
            <dl className="mt-8 border-t border-rule">{channels.map(([k, v, href, ChannelIcon, color]) => <div key={k} className="relative border-b border-rule py-4 pl-16"><dt className="font-mono text-xs uppercase tracking-widest text-soft"><span aria-hidden className="absolute left-0 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-lg border border-rule bg-card"><ChannelIcon className={`h-5 w-5 ${color ? "" : "text-brand"}`} style={{ color }} /></span>{k}</dt><dd><a href={href} title={brands[k as keyof typeof brands]?.title} className="inline-block break-all py-1 text-lg hover:text-brand" {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}>{v}</a></dd></div>)}</dl>
            <p className="mt-6 text-sm leading-relaxed text-soft">Your details are used only to answer you. See the <a href="/privacy" className="underline underline-offset-4">privacy page</a>.</p>
          </div>
          <div className="order-first md:order-none"><ContactForm /></div>
        </div>
      </Container>
    </>
  );
}

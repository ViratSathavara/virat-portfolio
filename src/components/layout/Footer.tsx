import Link from "next/link";
import { ArrowUp, Download, Mail, MapPin, Phone } from "lucide-react";
import { Lockup } from "@/components/ui/Logo";
import { brands } from "@/components/ui/icons";
import { services } from "@/content/services";
import { nav, site } from "@/lib/site";

const link = "inline-block py-1.5 text-white/75 hover:text-brand";
const contact = "flex items-center gap-3 py-1.5 text-white/75";
const glyph = "h-4 w-4 shrink-0 text-brand";
/** column labels are paragraphs on purpose: headings here would pollute every page outline */
const Title = ({ children }: { children: string }) => <p className="label mb-3 text-brand">{children}</p>;

export function Footer() {
  const socials = [["GitHub", site.github], ["LinkedIn", site.linkedin], ["WhatsApp", `https://wa.me/${site.whatsapp}`]] as const;
  return (
    <footer className="on-dark bg-ink text-white">
      <div className="mx-auto max-w-page px-5 pt-16 sm:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <p className="flex text-[#EFF1EC]"><Lockup className="h-11" text="text-2xl" /></p>
            <p className="mt-3 max-w-xs text-white/75">{site.tagline}. {site.availability}.</p>
            <ul className="mt-6 flex gap-2">{socials.map(([label, href]) => {
              const { Icon, title } = brands[label];
              return <li key={label}><a href={href} target="_blank" rel="me noopener noreferrer" title={title} className="grid h-11 w-11 place-items-center rounded-md border border-white/20 text-lg hover:border-brand hover:text-brand"><Icon aria-hidden /><span className="sr-only">{title}</span></a></li>;
            })}</ul>
          </div>
          <nav aria-label="Footer">
            <Title>Pages</Title>
            <ul>
              {nav.map((n) => <li key={n.href}><Link href={n.href} className={link}>{n.label}</Link></li>)}
              <li><Link href="/resume" className={link}>Résumé</Link></li>
              <li><Link href="/privacy" className={link}>Privacy</Link></li>
            </ul>
          </nav>
          <nav aria-label="Services"><Title>Services</Title><ul>{services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`} className={link}>{s.name}</Link></li>)}</ul></nav>
          <div>
            <Title>Contact</Title>
            <p><a className={`${contact} hover:text-brand`} href={`tel:${site.phone.replace(/ /g, "")}`}><Phone aria-hidden className={glyph} />{site.phone}</a></p>
            <p><a className={`${contact} break-all hover:text-brand`} href={`mailto:${site.email}`}><Mail aria-hidden className={glyph} />{site.email}</a></p>
            <p><a className={`${contact} hover:text-brand`} href={site.resumePdf} download><Download aria-hidden className={glyph} />Download résumé (PDF)</a></p>
            <p className={contact}><MapPin aria-hidden className={glyph} />{site.location}</p>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 py-6 text-sm text-white/70">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <a href="#top" className="flex min-h-11 w-full items-center justify-center sm:w-auto gap-2 rounded-md border border-white/20 px-4 hover:border-brand hover:text-brand">Back to top<ArrowUp aria-hidden className="h-4 w-4" /></a>
        </div>
      </div>
    </footer>
  );
}

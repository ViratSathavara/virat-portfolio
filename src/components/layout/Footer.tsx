import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import { SiGithub, SiWhatsapp } from "react-icons/si";
import { Lockup } from "@/components/ui/Logo";
import { services } from "@/content/services";
import { categories } from "@/content/work";
import { site } from "@/lib/site";

const link = "inline-block py-1.5 text-white/75 hover:text-brand";
const Title = ({ children }: { children: string }) => <h2 className="label mb-3 text-brand">{children}</h2>;

export function Footer() {
  const socials = [["GitHub", site.github, SiGithub], ["LinkedIn", site.linkedin, FaLinkedinIn], ["WhatsApp", `https://wa.me/${site.whatsapp}`, SiWhatsapp]] as const;
  return (
    <footer className="on-dark bg-ink text-white">
      <div className="mx-auto max-w-page px-5 pt-16 sm:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <p className="flex text-[#EFF1EC]"><Lockup className="h-11" text="text-2xl" /></p>
            <p className="mt-3 max-w-xs text-white/75">{site.tagline}. Available for freelance projects.</p>
            <ul className="mt-6 flex gap-2">{socials.map(([label, href, Icon]) => <li key={label}><a href={href} target="_blank" rel="me noopener noreferrer" aria-label={label} className="grid h-11 w-11 place-items-center rounded-md border border-white/20 text-lg hover:border-brand hover:text-brand"><Icon aria-hidden /></a></li>)}</ul>
          </div>
          <nav aria-label="Expertise"><Title>Expertise</Title><ul>{services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`} className={link}>{s.name}</Link></li>)}</ul></nav>
          <nav aria-label="Portfolio by type"><Title>Portfolio</Title><ul>{categories.map((c) => <li key={c.id}><Link href={`/work#${c.id}`} className={link}>{c.label}</Link></li>)}</ul></nav>
          <div>
            <Title>Contact</Title>
            <p><a className={link} href={`tel:${site.phone.replace(/ /g, "")}`}>{site.phone}</a></p>
            <p className="break-all"><a className={link} href={`mailto:${site.email}`}>{site.email}</a></p>
            <p className="py-1.5 text-white/75">{site.location}</p>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 py-6 text-sm text-white/70">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <p className="flex flex-wrap items-center gap-6">
            <Link href="/blog" className="py-2 hover:text-brand">Blog</Link>
            <Link href="/privacy" className="py-2 hover:text-brand">Privacy</Link>
            <a href="#top" className="flex min-h-11 items-center gap-2 rounded-md border border-white/20 px-4 hover:border-brand hover:text-brand">Back to top<ArrowUp aria-hidden className="h-4 w-4" /></a>
          </p>
        </div>
      </div>
    </footer>
  );
}

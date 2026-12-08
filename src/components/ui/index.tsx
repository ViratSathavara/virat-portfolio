import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, type Crumb } from "@/lib/schema";
import { formatDate, site } from "@/lib/site";

export const Container = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full px-5 sm:px-8 ${className || "max-w-page"}`}>{children}</div>
);

export const Eyebrow = ({ children, dark = false }: { children: ReactNode; dark?: boolean }) => (
  <p className={`label flex items-center gap-3 ${dark ? "text-brand" : "text-brand"}`}><span aria-hidden className="h-2 w-2 bg-current" />{children}</p>
);

type Variant = "solid" | "outline" | "light";

export const buttonClass = (variant: Variant) => {
  const look = {
    solid: "bg-brand text-ink hover:bg-ink hover:text-white",
    outline: "border border-ink/25 bg-card text-ink hover:border-ink",
    light: "bg-ink text-white hover:bg-white hover:text-ink",
  }[variant];
  return `group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md px-5 font-semibold transition-colors ${look}`;
};

export function Button({ href, children, variant = "solid" }: { href: string; children: ReactNode; variant?: Variant }) {
  return <Link href={href} className={buttonClass(variant)}>{children}<ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>;
}

/** The two actions that close every key page. */
export const Actions = ({ variant = "solid" }: { variant?: Variant }) => (
  <div className="flex flex-wrap gap-3">
    <Button href="/contact?intent=project" variant={variant}>Start a project</Button>
    <a href={site.resumePdf} download className={buttonClass("outline")}>Download résumé<Download aria-hidden className="h-4 w-4" /></a>
  </div>
);

export const heading = "font-display text-[clamp(1.9rem,3.8vw,3rem)] font-bold leading-[1.08] tracking-tight";

export function Crumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <JsonLd data={breadcrumbSchema(items)} />
      <ol className="flex flex-wrap items-center gap-x-2 text-sm text-soft">
        <li><Link href="/" className="inline-block py-1.5 hover:text-brand">Home</Link></li>
        {items.map((c, i) => (
          <li key={c.path} className="flex items-center gap-2">
            <span aria-hidden>/</span>
            {i === items.length - 1
              ? <span aria-current="page" className="py-1.5 text-ink">{c.name}</span>
              : <Link href={c.path} className="inline-block py-1.5 hover:text-brand">{c.name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export const Updated = ({ date, label = "Last updated" }: { date: string; label?: string }) => (
  <span>{label} <time dateTime={date}>{formatDate(date)}</time></span>
);

export function PageHeader({ crumbs, eyebrow, title, intro, meta }: { crumbs?: Crumb[]; eyebrow: string; title: string; intro: string; meta?: ReactNode }) {
  return (
    <header className="relative border-b border-rule">
      <div aria-hidden className="grid-paper absolute inset-0" />
      <Container>
        <div className="relative py-10 md:py-20">
          {crumbs && <Crumbs items={crumbs} />}
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="rise mt-5 max-w-4xl font-display text-[clamp(2.25rem,5.4vw,4.25rem)] font-bold leading-[1.02] tracking-tight">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-soft">{intro}</p>
          {meta && <p className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-soft">{meta}</p>}
        </div>
      </Container>
    </header>
  );
}

export function SectionHead({ eyebrow, title, intro, dark = false }: { eyebrow: string; title: string; intro?: string; dark?: boolean }) {
  return (
    <div className="mb-10 grid items-end gap-5 md:mb-14 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
      <div><Eyebrow dark={dark}>{eyebrow}</Eyebrow><h2 className={`mt-4 ${heading}`}>{title}</h2></div>
      {intro && <p className={`text-lg leading-relaxed ${dark ? "text-white/75" : "text-soft"}`}>{intro}</p>}
    </div>
  );
}

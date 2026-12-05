import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export const Container = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full px-5 sm:px-8 ${className || "max-w-page"}`}>{children}</div>
);

export const Eyebrow = ({ children, dark = false }: { children: ReactNode; dark?: boolean }) => (
  <p className={`label flex items-center gap-3 ${dark ? "text-brand" : "text-accent"}`}><span aria-hidden className="h-2 w-2 bg-current" />{children}</p>
);

export const buttonClass = (variant: "solid" | "outline" | "light") => {
  const look = {
    solid: "bg-brand text-ink hover:bg-ink hover:text-white",
    outline: "border border-ink/25 bg-card text-ink hover:border-ink",
    light: "bg-ink text-white hover:bg-white hover:text-ink",
  }[variant];
  return `group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md px-5 font-semibold transition-colors ${look}`;
};

export function Button({ href, children, variant = "solid" }: { href: string; children: ReactNode; variant?: "solid" | "outline" | "light" }) {
  return <Link href={href} className={buttonClass(variant)}>{children}<ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>;
}

export const heading = "font-display text-[clamp(1.9rem,3.8vw,3rem)] font-bold leading-[1.08] tracking-tight";

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <header className="relative border-b border-rule">
      <div aria-hidden className="grid-paper absolute inset-0" />
      <Container>
        <div className="relative py-14 md:py-24">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="rise mt-5 max-w-4xl font-display text-[clamp(2.25rem,5.4vw,4.25rem)] font-bold leading-[1.02] tracking-tight">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-soft">{intro}</p>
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

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { buttonClass } from "@/components/ui";
import { Lockup } from "@/components/ui/Logo";
import { serviceIcons } from "@/components/ui/icons";
import { services } from "@/content/services";
import { nav, site } from "@/lib/site";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const current = (href: string) => ((href === "/" ? path === "/" : path.startsWith(href)) ? ("page" as const) : undefined);
  const item = "flex h-16 items-center gap-1 border-b-2 border-transparent text-[0.95rem] font-semibold hover:text-brand aria-[current=page]:border-brand aria-[current=page]:text-brand";

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-page items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" aria-label={`${site.name}, home`} className="flex min-h-11 items-center gap-2.5">
          <Lockup />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {nav.map((n) => n.href !== "/services" ? <Link key={n.href} href={n.href} aria-current={current(n.href)} className={item}>{n.label}</Link> : (
            <div key={n.href} className="group relative">
              <Link href={n.href} aria-current={current(n.href)} className={item}>{n.label}<ChevronDown aria-hidden className="h-4 w-4" /></Link>
              <ul className="invisible absolute left-0 top-full w-80 rounded-b-lg border border-t-0 border-rule bg-card p-2 opacity-0 shadow-xl transition-all group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                {services.map((s) => {
                  const ServiceIcon = serviceIcons[s.slug];
                  return <li key={s.slug}><Link href={`/services/${s.slug}`} onClick={(e) => e.currentTarget.blur()} className="flex items-center gap-3 rounded-md px-3 py-2.5 font-medium hover:bg-paper hover:text-brand"><ServiceIcon aria-hidden className="h-5 w-5 shrink-0 text-brand" />{s.name}</Link></li>;
                })}
              </ul>
            </div>
          ))}
        </nav>
        <div className="hidden lg:block"><Link href="/contact" className={`${buttonClass("solid")} !min-h-11 text-sm`}>Work with me</Link></div>
        <button type="button" className="grid h-11 w-11 place-items-center rounded-md border border-ink/25 bg-card lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      <span aria-hidden className="read-progress" />
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-rule bg-card px-5 py-2 shadow-xl lg:hidden">
          {nav.map((n) => <Link key={n.href} href={n.href} onClick={() => setOpen(false)} aria-current={current(n.href)} className="block border-b border-rule py-3.5 font-display text-xl font-bold aria-[current=page]:text-brand">{n.label}</Link>)}
          <Link href="/contact" onClick={() => setOpen(false)} className={`${buttonClass("solid")} my-3 w-full`}>Work with me</Link>
        </nav>
      )}
    </header>
  );
}

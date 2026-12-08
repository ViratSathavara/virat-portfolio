import Link from "next/link";
import { LogOut } from "lucide-react";
import { logout } from "./actions";
import { Lockup } from "@/components/ui/Logo";

export function AdminBar() {
  return (
    <header className="border-b border-rule bg-card">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-8">
        <Link href="/admin" aria-label="All leads" className="flex min-h-11 items-center gap-3"><Lockup /></Link>
        <div className="flex items-center gap-2">
          <a href="/" target="_blank" className="hidden min-h-11 items-center px-3 text-sm font-semibold hover:underline sm:flex">View website</a>
          <form action={logout}><button type="submit" className="flex min-h-11 items-center gap-2 rounded-md border border-ink/25 px-4 text-sm font-semibold hover:border-ink">Sign out<LogOut aria-hidden className="h-4 w-4" /></button></form>
        </div>
      </div>
    </header>
  );
}

export function StatusChip({ color, label }: { color: string; label: string }) {
  return <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-rule bg-card px-3 py-1 text-sm font-semibold"><span aria-hidden className="h-2 w-2 rounded-full" style={{ background: color }} />{label}</span>;
}

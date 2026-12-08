import Link from "next/link";
import { Bell, Download, Inbox, Search, Sparkles, Trophy } from "lucide-react";
import { AdminBar, StatusChip } from "./AdminBar";
import { requireAdmin } from "@/lib/admin-auth";
import { intentLabels, isDue, statuses, when, type Lead } from "@/lib/lead-meta";
import { listLeads, storageKind } from "@/lib/leads";

type Query = { q?: string; status?: string; intent?: string; due?: string; deleted?: string };

const field = "min-h-11 w-full rounded-md border border-ink/25 bg-card px-3 text-base";

export default async function Leads({ searchParams }: { searchParams: Promise<Query> }) {
  await requireAdmin();
  const { q = "", status = "", intent = "", due = "", deleted } = await searchParams;

  const storage = storageKind();
  let leads: Lead[] = [];
  let failed = false;
  try {
    leads = await listLeads();
  } catch (error) {
    failed = true;
    console.error("[admin] could not read leads:", error instanceof Error ? error.message : "unknown error");
  }

  const text = q.trim().toLowerCase();
  const shown = leads.filter((l) =>
    (!status || l.status === status) && (!intent || l.intent === intent) && (!due || isDue(l)) &&
    (!text || [l.name, l.email, l.company, l.role, l.service, l.message, l.notes].join(" ").toLowerCase().includes(text)));

  const cards = [
    { label: "All leads", Icon: Inbox, value: leads.length, href: "/admin", active: !status && !due },
    { label: "New", Icon: Sparkles, value: leads.filter((l) => l.status === "new").length, href: "/admin?status=new", active: status === "new" },
    { label: "Follow-up due", Icon: Bell, value: leads.filter(isDue).length, href: "/admin?due=1", active: Boolean(due) },
    { label: "Won", Icon: Trophy, value: leads.filter((l) => l.status === "won").length, href: "/admin?status=won", active: status === "won" },
  ];

  return (
    <>
      <AdminBar />
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-display text-3xl font-bold">Leads</h1>
          <a href="/admin/export" className="flex min-h-11 w-full items-center justify-center sm:w-auto gap-2 rounded-md border border-ink/25 bg-card px-4 text-sm font-semibold hover:border-ink">Export CSV<Download aria-hidden className="h-4 w-4" /></a>
        </div>

        {deleted && <p role="status" className="mt-4 rounded-md border border-rule bg-card px-4 py-3 font-semibold">Lead deleted.</p>}
        {failed && <p role="alert" className="mt-4 rounded-md border border-red-700 bg-card px-4 py-3 font-semibold text-red-700">The database could not be reached. Check MONGODB_URI and the database network access list.</p>}
        {storage === "none" && <p role="alert" className="mt-4 rounded-md border border-red-700 bg-card px-4 py-3 font-semibold text-red-700">No database is configured, so leads are not being saved. Set MONGODB_URI.</p>}
        {storage === "file" && <p className="mt-4 rounded-md border border-dashed border-ink/30 px-4 py-3 text-sm">Test mode: leads are saved to a file on this computer. Set MONGODB_URI for the live website.</p>}

        <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {cards.map((c) => (
            <li key={c.label}>
              <Link href={c.href} aria-current={c.active ? "true" : undefined} className="panel block p-4 hover:border-ink aria-[current=true]:border-ink aria-[current=true]:shadow-[inset_0_-4px_0_#F97316]">
                <span className="flex items-center justify-between gap-2"><span className="font-display text-4xl font-bold">{c.value}</span><c.Icon aria-hidden className="h-6 w-6 shrink-0 text-brand" /></span>
                <span className="text-sm font-semibold text-soft">{c.label}</span>
              </Link>
            </li>
          ))}
        </ul>

        <form method="get" className="mt-6 grid gap-3 sm:grid-cols-[1fr_12rem_12rem_auto]">
          <label><span className="sr-only">Search leads</span><input type="search" name="q" defaultValue={q} placeholder="Search name, email, company or message" className={field} /></label>
          <label><span className="sr-only">Status</span><select name="status" defaultValue={status} className={field}><option value="">Every status</option>{statuses.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}</select></label>
          <label><span className="sr-only">Type</span><select name="intent" defaultValue={intent} className={field}><option value="">Every type</option>{Object.entries(intentLabels).map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></label>
          <button type="submit" className="flex min-h-11 items-center justify-center gap-2 rounded-md bg-brand px-5 font-semibold text-ink hover:bg-ink hover:text-white"><Search aria-hidden className="h-4 w-4" />Filter</button>
        </form>

        <p className="mt-6 text-sm text-soft">{shown.length} of {leads.length} {leads.length === 1 ? "lead" : "leads"}{(q || status || intent || due) && <> · <Link href="/admin" className="font-semibold text-ink underline underline-offset-4">Clear filters</Link></>}</p>

        {shown.length === 0 ? (
          <div className="panel mt-3 grid place-items-center gap-3 px-5 py-16 text-center">
            <Inbox aria-hidden className="h-10 w-10 text-brand" />
            <p className="font-display text-xl font-bold">{leads.length ? "No leads match these filters." : "No leads yet."}</p>
            <p className="max-w-sm text-soft">{leads.length ? "Try a different search or clear the filters." : "When someone sends the contact form, it appears here."}</p>
          </div>
        ) : (
          <ul className="panel mt-3 divide-y divide-rule overflow-hidden">
            {shown.map((l) => {
              const s = statuses.find((x) => x.id === l.status)!;
              return (
                <li key={l.id}>
                  <Link href={`/admin/leads/${l.id}`} className="grid gap-x-5 gap-y-2 px-4 py-4 hover:bg-paper sm:px-5 md:grid-cols-[14rem_1fr_10rem_9rem] md:items-center">
                    <span className="min-w-0"><b className="block truncate">{l.name}</b><span className="block truncate text-sm text-soft">{l.email}</span></span>
                    <span className="min-w-0"><span className="block truncate text-sm font-semibold">{[intentLabels[l.intent], l.company, l.role, l.service].filter(Boolean).join(" · ")}</span><span className="block truncate text-sm text-soft">{l.message}</span></span>
                    <span className="text-sm text-soft">{when(l.createdAt)}{isDue(l) && <span className="block font-semibold text-red-700">Follow-up due</span>}{!l.emailed && <span className="block font-semibold text-red-700">Email not sent</span>}</span>
                    <span><StatusChip color={s.color} label={s.label} /></span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </>
  );
}

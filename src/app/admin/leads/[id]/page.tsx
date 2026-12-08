import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Briefcase, Building2, Clock, History, Mail, MailCheck, Save, Tag, Trash2, Wallet, Wrench } from "lucide-react";
import { removeLead, saveLead } from "../../actions";
import { AdminBar, StatusChip } from "../../AdminBar";
import { requireAdmin } from "@/lib/admin-auth";
import { intentLabels, isDue, statuses, when } from "@/lib/lead-meta";
import { getLead } from "@/lib/leads";

const field = "mt-2 w-full rounded-md border border-ink/30 bg-paper px-3 py-2.5 text-base font-normal";

export default async function LeadPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const { saved } = await searchParams;
  const lead = await getLead(id);
  if (!lead) notFound();
  const status = statuses.find((s) => s.id === lead.status)!;
  const facts = [
    [Mail, "Email", lead.email], [Tag, "Type", intentLabels[lead.intent]], [Building2, "Company", lead.company], [Briefcase, "Role", lead.role],
    [Wrench, "Service", lead.service], [Wallet, "Budget", lead.budget], [Clock, "Received", when(lead.createdAt)],
    [History, "Last updated", lead.updatedAt === lead.createdAt ? "" : when(lead.updatedAt)],
    [MailCheck, "Notification email", lead.emailed ? "Sent" : "Not sent"],
  ] as const;
  const subject = encodeURIComponent(lead.intent === "job" ? "About the role you sent me" : "About your enquiry");

  return (
    <>
      <AdminBar />
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
        <Link href="/admin" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline"><ArrowLeft aria-hidden className="h-4 w-4" />All leads</Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="break-words font-display text-3xl font-bold">{lead.name}</h1>
          <StatusChip color={status.color} label={status.label} />
          {isDue(lead) && <span className="font-semibold text-red-700">Follow-up due</span>}
        </div>
        {saved && <p role="status" className="mt-4 rounded-md border border-rule bg-card px-4 py-3 font-semibold">Changes saved.</p>}

        <div className="mt-6 grid items-start gap-5 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-5">
            <section className="panel p-5 sm:p-6">
              <h2 className="font-display text-xl font-bold">Message</h2>
              <p className="mt-3 whitespace-pre-wrap break-words leading-relaxed">{lead.message}</p>
              <a href={`mailto:${encodeURIComponent(lead.email).replace("%40", "@")}?subject=${subject}`} className="mt-5 inline-flex min-h-12 w-full items-center justify-center sm:w-auto gap-2 rounded-md bg-brand px-5 font-semibold text-ink hover:bg-ink hover:text-white"><Mail aria-hidden className="h-4 w-4" />Reply by email</a>
            </section>
            <section className="panel p-5 sm:p-6">
              <h2 className="font-display text-xl font-bold">Details</h2>
              <dl className="mt-3 divide-y divide-rule">{facts.filter(([, , v]) => v).map(([FactIcon, k, v]) => <div key={k} className="grid gap-1 py-3 sm:grid-cols-[12rem_1fr]"><dt className="flex items-center gap-2 text-sm font-semibold text-soft"><FactIcon aria-hidden className="h-4 w-4 shrink-0 text-brand" />{k}</dt><dd className="break-words">{v}</dd></div>)}</dl>
            </section>
          </div>

          <div className="space-y-5">
            {/* key: reset the fields to the stored values after each save */}
            <form key={lead.updatedAt} action={saveLead} className="panel space-y-4 p-5 sm:p-6">
              <h2 className="font-display text-xl font-bold">Follow up</h2>
              <input type="hidden" name="id" value={lead.id} />
              <label className="block text-sm font-semibold">Status<select name="status" defaultValue={lead.status} className={field}>{statuses.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}</select></label>
              <label className="block text-sm font-semibold">Next follow-up date<input type="date" name="followUp" defaultValue={lead.followUp} className={field} /></label>
              <label className="block text-sm font-semibold">Private notes<textarea name="notes" rows={7} maxLength={5000} defaultValue={lead.notes} className={field} placeholder="What was said, and what happens next" /></label>
              <button type="submit" className="flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-ink px-5 font-semibold text-white hover:bg-brand hover:text-ink"><Save aria-hidden className="h-4 w-4" />Save changes</button>
            </form>
            <details className="panel p-5">
              <summary className="flex min-h-11 cursor-pointer items-center gap-2 font-semibold text-red-700"><Trash2 aria-hidden className="h-4 w-4" />Delete this lead</summary>
              <p className="mt-2 text-sm text-soft">This removes the message and your notes for good. It cannot be undone.</p>
              <form action={removeLead} className="mt-3">
                <input type="hidden" name="id" value={lead.id} />
                <button type="submit" className="min-h-11 w-full sm:w-auto rounded-md bg-red-700 px-5 font-semibold text-white hover:bg-red-800">Yes, delete</button>
              </form>
            </details>
          </div>
        </div>
      </div>
    </>
  );
}

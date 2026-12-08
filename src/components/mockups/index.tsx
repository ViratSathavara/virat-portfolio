import Image from "next/image";
import type { Work } from "@/content/work";

/** Browser frame around a real screenshot, or around a drawn illustration for private systems.
 *  Illustration font size follows the container, so it scales like an image. */
function Frame({ children, address }: { children: React.ReactNode; address: string }) {
  return (
    <div className="mock w-full overflow-hidden rounded-lg border border-ink/15 bg-white">
      <div aria-hidden className="mock-inner">
        <div className="flex items-center gap-[0.6em] border-b border-black/10 bg-[#E4E8E2] px-[1.2em] py-[0.7em]">
          {[0, 1, 2].map((i) => <span key={i} className="h-[0.8em] w-[0.8em] rounded-full bg-black/20" />)}
          <span className="ml-[1em] truncate rounded bg-white px-[1em] py-[0.15em] text-black/70">{address}</span>
        </div>
      </div>
      <div className="mock relative aspect-[16/10] overflow-hidden">{children}</div>
    </div>
  );
}

const Board = ({ brand, accent, nav, stats, rows }: { brand: string; accent: string; nav: string[]; stats: string[][]; rows: string[][] }) => (
  <div aria-hidden className="mock-inner grid h-full grid-cols-[13em_1fr] bg-[#F5F6FA] !text-[#171A2B]">
    <div className="space-y-[0.5em] bg-[#171A2B] p-[1.4em] text-white/70">
      <b className="block pb-[0.8em] text-[1.3em] text-white">{brand}</b>
      {nav.map((t, i) => <span key={t} className="block rounded px-[0.8em] py-[0.5em]" style={i === 0 ? { background: accent, color: "#fff" } : undefined}>{t}</span>)}
    </div>
    <div className="space-y-[1.1em] p-[1.6em]">
      <div className="flex justify-end"><span className="rounded-full bg-black/80 px-[1em] py-[0.25em] text-white">Illustration · sample data</span></div>
      <div className="grid grid-cols-3 gap-[1em]">{stats.map(([l, v]) => <div key={l} className="rounded-lg bg-white p-[1em]"><span className="text-black/70">{l}</span><p className="text-[2em] font-semibold">{v}</p></div>)}</div>
      <div className="flex h-[15em] items-end gap-[0.8em] rounded-lg bg-white p-[1em]">{[35, 52, 44, 68, 58, 80, 72, 94].map((h, i) => <span key={i} className="flex-1 rounded-t" style={{ height: `${h}%`, background: accent, opacity: 0.35 + i * 0.09 }} />)}</div>
      <div className="rounded-lg bg-white px-[1em]">{rows.map((r) => <div key={r[0]} className="grid grid-cols-3 border-b border-black/5 py-[0.55em] last:border-0"><span>{r[0]}</span><span className="text-black/70">{r[1]}</span><span>{r[2]}</span></div>)}</div>
    </div>
  </div>
);

const views = {
  health: () => <Board brand="Shift portal" accent="#0F766E" nav={["Overview", "Shifts", "Workers", "Invoices", "Messages"]} stats={[["Open shifts", "18"], ["Filled", "142"], ["Invoices", "36"]]} rows={[["ICU night", "Ward A", "Filled"], ["ER day", "Ward C", "Open"], ["Lab evening", "Ward B", "Filled"]]} />,
  campaign: () => <Board brand="Campaigns" accent="#7C3AED" nav={["Overview", "Campaigns", "Inbox", "Contacts", "Workflows"]} stats={[["Active", "12"], ["Sent", "8.4k"], ["Replies", "612"]]} rows={[["Festive offer", "WhatsApp", "Running"], ["Welcome flow", "Email", "Running"], ["Follow-up", "WhatsApp", "Draft"]]} />,
  hr: () => <Board brand="People" accent="#f97316" nav={["Dashboard", "Attendance", "Leave", "Payroll", "Documents"]} stats={[["Present", "46"], ["On leave", "4"], ["Pending", "7"]]} rows={[["Employee A", "Casual leave", "Approved"], ["Employee B", "Sick leave", "Review"], ["Employee C", "Payslip", "Ready"]]} />,
};

/** `decorative`: nearby text already says what this shows, so it is hidden from assistive technology. */
export function Mockup({ item, priority = false, decorative = false, sizes = "(max-width: 768px) 100vw, 640px" }: { item: Work; priority?: boolean; decorative?: boolean; sizes?: string }) {
  const View = item.mock ? views[item.mock] : null;
  const address = item.live ? new URL(item.live).host.replace("www.", "") : "private system";
  return (
    <Frame address={address}>
      {View
        ? <div className="mock h-full" {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": `Illustration of ${item.name} with sample data` })}><View /></div>
        : <Image src={item.image!} alt={decorative ? "" : `Home page of the ${item.name} website`} fill sizes={sizes} priority={priority} className="object-cover object-top" />}
    </Frame>
  );
}

export function Phone({ item, decorative = false, className = "" }: { item: Work; decorative?: boolean; className?: string }) {
  if (!item.mobile) return null;
  return (
    <div className={`overflow-hidden rounded-[1.4rem] border-[5px] border-ink bg-ink shadow-2xl ${className}`}>
      <div className="relative aspect-[390/800] overflow-hidden rounded-[1rem]"><Image src={item.mobile} alt={decorative ? "" : `${item.name} website on a phone`} fill sizes="220px" className="object-cover object-top" /></div>
    </div>
  );
}

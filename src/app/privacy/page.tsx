import { Container, PageHeader } from "@/components/ui";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("Privacy", "What this website collects and why.", "/privacy");

const items = [
  ["Contact form", "I receive the name, email, service, budget and message you submit, and use them only to respond. Your IP address is used briefly to limit spam."],
  ["Analytics", "If analytics are enabled, Google Analytics and Microsoft Clarity load only after you accept. Clarity can record how a page is used, such as clicks and scrolling."],
  ["Your choices", "You can decline analytics, clear site storage to change your choice, or ask me through the contact form to delete your message."],
];

export default function Privacy() {
  return (
    <>
      <PageHeader eyebrow="Privacy" title="Short and plain." intro="This page explains what the website collects." />
      <Container><div className="max-w-3xl space-y-10 py-16">{items.map(([t, d]) => <section key={t}><h2 className="font-semibold text-2xl">{t}</h2><p className="mt-3 leading-relaxed text-soft">{d}</p></section>)}</div></Container>
    </>
  );
}

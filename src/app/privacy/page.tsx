import { Container, PageHeader, Updated } from "@/components/ui";
import { pageMeta } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMeta("Privacy | Virat Sathavara",
  "What this website collects and why: contact form details, spam protection, résumé downloads, optional analytics, and how to have data deleted.", "/privacy");

const items = [
  ["Contact form", "The form saves what you type in a private database that only I can sign in to, and sends a copy to my email inbox: your name, email address, reason for contact, the optional company, role, service and budget fields, and your message. I use it only to reply and to continue that conversation. I may add my own follow-up notes to the record."],
  ["How long messages are kept", "Messages stay in the database and my email while the conversation or any resulting work needs them. Ask me to delete yours and I will remove it from both."],
  ["Spam protection", "A hidden field filters automated messages, and your IP address is held in server memory for up to an hour to limit repeated sending."],
  ["Résumé downloads", "Downloading the résumé needs no details from you. If you have accepted analytics, the click is counted. The hosting provider keeps ordinary server logs."],
  ["Analytics", "Google Analytics and Microsoft Clarity load only after you accept. They count page visits and actions such as résumé downloads, contact clicks and form submissions. Clarity can record how a page is used, such as clicks and scrolling. What you type in the form is not sent as an analytics event."],
  ["Your choices", "You can decline analytics, clear this site's storage to change your choice, or ask me to delete your message."],
];

export default function Privacy() {
  return (
    <>
      <PageHeader crumbs={[{ name: "Privacy", path: "/privacy" }]} eyebrow="Privacy" title="Short and plain." intro="This page explains what the website collects and why." meta={<Updated date={site.updated} />} />
      <Container>
        <div className="max-w-3xl space-y-10 py-14">
          {items.map(([t, d]) => <section key={t}><h2 className="font-display text-2xl font-bold">{t}</h2><p className="mt-3 leading-relaxed text-soft">{d}</p></section>)}
          <p className="text-soft">Questions: <a href={`mailto:${site.email}`} className="font-semibold text-brand underline underline-offset-4">{site.email}</a></p>
        </div>
      </Container>
    </>
  );
}

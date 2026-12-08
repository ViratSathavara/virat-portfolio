import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import type { z } from "zod";
import { createLead, updateLead } from "@/lib/leads";
import { allowRequest } from "@/lib/rate-limit";
import { site } from "@/lib/site";
import { contactSchema } from "@/lib/validation";

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

function isSameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try { return new URL(origin).host === request.headers.get("host"); } catch { return false; }
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return fail("Request not allowed.", 403);

  const parsed = contactSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return fail(parsed.error.issues[0]?.message ?? "Check the form and try again.", 400);
  const { name, email, intent, company, role, service, budget, message, website } = parsed.data;
  if (website) return NextResponse.json({ ok: true }); // honeypot filled: drop silently

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (!allowRequest(ip)) return fail("Too many messages. Please try again in an hour.", 429);

  // Save first, so a lead is not lost if email fails. Either one succeeding counts as received.
  let id: string | null = null;
  try {
    id = await createLead({ name, email, intent, company, role, service, budget, message });
  } catch (error) {
    console.error("[contact] saving the lead failed:", error instanceof Error ? error.message : "unknown error");
  }

  const emailed = await notify(parsed.data);
  if (id && emailed) await updateLead(id, { emailed }).catch(() => console.error("[contact] could not mark the lead as emailed"));

  return id || emailed ? NextResponse.json({ ok: true }) : fail("Your message could not be sent. Please try again later.", 502);
}

async function notify({ name, email, intent, company, role, service, budget, message }: z.infer<typeof contactSchema>) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, RECIPIENT_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !RECIPIENT_EMAIL) {
    console.error("[contact] email environment variables are missing");
    return false;
  }

  try {
    const transporter = nodemailer.createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT), secure: SMTP_PORT === "465", auth: { user: SMTP_USER, pass: SMTP_PASS }, connectionTimeout: 8000 });
    await transporter.sendMail({
      from: { name: site.name, address: SMTP_USER },
      to: RECIPIENT_EMAIL,
      replyTo: email,
      subject: `${{ job: "Job opportunity", project: "Project enquiry", other: "Message" }[intent]} from ${name}`,
      text: [
        `Name: ${name}`, `Email: ${email}`, `About: ${intent}`,
        ...(intent === "job" ? [`Company: ${company || "Not given"}`, `Role: ${role || "Not given"}`] : []),
        ...(intent === "project" ? [`Service: ${service || "Not sure"}`, `Budget: ${budget || "Not given"}`] : []),
        "", message,
      ].join("\n"),
    });
    return true;
  } catch (error) {
    console.error("[contact] send failed:", error instanceof Error ? error.message : "unknown error");
    return false;
  }
}

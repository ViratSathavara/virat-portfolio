import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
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
  const { name, email, service, budget, message, website } = parsed.data;
  if (website) return NextResponse.json({ ok: true }); // honeypot filled: drop silently

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (!allowRequest(ip)) return fail("Too many messages. Please try again in an hour.", 429);

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, RECIPIENT_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !RECIPIENT_EMAIL) {
    console.error("[contact] email environment variables are missing");
    return fail("The form is not available right now. Please try again later.", 503);
  }

  try {
    const transporter = nodemailer.createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT), secure: SMTP_PORT === "465", auth: { user: SMTP_USER, pass: SMTP_PASS } });
    await transporter.sendMail({
      from: { name: site.name, address: SMTP_USER },
      to: RECIPIENT_EMAIL,
      replyTo: email,
      subject: `New enquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nService: ${service || "Not sure"}\nBudget: ${budget || "Not given"}\n\n${message}`,
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[contact] send failed:", error instanceof Error ? error.message : "unknown error");
    return fail("Your message could not be sent. Please try again later.", 502);
  }
}

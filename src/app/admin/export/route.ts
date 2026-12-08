import { isAdmin } from "@/lib/admin-auth";
import { today } from "@/lib/lead-meta";
import { listLeads } from "@/lib/leads";

export const dynamic = "force-dynamic";

const columns = ["createdAt", "name", "email", "intent", "company", "role", "service", "budget", "status", "followUp", "message", "notes"] as const;

// Spreadsheets run cells that start with these characters as formulas, so they are prefixed with a quote.
const cell = (value: string) => `"${(/^[=+\-@\t\r]/.test(value) ? `'${value}` : value).replace(/"/g, '""')}"`;

export async function GET() {
  if (!(await isAdmin())) return new Response("Sign in first.", { status: 401 });
  const rows = (await listLeads()).map((lead) => columns.map((c) => cell(lead[c])).join(","));
  return new Response(`﻿${columns.join(",")}\r\n${rows.join("\r\n")}`, {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="leads-${today()}.csv"`, "Cache-Control": "no-store" },
  });
}

"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { checkCredentials, endSession, requireAdmin, startSession } from "@/lib/admin-auth";
import { statuses } from "@/lib/lead-meta";
import { deleteLead, updateLead } from "@/lib/leads";
import { allowRequest } from "@/lib/rate-limit";

export async function login(form: FormData) {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (!allowRequest(`login:${ip}`, 10)) redirect("/admin/login?error=limit");
  if (!checkCredentials(String(form.get("email") ?? ""), String(form.get("password") ?? ""))) redirect("/admin/login?error=invalid");
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

const edit = z.object({
  id: z.string().uuid(),
  status: z.enum(statuses.map((s) => s.id) as [string, ...string[]]),
  notes: z.string().max(5000),
  followUp: z.union([z.literal(""), z.string().regex(/^\d{4}-\d{2}-\d{2}$/)]),
});

export async function saveLead(form: FormData) {
  await requireAdmin();
  const data = edit.parse(Object.fromEntries(["id", "status", "notes", "followUp"].map((k) => [k, form.get(k) ?? ""])));
  await updateLead(data.id, { status: data.status as (typeof statuses)[number]["id"], notes: data.notes, followUp: data.followUp });
  revalidatePath("/admin");
  redirect(`/admin/leads/${data.id}?saved=1`);
}

export async function removeLead(form: FormData) {
  await requireAdmin();
  await deleteLead(z.string().uuid().parse(form.get("id")));
  revalidatePath("/admin");
  redirect("/admin?deleted=1");
}

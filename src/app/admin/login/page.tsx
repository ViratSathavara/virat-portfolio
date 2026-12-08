import { redirect } from "next/navigation";
import { login } from "../actions";
import { Lockup } from "@/components/ui/Logo";
import { adminConfigured, isAdmin } from "@/lib/admin-auth";

const field = "mt-2 w-full rounded-md border border-ink/30 bg-paper px-4 py-3 text-base font-normal";
const errors: Record<string, string> = { invalid: "That email and password do not match.", limit: "Too many attempts. Try again in an hour." };

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (await isAdmin()) redirect("/admin");
  const { error } = await searchParams;
  return (
    <div className="relative grid min-h-screen place-items-center px-5 py-10">
      <div aria-hidden className="grid-paper absolute inset-0" />
      <div className="relative w-full max-w-sm">
        <p className="flex justify-center"><Lockup className="h-11" text="text-2xl" /></p>
        <div className="panel mt-8 border-t-4 !border-t-brand p-6 sm:p-8">
          <h1 className="font-display text-3xl font-bold">Sign in</h1>
          <p className="mt-2 text-soft">Your leads from the contact form.</p>
          {!adminConfigured() ? (
            <p className="mt-6 rounded-md border border-ink/20 bg-paper p-4 text-sm leading-relaxed">
              Admin is switched off. Set <b>ADMIN_EMAIL</b>, <b>ADMIN_PASSWORD</b> (12+ characters) and <b>ADMIN_SECRET</b> (32+ characters), then restart.
            </p>
          ) : (
            <form action={login} className="mt-6 space-y-4">
              <label className="block text-sm font-semibold">Email<input name="email" type="email" required autoComplete="username" className={field} /></label>
              <label className="block text-sm font-semibold">Password<input name="password" type="password" required autoComplete="current-password" className={field} /></label>
              {error && errors[error] && <p role="alert" className="text-sm font-semibold text-red-700">{errors[error]}</p>}
              <button type="submit" className="min-h-12 w-full rounded-md bg-brand px-6 font-semibold text-ink hover:bg-ink hover:text-white">Sign in</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

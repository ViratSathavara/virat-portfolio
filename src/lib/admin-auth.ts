import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/** Single-owner login. Credentials live only in environment variables; the session is a signed, HTTP-only cookie. */
const COOKIE = "vs_admin";
const MAX_AGE = 60 * 60 * 24 * 7;

function config() {
  const { ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_SECRET } = process.env;
  // Weak or missing settings keep the admin closed.
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD || ADMIN_PASSWORD.length < 12 || !ADMIN_SECRET || ADMIN_SECRET.length < 32) return null;
  return { email: ADMIN_EMAIL.toLowerCase(), password: ADMIN_PASSWORD, secret: ADMIN_SECRET };
}

export const adminConfigured = () => config() !== null;

const same = (a: string, b: string) => timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

// The password is part of the key, so changing it signs every session out.
const sign = (c: NonNullable<ReturnType<typeof config>>, expires: number) =>
  createHmac("sha256", `${c.secret}:${c.password}`).update(`${c.email}.${expires}`).digest("base64url");

export function checkCredentials(email: string, password: string) {
  const c = config();
  if (!c) return false;
  const emailOk = same(email.trim().toLowerCase(), c.email);
  const passwordOk = same(password, c.password);
  return emailOk && passwordOk;
}

export async function startSession() {
  const c = config()!;
  const expires = Math.floor(Date.now() / 1000) + MAX_AGE;
  (await cookies()).set(COOKIE, `${expires}.${sign(c, expires)}`, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/admin", maxAge: MAX_AGE });
}

export async function endSession() {
  (await cookies()).set(COOKIE, "", { httpOnly: true, path: "/admin", maxAge: 0 });
}

export async function isAdmin() {
  const value = (await cookies()).get(COOKIE)?.value;
  const c = config();
  if (!value || !c) return false;
  const [expires, signature = ""] = value.split(".");
  return Number(expires) > Date.now() / 1000 && same(signature, sign(c, Number(expires)));
}

/** Call at the top of every admin page and server action. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}

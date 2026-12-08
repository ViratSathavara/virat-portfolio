"use client";

import { usePathname } from "next/navigation";

/** Keeps the public header, footer and above all analytics out of the admin area, where lead details are on screen. */
export function PublicOnly({ children }: { children: React.ReactNode }) {
  return usePathname().startsWith("/admin") ? null : <>{children}</>;
}

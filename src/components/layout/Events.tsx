"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

const rules: [RegExp, string][] = [
  [/Resume\.pdf$/i, "resume_download"],
  [/^https:\/\/wa\.me\//, "whatsapp_click"],
  [/^mailto:/, "email_click"],
  [/^tel:/, "phone_click"],
  [/linkedin\.com/, "linkedin_click"],
  [/github\.com/, "github_click"],
];

/** One click listener for every contact, profile and résumé link on the site. */
export function Events() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const href = (e.target as Element).closest?.("a")?.getAttribute("href");
      const rule = href && rules.find(([pattern]) => pattern.test(href));
      if (rule) track(rule[1], { page: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}

/** case_study_view on load, then one event at each scroll depth. */
export function StudyTracking({ slug }: { slug: string }) {
  useEffect(() => {
    track("case_study_view", { case_study: slug });
    const pending = [50, 90];
    const onScroll = () => {
      const depth = ((window.scrollY + window.innerHeight) / document.documentElement.scrollHeight) * 100;
      while (pending.length && depth >= pending[0]) track("case_study_scroll", { case_study: slug, depth: pending.shift()! });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [slug]);
  return null;
}

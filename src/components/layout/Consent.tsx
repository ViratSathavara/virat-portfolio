"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const GA = process.env.NEXT_PUBLIC_GA_ID?.replace(/[^\w-]/g, "");
const CLARITY = process.env.NEXT_PUBLIC_CLARITY_ID?.replace(/[^\w-]/g, "");

/** Analytics load only after the visitor accepts. Renders nothing when no IDs are configured. */
export function Consent() {
  const [choice, setChoice] = useState<string | null>("pending");
  useEffect(() => {
    try { setChoice(localStorage.getItem("consent")); } catch { setChoice(null); }
  }, []);
  if (!GA && !CLARITY) return null;
  const save = (value: string) => {
    try { localStorage.setItem("consent", value); } catch { /* storage blocked: keep for this visit only */ }
    setChoice(value);
  };

  return (
    <>
      {choice === "yes" && GA && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA}');`}</Script>
        </>
      )}
      {choice === "yes" && CLARITY && (
        <Script id="clarity" strategy="afterInteractive">{`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","${CLARITY}");`}</Script>
      )}
      {choice === null && (
        <div role="region" aria-label="Analytics consent" className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-xl border border-rule bg-card p-5 shadow-xl">
          <p className="text-sm text-soft">May I use analytics cookies to see which pages are useful?</p>
          <div className="mt-4 flex gap-3">
            <button type="button" onClick={() => save("yes")} className="min-h-11 flex-1 sm:flex-none rounded-md bg-brand px-5 text-sm font-semibold text-ink">Accept</button>
            <button type="button" onClick={() => save("no")} className="min-h-11 flex-1 sm:flex-none rounded border border-rule px-5 text-sm font-semibold">Decline</button>
          </div>
        </div>
      )}
    </>
  );
}

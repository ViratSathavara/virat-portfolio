import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Consent } from "@/components/layout/Consent";
import { Events } from "@/components/layout/Events";
import { PublicOnly } from "@/components/layout/PublicOnly";
import { RouteVeil, SmoothScroll, Splash } from "@/components/layout/Motion";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import "@/styles/globals.css";

// "optional": a late web font is not swapped in, so headlines never rewrap and shift the page.
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "optional" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body", display: "optional" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: `${site.statement} ${site.availability}.`,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
  robots: site.allowIndexing ? { index: true, follow: true, "max-image-preview": "large" } : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#EFF1EC" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable} ${mono.variable}`} id="top" data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-paper">Skip to content</a>
        <JsonLd data={siteSchema} />
        <PublicOnly><Splash /><Header /><RouteVeil /><SmoothScroll /></PublicOnly>
        <main id="main">{children}</main>
        <PublicOnly>
          <Footer />
          <Consent />
          <Events />
        </PublicOnly>
      </body>
    </html>
  );
}

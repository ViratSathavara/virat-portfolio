// GA4 and Microsoft Clarity load only after consent, but the policy has to name them.
const analytics = "https://*.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://*.clarity.ms https://c.bing.com";
const isDev = process.env.NODE_ENV === "development";

// 'unsafe-inline' for scripts keeps every page static (a nonce would force rendering on each request).
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} ${analytics}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${analytics}`,
  "font-src 'self'",
  `connect-src 'self' ${analytics}${isDev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

// Every moved URL is defined here, once. statusCode 301 as required (`permanent: true` would send 308).
const moved = {
  "/work": "/case-studies",
  "/work/shiftit-health": "/case-studies/shiftit-health",
  "/work/adtorise-pms": "/case-studies/adtorise-pms",
  "/work/theindia": "/case-studies/theindia",
  "/work/hr-system": "/case-studies/hr-management-system",
  "/work/epimech": "/case-studies/epimech",
  "/work/realterz": "/case-studies/realterz",
  "/work/quick-hub": "/case-studies/quick-hub",
  "/work/asian-ivf": "/case-studies/healthcare-websites",
  "/work/asian-navkar": "/case-studies/healthcare-websites",
  "/work/millenium-ivf": "/case-studies/healthcare-websites",
  "/work/katyayani": "/case-studies/healthcare-websites",
  "/work/zynex": "/case-studies#more-projects",
  "/work/kashmik": "/case-studies#more-projects",
  // the blog was removed
  "/blog": "/services",
  "/blog/website-brief-checklist": "/services/business-websites",
  "/blog/why-websites-feel-slow": "/services/seo-optimization",
};

// Other domains that should land on the canonical host in one hop, if they are attached to this project.
const otherHosts = ["viratsathavara.info", "viratsathavara.in", "www.viratsathavara.in"];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      ...Object.entries(moved).map(([source, destination]) => ({ source, destination, statusCode: 301 })),
      ...otherHosts.map((value) => ({ source: "/:path*", has: [{ type: "host", value }], destination: "https://www.viratsathavara.info/:path*", statusCode: 301 })),
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }, { key: "Cache-Control", value: "no-store" }] },
      { source: "/p/:token", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }, { key: "Referrer-Policy", value: "no-referrer" }] },
    ];
  },
};
export default nextConfig;

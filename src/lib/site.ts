/** Single source of truth for identity and contact details. */
export const site = {
  name: "Virat Sathavara",
  role: "Frontend Engineer",
  tagline: "Frontend Engineer, React and Next.js",
  /** core statement: the base for every bio, meta and schema description */
  statement:
    "Virat Sathavara is a Frontend Engineer from Gujarat, India, building websites and business systems with React, Next.js and TypeScript: public sites, booking flows, dashboards, CRM and ERP portals.",
  availability: "Open to full-time roles and project work",
  years: "2+",
  stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
  /** add your promise, for example "within one working day"; it stays hidden while empty */
  replyTime: "",
  /** change this date when page content changes; it feeds "Last updated", schema and the sitemap */
  updated: "2026-12-08",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.viratsathavara.info").replace(/\/$/, ""),
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "false",
  email: "viratsathavara2510@gmail.com",
  phone: "+91 94290 86515",
  whatsapp: "919429086515",
  location: "Gujarat, India",
  github: "https://github.com/ViratSathavara",
  linkedin: "https://www.linkedin.com/in/virat-sathavara-576109249/",
  photo: "/me/virat-sathavara-office.jpg",
  logo: "/brand/logo-512.png",
  resumePdf: "/Virat-Sathavara-Frontend-Engineer-Resume.pdf",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/contact", label: "Contact" },
] as const;

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));

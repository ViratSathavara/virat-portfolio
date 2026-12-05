/** Single source of truth for identity and contact details. */
export const site = {
  name: "Virat Sathavara",
  role: "Frontend Engineer",
  tagline: "Frontend Engineer for React, Next.js and TypeScript",
  description:
    "Virat Sathavara is a Frontend Engineer from Gujarat, India with 2+ years of experience in React, Next.js and TypeScript. Available for freelance websites and web apps.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.viratsathavara.info").replace(/\/$/, ""),
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "false",
  email: "viratsathavara2510@gmail.com",
  phone: "+91 94290 86515",
  whatsapp: "919429086515",
  location: "Gujarat, India",
  github: "https://github.com/ViratSathavara",
  linkedin: "https://www.linkedin.com/in/virat-sathavara-576109249/",
  photo: "/me/virat-sathavara.jpg",
  logo: "/brand/logo-512.png",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Expertise" },
  { href: "/work", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
] as const;

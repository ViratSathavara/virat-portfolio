import type { Cat } from "./work";

export type Service = {
  slug: string; name: string; seoTitle: string; summary: string; intro: string; forWho: string; includes: string[]; timeline: string;
  /** shows every project tagged with this system type */
  cat?: Cat;
  /** or a hand-picked list when the service is not a system type */
  examples?: string[];
};

export const services: Service[] = [
  { slug: "business-websites", name: "Business Websites", cat: "website", seoTitle: "Freelance Business Website Developer in Gujarat",
    summary: "Fast, responsive websites that explain what you offer and bring enquiries.",
    intro: "I build websites with React and Next.js that load quickly, read clearly on a phone and make the next step obvious.",
    forWho: "Clinics, manufacturers, service companies, consultants and startups.",
    includes: ["Page structure and content guidance", "Custom responsive design", "Next.js or React build", "Contact and WhatsApp flows", "Technical SEO and structured data", "Analytics and handover"],
    timeline: "Typically 2 to 6 weeks" },
  { slug: "booking-systems", name: "Booking and Appointment Flows", cat: "booking", seoTitle: "Booking and Appointment System Developer",
    summary: "Appointment, consultation and service requests that are easy to complete.",
    intro: "I design and build the path from visitor to confirmed request: the right questions, clear validation and a reliable hand-off to your team.",
    forWho: "Hospitals and clinics, home service businesses, travel and shift-based teams.",
    includes: ["Booking journey design", "Date, service and department selection", "Form validation and spam protection", "Email or WhatsApp hand-off", "Admin views where needed", "Conversion tracking"],
    timeline: "Typically 2 to 6 weeks" },
  { slug: "crm-lead-management", name: "CRM and Lead Management", cat: "crm", seoTitle: "CRM and Lead Management Development",
    summary: "Enquiries captured in one place, with a clear view of customers and follow-ups.",
    intro: "I build lead capture and customer workspaces so enquiries do not get lost between forms, chats and spreadsheets.",
    forWho: "Real estate, agencies, manufacturers and sales-led teams.",
    includes: ["Lead capture forms and chat hand-off", "Customer and project records", "Role-based access", "Campaign and messaging features", "API integrations", "Reporting views"],
    timeline: "Typically 4 to 10 weeks" },
  { slug: "erp-hr-systems", name: "ERP, HR and Dashboards", cat: "erp", seoTitle: "Freelance ERP, HR Portal and Dashboard Developer",
    summary: "Internal portals for shifts, attendance, payroll, invoices and reporting.",
    intro: "I build the screens your team works in every day, with the right access for every role and rules that match how you operate.",
    forWho: "Teams managing staff, shifts, attendance, invoices or operations.",
    includes: ["Workflow mapping", "Role-based access", "Tables, filters and dashboards", "Invoices, payslips and exports", "API integration", "Deployment setup"],
    timeline: "Typically 6 to 14 weeks" },
  { slug: "automation-integrations", name: "Automation and Integrations", cat: "automation", seoTitle: "Business Automation and API Integration Developer",
    summary: "Reports, data sync, messaging and AI assistants that remove repetitive work.",
    intro: "I connect the tools you already use and automate the steps people repeat: pulling numbers, building reports, sending follow-ups.",
    forWho: "Agencies and businesses losing hours to copy-paste work.",
    includes: ["Process review", "Third-party API integration", "Scheduled reports", "Real-time and WhatsApp messaging", "AI assistant integration", "Error handling and logs"],
    timeline: "Typically 2 to 8 weeks" },
  { slug: "seo-optimization", name: "SEO and Speed", examples: ["theindia"], seoTitle: "Technical SEO and Speed Optimisation for React and Next.js",
    summary: "Metadata, structured data, crawlable pages and better Core Web Vitals.",
    intro: "I fix the technical foundations of search visibility and speed. No one can guarantee a ranking, but a clean setup removes the obstacles.",
    forWho: "Sites that are live but slow or hard to find.",
    includes: ["Technical audit", "Titles, descriptions and Open Graph", "JSON-LD structured data", "Sitemap, robots and Search Console", "Image and script optimisation", "Before and after report"],
    timeline: "Typically 1 to 3 weeks" },
];

import { categories, bySlug, type Cat } from "./work";

/**
 * Case study facts. The long text for each one is in ./case-studies/<slug>.md.
 * Rules: no invented numbers; private systems show no real data or screens; name an employer or client only with permission.
 * `teamSize`, `duration`, `year` and `metrics` stay hidden until you fill them in.
 */
export type CaseStudy = {
  slug: string; name: string; h1: string; seoTitle: string; description: string; industry: string;
  role: string; context: string; period?: string; teamSize?: string; duration?: string; year?: string; metrics?: string[];
  /** entries in work.ts shown on this page */
  projects: string[];
  service: string;
  /** one line for cards */
  result: string;
  faqs: { q: string; a: string }[];
};

const faq = (role: string, result: string) => [
  { q: "What was Virat's role on this project?", a: role },
  { q: "What was the result?", a: result },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "shiftit-health", name: "SHIFTit Health", h1: "SHIFTit Health: a workforce portal for U.S. healthcare", seoTitle: "SHIFTit Health: Shift Portal | Virat Sathavara",
    description: "How I built dashboards, shift, invoice and messaging modules for a U.S. healthcare workforce portal in Next.js while I was working at Coddit64.",
    industry: "Healthcare workforce (U.S.)", role: "Assistant System Engineer: dashboards and portal modules", context: "Employer: Coddit64", period: "July 2025 – January 2026 (time at Coddit64)",
    projects: ["shiftit-health"], service: "erp-hr-systems",
    result: "Shifts, invoices, messaging and eligibility rules handled in one portal.",
    faqs: faq("I was an Assistant System Engineer at Coddit64. I built responsive dashboards with Next.js and REST APIs, the shift, analytics, invoice and real-time communication modules, and the role-based eligibility and labour law configuration.",
      "Shift management, analytics, invoicing, real-time communication and eligibility rules work together in one web portal. Performance or time-saved figures are not published, because I only share numbers I can back up."),
  },
  {
    slug: "adtorise-pms", name: "Adtorise PMS", h1: "Adtorise PMS: an ad performance platform for marketing agencies", seoTitle: "Adtorise PMS: Ad Reporting Platform | Virat Sathavara",
    description: "How I worked across an ad performance platform that brings Google, Meta and Bing figures, projects, teams and automated reports into one place.",
    industry: "Marketing technology", role: "Developer across the whole platform", context: "Team project, ongoing",
    projects: ["adtorise-pms"], service: "automation-integrations",
    result: "Google, Meta and Bing figures and reports in one dashboard.",
    faqs: faq("I worked across the whole platform: dashboards for ad figures such as revenue, CPA and CTR, report-generation automation, role-based access, REST API integration and CI/CD deployment pipelines.",
      "Agencies can see performance from three ad networks, manage projects and teams, and generate reports in one product instead of assembling them by hand. I have no user or time-saved figures that I can publish."),
  },
  {
    slug: "theindia", name: "TheIndia", h1: "TheIndia: a travel community platform for trips in India", seoTitle: "TheIndia: Travel Platform Design, SEO | Virat Sathavara",
    description: "My ongoing work on TheIndia, an Indian travel platform: a new design theme, new page designs, search engine optimisation and AI trip bot work.",
    industry: "Travel", role: "Design theme, page design, SEO and AI bot", context: "Team project, ongoing",
    projects: ["theindia"], service: "seo-optimization",
    result: "A new design theme, new page designs and SEO work on a live platform.",
    faqs: faq("I work on design modification and a new design theme, new page designs and improvements, search engine optimisation and the AI bot. The platform as a whole is the work of a wider team.",
      "The platform is live with destination discovery, tour packages, travelogues, listings and an AI trip planner, and my work on it continues. No traffic or enquiry figures are published."),
  },
  {
    slug: "hr-management-system", name: "HR management system", h1: "HR management system: attendance to payroll for internal HR", seoTitle: "HR System: Attendance to Payroll | Virat Sathavara",
    description: "An internal HR platform that connects attendance sync, leave rules, monthly payroll, PDF payslips and documents, shown with sample data only.",
    industry: "Human resources", role: "Team project member", context: "Team project, private internal system",
    projects: ["hr-system"], service: "erp-hr-systems",
    result: "Attendance sync and loss-of-pay calculations run automatically.",
    faqs: faq("This was a team project on a private, internal system. I describe what the system does and show no real screens or data. Ask me directly about my own part, and I will answer within what I am allowed to share.",
      "Attendance, leave, payroll and HR records are handled in one system, with attendance synchronisation and loss-of-pay calculations automated. No time-saved or error-rate figures are published."),
  },
  {
    slug: "epimech", name: "Epimech", h1: "Epimech: a website for a locomotive parts manufacturer", seoTitle: "Epimech: Manufacturer Website | Virat Sathavara",
    description: "A client website in Next.js for a manufacturer and exporter of EMD 645 and 710 locomotive engine parts, with catalogue, quotes and languages.",
    industry: "Manufacturing and export", role: "Developer, my client project", context: "Client: Epimech",
    projects: ["epimech"], service: "business-websites",
    result: "A live parts catalogue with quote requests for international buyers.",
    faqs: faq("This was a client project of mine. The website is public at epimech.com, so you can judge the work directly. The company's products, photographs and certifications belong to Epimech.",
      "Buyers can read about foundry and machining capability, browse the parts catalogue, choose a language and send a quote request or WhatsApp message. Enquiry figures belong to the client and are not published."),
  },
  {
    slug: "realterz", name: "Realterz", h1: "Realterz: a property listing website for real estate", seoTitle: "Realterz: Real Estate Website | Virat Sathavara",
    description: "A property website for an Ahmedabad consultancy with sale and rent listings, city and area filters, enquiries and a blog page. I help manage it.",
    industry: "Real estate", role: "Part of the team that manages the website", context: "Team project, ongoing",
    projects: ["realterz"], service: "crm-lead-management",
    result: "Sale and rent listings searchable by city and area, with enquiries.",
    faqs: faq("I am part of the team that manages the website. Listings, content and features are shared work with the team and the business, so I do not present the whole site as mine alone.",
      "Visitors can search sale and rent listings by city and area, read the blog, send an enquiry or submit a property of their own. No lead or traffic figures are published."),
  },
  {
    slug: "quick-hub", name: "Quick Hub", h1: "Quick Hub: a marketing automation platform for small businesses", seoTitle: "Quick Hub: Marketing Automation | Virat Sathavara",
    description: "How I built automation modules with React and NestJS and integrated real-time messaging, WhatsApp support and campaigns while I was at Cloudpeak.",
    industry: "Marketing automation", role: "Software Developer: automation modules and integrations", context: "Employer: Cloudpeak Technologies Pvt. Ltd.", period: "June 2024 – April 2025 (time at Cloudpeak)",
    projects: ["quick-hub"], service: "automation-integrations",
    result: "Campaigns, WhatsApp support and real-time messaging in one workspace.",
    faqs: faq("I was a Software Developer at Cloudpeak Technologies. I developed automation modules with React.js and NestJS, integrated WebSockets, WhatsApp support, campaign management and real-time communication, and improved frontend performance.",
      "Campaigns, customer conversations, real-time messaging and automation workflows sit in one workspace for small teams. I do not have usage or response figures that I am able to publish."),
  },
  {
    slug: "healthcare-websites", name: "Healthcare websites", h1: "Healthcare websites: appointment-led sites for IVF and women's care", seoTitle: "Healthcare Websites for IVF Clinics | Virat Sathavara",
    description: "Four live websites for fertility and women's care providers, delivered as team projects built around treatment pages and simple appointment requests.",
    industry: "Healthcare", role: "Team project member", context: "Team projects, ongoing",
    projects: ["asian-ivf", "asian-navkar", "millenium-ivf", "katyayani"], service: "booking-systems",
    result: "Four live clinic sites where patients can request an appointment.",
    faqs: faq("These four sites were team projects, so I do not claim sole authorship of any of them. I show them together because they share one patient journey, from treatment information to an appointment request.",
      "Asian IVF, Asian Navkar, Millenium IVF and Katyayani Hospital each have a live site that explains services and accepts appointment or consultation requests. Booking figures belong to the providers and are not published."),
  },
];

/** projects without a full page, listed on the index */
export const moreProjects = ["zynex", "kashmik"];

export const featuredStudies = ["theindia", "adtorise-pms", "shiftit-health", "epimech"];

export const studyBySlug = (slug: string) => caseStudies.find((c) => c.slug === slug);
export const studyHref = (projectSlug: string) => {
  const study = caseStudies.find((c) => c.projects.includes(projectSlug));
  return study ? `/case-studies/${study.slug}` : "/case-studies#more-projects";
};
export const studyCats = (study: CaseStudy): Cat[] => categories.map((c) => c.id).filter((id) => study.projects.some((p) => bySlug(p)!.uses[id]));
export const studyStack = (study: CaseStudy) => [...new Set(study.projects.flatMap((p) => bySlug(p)!.stack))];

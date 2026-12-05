/**
 * Real projects only. Rules for editing:
 * - `features` describes what the product does (only what is publicly visible, or what you know first hand).
 * - `contribution` lists your own work. Add a line only if you actually did it.
 * - Private systems get a `mock` illustration with sample data, never a screenshot of real data.
 */
export const categories = [
  { id: "website", label: "Websites", singular: "Website", short: "Web", color: "#C2410C", blurb: "Public sites built to be found, read and acted on." },
  { id: "booking", label: "Booking systems", singular: "Booking", short: "Book", color: "#0B7A58", blurb: "Appointment, consultation and service requests." },
  { id: "crm", label: "CRM and leads", singular: "CRM", short: "CRM", color: "#B0185A", blurb: "Capturing enquiries and managing customer communication." },
  { id: "erp", label: "ERP and HR", singular: "ERP", short: "ERP", color: "#6B2FD6", blurb: "Internal systems for staff, shifts, payroll and invoices." },
  { id: "automation", label: "Automation and AI", singular: "Automation", short: "Auto", color: "#8A6200", blurb: "Repetitive work handled by software: reports, sync, messaging and AI." },
] as const;

export type Cat = (typeof categories)[number]["id"];

export type Work = {
  slug: string;
  name: string;
  title: string;
  sector: string;
  /** shown as the project's context, for example "Team project" or "Client project" */
  origin: string;
  ongoing?: boolean;
  summary: string;
  features: string[];
  contribution?: string[];
  /** how each system type shows up in this project */
  uses: Partial<Record<Cat, string>>;
  stack: string[];
  image?: string;
  mobile?: string;
  mock?: "health" | "campaign" | "hr";
  live?: string;
};

const shot = (name: string) => ({ image: `/projects/${name}.jpg`, mobile: `/projects/${name}-m.jpg` });

export const work: Work[] = [
  {
    slug: "theindia", name: "TheIndia", title: "TheIndia travel community platform", sector: "Travel", origin: "Team project", ongoing: true,
    summary: "Indian travel platform with places to visit, tour packages, travelogues, business listings and an AI trip planner.",
    features: ["Destination discovery by city, state, mood and season", "Tour packages with enquiry and WhatsApp contact", "Travelogues, blog and user-added places", "Business and tour operator listings", "Plan with AI trip assistant"],
    contribution: ["Design modification and a new design theme", "New page designs and ongoing improvements", "SEO work", "AI bot work"],
    uses: {
      website: "Content-heavy public platform: destinations, packages and stories, redesigned with a new theme and SEO work.",
      booking: "Visitors browse tour packages and send booking enquiries.",
      automation: "An AI bot helps visitors plan a trip.",
    },
    stack: ["Next.js", "React", "JSON-LD"], ...shot("theindia"), live: "https://www.theindia.co.in/",
  },
  {
    slug: "adtorise-pms", name: "Adtorise PMS", title: "Adtorise PMS ad performance platform", sector: "Marketing technology", origin: "Team project", ongoing: true,
    summary: "Platform for agencies to bring Google, Meta and Bing ad performance, projects, teams and reports into one place.",
    features: ["Google, Meta and Bing ad account connections", "Revenue, CPA, CTR and conversion figures in unified dashboards", "Projects, clients and team management", "Role-based access", "Report generation and alerts"],
    contribution: ["Worked across the whole platform", "Dashboards for ad-platform figures such as revenue, CPA and CTR", "Report-generation automation", "Role-based access, REST API integration and deployment pipelines"],
    uses: {
      automation: "Ad figures are pulled from connected platforms and turned into reports without manual spreadsheets.",
      crm: "Agencies organise clients, projects and the team members working on each.",
      website: "A public product page explains features, steps and plans.",
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "REST APIs", "CI/CD"], ...shot("adtorise-pms"), live: "https://pms.adtorise.com/",
  },
  {
    slug: "shiftit-health", name: "SHIFTit Health", title: "SHIFTit Health admin and company portal", sector: "Healthcare workforce", origin: "Built at Coddit64",
    summary: "Web portal for a U.S. healthcare workforce platform that manages hospital shifts, workers and compliance.",
    features: ["Management dashboards for administrators and companies", "Shift creation and management", "Analytics and invoice management", "Real-time communication", "Role-based shift eligibility and labour law configuration"],
    contribution: ["Developed and optimised responsive dashboards with Next.js and REST APIs", "Built shift management, analytics, invoice and real-time communication modules", "Implemented role-based shift eligibility and labour law configurations"],
    uses: {
      erp: "Shifts, workers, invoices and compliance rules are run from one portal.",
      booking: "Hospital shifts are matched to eligible workers by role and labour rules.",
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "REST APIs", "MUI"], mock: "health",
  },
  {
    slug: "epimech", name: "Epimech", title: "Epimech locomotive parts manufacturer website", sector: "Manufacturing and export", origin: "Client project",
    summary: "Website for a manufacturer and exporter of parts for EMD 645 and 710 locomotive engines.",
    features: ["Product pages and parts catalogue", "Foundry and machining capability pages", "Request a quote and WhatsApp contact", "Language selector for international buyers", "Light and dark mode"],
    uses: {
      website: "Presents the company, foundry capability and parts catalogue to buyers in several countries.",
      crm: "Quote requests and WhatsApp turn catalogue visitors into sales enquiries.",
    },
    stack: ["Next.js", "JSON-LD", "Google Analytics"], ...shot("epimech"), live: "https://epimech.com/",
  },
  {
    slug: "quick-hub", name: "Quick Hub", title: "Quick Hub marketing automation platform", sector: "Marketing automation", origin: "Built at Cloudpeak Technologies",
    summary: "Platform that helps small businesses run campaigns, talk to customers and automate everyday workflows.",
    features: ["Campaign management", "Customer communication including WhatsApp support", "Real-time messaging over WebSockets", "Business automation workflows"],
    contribution: ["Developed business automation modules with React.js and NestJS", "Integrated WebSockets, WhatsApp support, campaign management and real-time communication", "Improved the responsive UI and frontend performance"],
    uses: {
      automation: "Workflows and campaigns run follow-ups that a small team would otherwise do by hand.",
      crm: "Customer conversations and campaigns are managed from one workspace.",
    },
    stack: ["React.js", "NestJS", "GraphQL", "WebSockets", "Tailwind CSS", "Node.js", "Express.js"], mock: "campaign",
  },
  {
    slug: "realterz", name: "Realterz", title: "Realterz real estate website", sector: "Real estate", origin: "Team project", ongoing: true,
    summary: "Property website for an Ahmedabad real estate consultancy with sale and rent listings.",
    features: ["Residential and commercial listings", "Search and filters by city and area", "Rental listings", "List your property flow", "Enquiry form and blog"],
    contribution: ["Part of the team that manages the website"],
    uses: {
      website: "Searchable property listings with city and area pages and a blog.",
      crm: "Buyer, tenant and owner enquiries are captured from property pages and the contact form.",
    },
    stack: ["Next.js", "WordPress", "Google Analytics"], ...shot("realterz"), live: "https://realterz.com/",
  },
  {
    slug: "hr-system", name: "HR management system", title: "HR management system: attendance to payroll", sector: "Human resources", origin: "Team project", ongoing: true,
    summary: "Internal HR platform covering attendance, leave, payroll and employee documents.",
    features: ["Attendance synchronisation from a time-tracking tool", "Leave balances and policy rules", "Monthly payroll and PDF payslips", "Policies, document vault and onboarding records"],
    uses: {
      erp: "One internal system for attendance, leave, payroll and HR records.",
      automation: "Attendance sync and loss-of-pay calculations run automatically.",
    },
    stack: [], mock: "hr",
  },
  {
    slug: "zynex", name: "ZyNex", title: "ZyNex plumbing and HVAC website", sector: "Home services, USA", origin: "Team project", ongoing: true,
    summary: "Website for a family-owned plumbing and HVAC company in Pennsylvania, built around calls and service bookings.",
    features: ["Service pages for plumbing, heating and cooling", "Service area pages", "Book Service and click to call", "Chat widget and blog"],
    uses: {
      website: "Service and location pages aimed at local search.",
      booking: "Visitors request a service visit or call directly in an emergency.",
      crm: "A chat widget collects a name and number for follow-up.",
    },
    stack: ["Next.js", "JSON-LD", "Google Analytics"], ...shot("zynex"), live: "https://zynexplumbinghvac.com/",
  },
  {
    slug: "katyayani", name: "Katyayani Hospital", title: "Katyayani IVF and fertility hospital website", sector: "Healthcare", origin: "Team project", ongoing: true,
    summary: "Website for an IVF and fertility hospital in Ayodhya with treatment pages and appointment requests.",
    features: ["Treatment and doctor pages", "Appointment request form", "WhatsApp and call buttons", "Gallery and health blog"],
    uses: {
      website: "Explains treatments and the patient journey in plain language.",
      booking: "Patients request an appointment with a preferred date and treatment.",
    },
    stack: ["Next.js", "WordPress"], ...shot("katyayani"), live: "https://katyayanihospital.in/",
  },
  {
    slug: "asian-ivf", name: "Asian IVF", title: "Asian IVF fertility centre website", sector: "Healthcare", origin: "Team project", ongoing: true,
    summary: "Website for a fertility centre in Indore with treatment information, fertility tools and consultation booking.",
    features: ["Treatment and specialist pages", "Consultation request with preferred date", "Fertility tools and patient awareness pages", "WhatsApp contact"],
    uses: {
      website: "A large set of treatment and patient education pages.",
      booking: "Consultations are requested with a preferred appointment date.",
    },
    stack: ["Next.js", "JSON-LD", "Google Analytics"], ...shot("asian-ivf"), live: "https://www.asianinfertility.com/",
  },
  {
    slug: "asian-navkar", name: "Asian Navkar", title: "Asian Navkar women and child hospital website", sector: "Healthcare", origin: "Team project", ongoing: true,
    summary: "Website for a women and child care hospital in Indore covering maternity, fertility and paediatrics.",
    features: ["Department, doctor and package pages", "Consultation request by department", "Blog, gallery and events", "WhatsApp and emergency contact"],
    uses: {
      website: "Departments, doctors and packages organised for quick finding.",
      booking: "Patients request a consultation and choose a department or treatment.",
    },
    stack: ["Next.js", "JSON-LD", "Google Analytics"], ...shot("asian-navkar"), live: "https://www.asiannavkarhospital.com/",
  },
  {
    slug: "millenium-ivf", name: "Millenium IVF", title: "Millenium IVF clinic website", sector: "Healthcare", origin: "Team project", ongoing: true,
    summary: "Focused website for an IVF clinic with services, founder story and consultation booking.",
    features: ["Services and conditions treated", "Why choose us and founder sections", "Book Consultation and WhatsApp appointment"],
    uses: {
      website: "A compact, single-journey clinic site.",
      booking: "Consultation and WhatsApp appointment buttons throughout the page.",
    },
    stack: ["React", "JSON-LD", "Google Analytics"], ...shot("millenium"), live: "https://www.milleniumivf.com/",
  },
  {
    slug: "kashmik", name: "Kashmik Formulation", title: "Kashmik Formulation pharma manufacturer website", sector: "Pharmaceutical manufacturing", origin: "Team project", ongoing: true,
    summary: "Website for a contract pharmaceutical manufacturer with product ranges and quote requests.",
    features: ["Contract, third-party and PCD manufacturing pages", "Domestic and international product ranges", "Get a Quote and WhatsApp contact", "Blog, reviews and careers"],
    uses: {
      website: "Service, product and certification pages for business buyers.",
      crm: "Quote requests bring manufacturing enquiries to the sales team.",
    },
    stack: ["JSON-LD", "Google Analytics"], ...shot("kashmik"), live: "http://kashmikformulation.com/",
  },
];

export const bySlug = (slug: string) => work.find((w) => w.slug === slug);
export const inCategory = (cat: Cat) => work.filter((w) => w.uses[cat]);
export const featured = ["theindia", "adtorise-pms", "shiftit-health", "epimech"];

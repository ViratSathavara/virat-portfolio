export type Service = {
  slug: string; name: string; seoTitle: string; description: string; serviceType: string; summary: string; intro: string; timeline: string;
  /** one line used to compare the services on the index page */
  choose: string;
  /** case study slugs linked from the page */
  studies: string[];
  /** answers to: what is included, how long, what is needed to start */
  faqs: [string, string, string];
};

export const serviceQuestions = (name: string) => [`What is included in ${name}?`, "How long does it take?", "What do you need from me to start?"];

export const services: Service[] = [
  {
    slug: "business-websites",
    name: "Business Websites",
    seoTitle: "Business Website Development in Next.js | Virat Sathavara",
    description: "Fast, responsive business websites in Next.js and React for teams and clients in India: clear pages, enquiry flows, technical SEO and handover.",
    serviceType: "Business website development",
    summary: "Fast, responsive websites that explain what you offer and bring enquiries.",
    intro: "I build websites with React and Next.js that load quickly, read clearly on a phone and make the next step obvious.",
    timeline: "Typically 2 to 6 weeks",
    choose: "Choose this when people need to understand what you do and get in touch.",
    studies: ["epimech", "realterz", "healthcare-websites", "theindia"],
    faqs: ["Page structure and content guidance, a custom responsive design, a Next.js or React build, contact and WhatsApp flows, technical SEO with structured data, and analytics with handover. Anything outside that list is named in the written scope before work starts.", "Typically 2 to 6 weeks. The biggest variables are the number of page types and how quickly content and feedback arrive. I give you a staged plan with the scope, so you can see what happens in each week.", "One main goal for the site, a list of pages or services, your logo and any photographs you own, one person who approves work, and a budget range. Rough notes are fine; we turn them into a scope together."],
  },
  {
    slug: "booking-systems",
    name: "Booking and Appointment Flows",
    seoTitle: "Booking System Development in India | Virat Sathavara",
    description: "Booking, appointment and consultation request flows for clinics and service businesses in India, with validation, spam protection and hand-off.",
    serviceType: "Booking system development",
    summary: "Appointment, consultation and service requests that are easy to complete.",
    intro: "I design and build the path from visitor to confirmed request: the right questions, clear validation and a reliable hand-off to your team.",
    timeline: "Typically 2 to 6 weeks",
    choose: "Choose this when the enquiry is really a request for a time or a visit.",
    studies: ["healthcare-websites", "shiftit-health", "theindia"],
    faqs: ["Design of the booking journey, date, service and department selection, validation and spam protection, hand-off by email or WhatsApp, admin views where needed, and conversion tracking that does not record what people type.", "Typically 2 to 6 weeks. A request form with hand-off sits at the shorter end. Live availability, several staff or locations, and cancellation rules move it toward the longer end.", "Your services and how long they take, who handles requests, your working hours, what happens when someone cancels, and where requests should arrive. If a calendar already exists, access details to check what it allows."],
  },
  {
    slug: "crm-lead-management",
    name: "CRM and Lead Management",
    seoTitle: "CRM and Lead Management Development | Virat Sathavara",
    description: "CRM and lead management development for small businesses in India: enquiry capture, customer records, role-based access, messaging and reports.",
    serviceType: "CRM development",
    summary: "Enquiries captured in one place, with a clear view of customers and follow-ups.",
    intro: "I build lead capture and customer workspaces so enquiries do not get lost between forms, chats and spreadsheets.",
    timeline: "Typically 4 to 10 weeks",
    choose: "Choose this when enquiries get lost or nobody knows who is following up.",
    studies: ["adtorise-pms", "quick-hub", "realterz", "epimech"],
    faqs: ["Lead capture forms and chat hand-off, customer and project records, role-based access, campaign and messaging features where customers have agreed to them, API integrations and reporting views.", "Typically 4 to 10 weeks. A first version that captures enquiries, assigns owners and shows next actions is quicker. Integrations, campaigns and detailed roles add time and are planned as later stages.", "Where enquiries arrive today, the stages you use between first contact and a sale, who needs to see what, and a sample of your current spreadsheet with personal details removed."],
  },
  {
    slug: "erp-hr-systems",
    name: "ERP, HR and Dashboards",
    seoTitle: "ERP, HR and Dashboard Development | Virat Sathavara",
    description: "ERP, HR portal and dashboard development in India with React and Next.js: shifts, attendance, payroll, invoices, role-based access and reports.",
    serviceType: "ERP, HR portal and dashboard development",
    summary: "Internal portals for shifts, attendance, payroll, invoices and reporting.",
    intro: "I build the screens your team works in every day, with the right access for every role and rules that match how you operate.",
    timeline: "Typically 6 to 14 weeks",
    choose: "Choose this when your own staff need a system to run daily operations.",
    studies: ["shiftit-health", "hr-management-system", "adtorise-pms"],
    faqs: ["Workflow mapping, role-based access, tables, filters and dashboards, generated documents such as invoices and payslips, exports, API integration and deployment setup.", "Typically 6 to 14 weeks for a defined set of workflows. I build one workflow at a time, so the first useful screens arrive well before the end of the project.", "The workflow you want first, who takes part in it, the rules that apply, examples of the documents you produce today with sensitive details removed, and the systems it must connect to."],
  },
  {
    slug: "automation-integrations",
    name: "Automation and Integrations",
    seoTitle: "Automation and API Integration | Virat Sathavara",
    description: "Business automation and API integration for teams and clients across India: scheduled reports, data sync, WhatsApp messaging and AI assistants.",
    serviceType: "Business automation and API integration",
    summary: "Reports, data sync, messaging and AI assistants that remove repetitive work.",
    intro: "I connect the tools you already use and automate the steps people repeat: pulling numbers, building reports, sending follow-ups.",
    timeline: "Typically 2 to 8 weeks",
    choose: "Choose this when people repeat the same copy, report or follow-up by hand.",
    studies: ["quick-hub", "adtorise-pms", "hr-management-system", "theindia"],
    faqs: ["A review of the process, integration with third-party APIs, scheduled reports, real-time and WhatsApp messaging, AI assistant integration, and error handling with logs so failures are visible.", "Typically 2 to 8 weeks. It depends mostly on what the other tools' interfaces allow, which I check before committing to a date. One report or sync is quicker than a chain of several.", "A walk-through of the task as done today, the names of the tools involved, test access where possible, and an example of the output you expect. We agree who is told when a run fails."],
  },
  {
    slug: "seo-optimization",
    name: "SEO and Speed",
    seoTitle: "Technical SEO and Speed for Next.js | Virat Sathavara",
    description: "Technical SEO and speed fixes for React and Next.js sites in India: audit, metadata, structured data, sitemap, Core Web Vitals and a report.",
    serviceType: "Technical SEO and performance optimisation",
    summary: "Metadata, structured data, crawlable pages and better Core Web Vitals.",
    intro: "I fix the technical foundations of search visibility and speed. No one can guarantee a ranking, but a clean setup removes the obstacles.",
    timeline: "Typically 1 to 3 weeks",
    choose: "Choose this when your site is live but slow or hard to find.",
    studies: ["theindia", "epimech", "healthcare-websites"],
    faqs: ["A technical audit, titles, descriptions and Open Graph previews, JSON-LD structured data, sitemap, robots and Search Console setup, image and script optimisation, and a before and after report.", "Typically 1 to 3 weeks for the work itself. Search engines then need time to recrawl, so the effect on search visibility appears over the following weeks and cannot be promised.", "The site address, access to the code or content system, Search Console and analytics access if you have them, and the pages or searches that matter most to you."],
  },
];

import { site } from "@/lib/site";
import { industries } from "./profile";

export const homeFaqs = [
  { q: "Who is Virat Sathavara?", a: "Virat Sathavara is a Frontend Engineer from Gujarat, India with 2+ years of experience in React, Next.js and TypeScript. He has built a healthcare workforce portal, marketing and advertising platforms, and websites for businesses across several industries." },
  { q: "What does Virat build?", a: "I build public websites, booking and appointment flows, dashboards, CRM and ERP portals, HR screens and the automation behind them. The usual stack is React, Next.js and TypeScript with Tailwind CSS, connected to REST APIs or a Node.js backend." },
  { q: "Is Virat open to full-time roles?", a: "Yes. I am open to full-time roles. Send the company name, the position and what the team is building through the contact form, or download my résumé first to check my experience, skills and education against what your team needs." },
  { q: "Are you open to new projects and roles?", a: "Yes, both. For a project, send a short description of what you need and I will reply with questions about scope and timeline. For a role, tell me about the position and team, and I will answer with relevant work." },
  { q: "How is a project priced?", a: "After a short call I send a written scope with a quote and milestones. The price depends on the pages, features and integrations involved, so I do not publish a single rate. You see what is included and what is not before agreeing." },
  { q: "Can you work remotely?", a: "Yes. I am based in Gujarat, India and work with teams and clients remotely. I share preview links as the work progresses, so you can review it on your own devices and give feedback on the real thing rather than on static pictures." },
  { q: "Can you improve a site we already have?", a: "Yes. I start with an audit of speed, structure, search basics and the main user journeys, then suggest either targeted fixes or a rebuild. You get the findings and the expected effort for each option before deciding which way to go." },
  { q: "Which technologies do you use?", a: "Day to day: React, Next.js, TypeScript, Tailwind CSS and REST APIs. I have also worked with NestJS, Node.js, Express.js, GraphQL, WebSockets, Material UI, MongoDB, Firebase and SQL, plus Git and CI/CD pipelines for releases." },
];

export const aboutFaqs = [
  { q: "How many years of experience do you have?", a: `I have ${site.years} years of experience in React, Next.js and TypeScript, including a software developer role at Cloudpeak Technologies, an assistant system engineer role at Coddit64 and two development internships during my engineering degree.` },
  { q: "Which industries have you worked in?", a: `My projects span ${industries.slice(0, -1).join(", ")} and ${industries.at(-1)}. The work ranges from public websites to private portals, and the case studies show which parts I worked on in each.` },
  { q: "Which stack do you use day to day?", a: "React, Next.js and TypeScript on the frontend, with Tailwind CSS or Material UI for styling and REST APIs for data. On the backend I have used NestJS, Node.js and Express.js, and I use Git with CI/CD pipelines to release." },
  { q: "Where are you based and do you work remotely?", a: "I am based in Gujarat, India. I work remotely with teams and clients, sharing preview links as work progresses, and I speak English, Hindi and Gujarati. For on-site or hybrid roles, ask me and we can discuss the location." },
];

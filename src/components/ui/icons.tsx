import type { ComponentType, SVGProps } from "react";
import { Braces, CalendarCheck, Cloud, Database, Gauge, Globe, LayoutDashboard, Plug, Radio, Smartphone, Users, Workflow } from "lucide-react";
import { FaCss3Alt, FaHtml5, FaLinkedinIn } from "react-icons/fa6";
import {
  SiBootstrap, SiCpanel, SiExpress, SiFigma, SiFirebase, SiGit, SiGithub, SiGitlab, SiGoogleanalytics, SiGraphql, SiHostinger,
  SiJavascript, SiJsonwebtokens, SiMongodb, SiMui, SiNestjs, SiNetlify, SiNextdotjs, SiNodedotjs, SiReact, SiRedux, SiRender,
  SiTailwindcss, SiTypescript, SiWhatsapp, SiWordpress,
} from "react-icons/si";
import type { Cat } from "@/content/work";

export type Icon = ComponentType<SVGProps<SVGSVGElement>>;

/** A brand logo is used only for the real product. General ideas (SQL, CI/CD…) get a neutral line icon. */
const tech: Record<string, [Icon, string?]> = {
  React: [SiReact, "#149ECA"], "React.js": [SiReact, "#149ECA"], "Next.js": [SiNextdotjs], TypeScript: [SiTypescript, "#3178C6"],
  "JavaScript (ES6+)": [SiJavascript, "#D9B800"], Redux: [SiRedux, "#764ABC"], GraphQL: [SiGraphql, "#E10098"],
  "JWT auth": [SiJsonwebtokens], HTML5: [FaHtml5, "#E34F26"], CSS3: [FaCss3Alt, "#1572B6"],
  "Node.js": [SiNodedotjs, "#5FA04E"], "Express.js": [SiExpress], NestJS: [SiNestjs, "#E0234E"], MongoDB: [SiMongodb, "#47A248"],
  Firebase: [SiFirebase, "#DD2C00"], WordPress: [SiWordpress, "#21759B"], "Google Analytics": [SiGoogleanalytics, "#E37400"],
  Git: [SiGit, "#F05032"], GitHub: [SiGithub], GitLab: [SiGitlab, "#FC6D26"], cPanel: [SiCpanel, "#FF6C2C"],
  Hostinger: [SiHostinger, "#673DE6"], Netlify: [SiNetlify, "#00A99D"], Render: [SiRender],
  "Tailwind CSS": [SiTailwindcss, "#0EA5C6"], "Material UI": [SiMui, "#007FFF"], MUI: [SiMui, "#007FFF"],
  Bootstrap: [SiBootstrap, "#7952B3"], Figma: [SiFigma, "#F24E1E"],
  "REST APIs": [Plug], SQL: [Database], "CI/CD": [Workflow], "CI/CD pipelines": [Workflow], CloudJiffy: [Cloud],
  WebSockets: [Radio], "JSON-LD": [Braces], "Responsive design": [Smartphone],
};

export function TechList({ items, className = "" }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((name) => {
        const [Logo, color] = tech[name] ?? [Braces];
        return (
          <li key={name} className="inline-flex items-center gap-2 rounded-md border border-rule bg-card px-2.5 py-1.5 text-sm font-medium text-ink">
            <Logo aria-hidden className="h-4 w-4 shrink-0" style={{ color }} />{name}
          </li>
        );
      })}
    </ul>
  );
}

export const catIcons: Record<Cat, Icon> = { website: Globe, booking: CalendarCheck, crm: Users, erp: LayoutDashboard, automation: Workflow };

export const serviceIcons: Record<string, Icon> = {
  "business-websites": Globe, "booking-systems": CalendarCheck, "crm-lead-management": Users,
  "erp-hr-systems": LayoutDashboard, "automation-integrations": Workflow, "seo-optimization": Gauge,
};

export const brands = {
  GitHub: { Icon: SiGithub as Icon, color: "#181717", title: "Virat Sathavara on GitHub" },
  LinkedIn: { Icon: FaLinkedinIn as Icon, color: "#0A66C2", title: "Virat Sathavara on LinkedIn" },
  WhatsApp: { Icon: SiWhatsapp as Icon, color: "#1FAF54", title: "Message Virat Sathavara on WhatsApp" },
};

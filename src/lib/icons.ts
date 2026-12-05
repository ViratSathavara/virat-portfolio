import { FaCss3Alt, FaHtml5 } from "react-icons/fa6";
import { SiBootstrap, SiExpress, SiFigma, SiFirebase, SiGit, SiGithub, SiGitlab, SiGraphql, SiJavascript, SiMongodb, SiMui, SiNestjs, SiNextdotjs, SiNodedotjs, SiReact, SiRedux, SiTailwindcss, SiTypescript } from "react-icons/si";

export const tech = {
  React: { Icon: SiReact, color: "#61DAFB" }, "Next.js": { Icon: SiNextdotjs, color: "#FFFFFF" },
  TypeScript: { Icon: SiTypescript, color: "#3B8EEA" }, JavaScript: { Icon: SiJavascript, color: "#F7DF1E" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#22D3EE" }, "Node.js": { Icon: SiNodedotjs, color: "#6CC24A" },
  MongoDB: { Icon: SiMongodb, color: "#4DB33D" }, Redux: { Icon: SiRedux, color: "#9B6FD6" },
  GraphQL: { Icon: SiGraphql, color: "#F25DBB" }, NestJS: { Icon: SiNestjs, color: "#EA2845" },
  Express: { Icon: SiExpress, color: "#FFFFFF" }, Firebase: { Icon: SiFirebase, color: "#FFCA28" },
  "Material UI": { Icon: SiMui, color: "#3399FF" }, Bootstrap: { Icon: SiBootstrap, color: "#9B6FD6" },
  HTML5: { Icon: FaHtml5, color: "#E86228" }, CSS3: { Icon: FaCss3Alt, color: "#3C99DC" },
  Git: { Icon: SiGit, color: "#F05032" }, GitHub: { Icon: SiGithub, color: "#FFFFFF" },
  GitLab: { Icon: SiGitlab, color: "#FC6D26" }, Figma: { Icon: SiFigma, color: "#F24E1E" },
} as const;

export type Tech = keyof typeof tech;

import { DiMsqlServer } from "react-icons/di";
import {
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
  SiFlutter,
  SiDart,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import type { TechStackItem } from "../types/portfolio";

export const techStackData: TechStackItem[] = [
  { name: "React", color: "#61DAFB", icon: SiReact },
  { name: "TypeScript", color: "#3178C6", icon: SiTypescript },
  { name: "JavaScript", color: "#F7DF1E", icon: SiJavascript },
  { name: "HTML5", color: "#E34F26", icon: SiHtml5 },
  { name: "Tailwind CSS", color: "#06B6D4", icon: SiTailwindcss },
  { name: "Git", color: "#F05032", icon: SiGit },
  { name: "GitHub", color: "#FFFFFF", icon: SiGithub },
  { name: "VS Code", color: "#007ACC", icon: VscVscode },
  { name: "Figma", color: "#F24E1E", icon: SiFigma },
  { name: "Redux", color: "#764ABC", icon: SiRedux },
  { name: "Next.js", color: "#FFFFFF", icon: SiNextdotjs },
  { name: "Node.js", color: "#339933", icon: SiNodedotjs },
  { name: "MongoDB", color: "#47A248", icon: SiMongodb },
  { name: "SQL Server", color: "#CC2927", icon: DiMsqlServer },
  { name: "Flutter", color: "#02569B", icon: SiFlutter },
  { name: "Dart", color: "#0175C2", icon: SiDart },
];

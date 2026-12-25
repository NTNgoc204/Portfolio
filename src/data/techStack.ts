import { ChartSpline } from "lucide-react";
import { DiMsqlServer } from "react-icons/di";
import {
  SiCss,
  SiFigma,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiHtml5,
  SiJavascript,
  SiJira,
  SiMaplibre,
  SiMaptiler,
  SiMongodb,
  SiNodedotjs,
  SiReact,
  SiRedux,
  SiReduxsaga,
  SiTailwindcss,
  SiTypescript,
  SiVitest,
} from "react-icons/si";
import type { TechStackGroup } from "../types/portfolio";

export const techStackData: TechStackGroup[] = [
  {
    title: "Languages",
    items: [
      { name: "TypeScript", color: "#3178C6", icon: SiTypescript },
      { name: "JavaScript", color: "#C9A400", icon: SiJavascript },
      { name: "HTML", color: "#E34F26", icon: SiHtml5 },
      { name: "CSS", color: "#663399", icon: SiCss },
    ],
  },
  {
    title: "Front-end",
    items: [
      { name: "React", color: "#0B8FB3", icon: SiReact },
      { name: "Redux Toolkit", color: "#764ABC", icon: SiRedux },
      { name: "Redux-Saga", color: "#5A9A3C", icon: SiReduxsaga },
      { name: "Tailwind CSS", color: "#0891B2", icon: SiTailwindcss },
    ],
  },
  {
    title: "Maps and charts",
    items: [
      { name: "MapLibre GL", color: "#295DAA", icon: SiMaplibre },
      { name: "MapTiler", color: "#323357", icon: SiMaptiler },
      { name: "Recharts", color: "#0F8A7E", icon: ChartSpline },
    ],
  },
  {
    title: "Back-end (basic)",
    items: [
      { name: "Node.js", color: "#3C873A", icon: SiNodedotjs },
      { name: "SQL Server", color: "#CC2927", icon: DiMsqlServer },
      { name: "MongoDB", color: "#3B9A3E", icon: SiMongodb },
    ],
  },
  {
    title: "Testing and tools",
    items: [
      { name: "Vitest", color: "#5F8A10", icon: SiVitest },
      { name: "GitHub Actions", color: "#2088FF", icon: SiGithubactions },
      { name: "Git", color: "#F05032", icon: SiGit },
      { name: "GitHub", color: "#181717", icon: SiGithub },
      { name: "Figma", color: "#F24E1E", icon: SiFigma },
      { name: "Jira", color: "#0052CC", icon: SiJira },
    ],
  },
];

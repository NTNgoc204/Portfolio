import { BriefcaseBusiness, GraduationCap, Rocket } from "lucide-react";
import type { TimelineItem } from "../types/portfolio";

export const timelineData: TimelineItem[] = [
  {
    year: "2022 - Present",
    title: "Software Engineering Student",
    organization: "FPT University",
    description:
      "Currently studying Software Engineering with focus on front-end development and modern web application practices.",
    icon: GraduationCap,
  },
  {
    year: "2026 - Present",
    title: "Lead Frontend Developer (AI Career Guidance)",
    organization: "EXE202 Project | FPT University",
    description:
      "Developing the AI Career Guidance Platform using React, Redux Toolkit/Saga, and SignalR, while coordinating data schemas for the companion mobile app.",
    icon: Rocket,
  },
  {
    year: "Spring 2026",
    title: "Frontend Developer (Franchise Store & Data Labeling)",
    organization: "FPT University Projects",
    description:
      "Built an ERP system and an AI Data Labeling app featuring advanced Fabric.js canvas tools, role-based access control, and dynamic Excel/PDF reporting.",
    icon: BriefcaseBusiness,
  },
  {
    year: "Fall 2025",
    title: "Front-end Developer (OJT Intern)",
    organization: "FPT Software Academy",
    description:
      "Completed OJT internship, developing a Laboratory Management System using React, Ant Design, and Redux Saga under Agile/Scrum with Jira.",
    icon: BriefcaseBusiness,
  },
  {
    year: "2024 - 2025",
    title: "Started Web & React Development",
    organization: "FPT University",
    description:
      "Initiated web development journey learning HTML, CSS, JavaScript (WED201c) and advanced to React single-page applications (FER202).",
    icon: GraduationCap,
  },
];

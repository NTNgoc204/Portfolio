import { BookOpen, BriefcaseBusiness, Code, Compass, GraduationCap, MapPinned, SquareDashedMousePointer } from "lucide-react";
import type { TimelineItem } from "../types/portfolio";

export const timelineData: TimelineItem[] = [
  {
    year: "2022 - 2027",
    title: "Software Engineering",
    organization: "FPT University HCM",
    description: "Passed the capstone defense in December 2026.",
    icon: BookOpen,
  },
  {
    year: "2024 - 2025",
    title: "Started Web & React Development",
    organization: "FPT University",
    description:
      "Learned HTML, CSS and JavaScript (WED201c), then moved on to React single-page applications (FER202).",
    icon: Code,
  },
  {
    year: "Sep 2025 - Dec 2025",
    title: "Front-end Developer (OJT Intern)",
    organization: "FPT Software Ho Chi Minh",
    description:
      "Developed a Laboratory Management System using React, Ant Design, and Redux-Saga, working under Agile/Scrum with Git, GitLab and Jira.",
    icon: BriefcaseBusiness,
  },
  {
    year: "Jan 2026 - Apr 2026",
    title: "Front-end Developer (Franchise Store & Data Labeling)",
    organization: "FPT University Projects",
    description:
      "Built dashboards and PDF/Excel reports for a franchise store system, and Fabric.js canvas tools for an image labeling app.",
    icon: SquareDashedMousePointer,
  },
  {
    year: "Mar 2026 - Aug 2026",
    title: "Front-end Developer (AI Career Guidance)",
    organization: "EXE202 Project, FPT University",
    description:
      "Built the web app using React, Redux Toolkit/Saga, and SignalR, and supported the team behind the companion mobile app.",
    icon: Compass,
  },
  {
    year: "Aug 2026 - Dec 2026",
    title: "Front-end Developer (LuxMap)",
    organization: "Capstone Project, FPT University",
    description:
      "Set up the front end of a GIS and IoT street lighting platform and built its maps, asset import and lamp control screens.",
    icon: MapPinned,
  },
  {
    year: "Jan 2027",
    title: "Graduation",
    organization: "FPT University HCM",
    description: "Software Engineering program.",
    icon: GraduationCap,
  },
];

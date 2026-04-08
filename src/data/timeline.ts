import { BriefcaseBusiness, GraduationCap, Rocket } from "lucide-react";
import type { TimelineItem } from "../types/portfolio";

export const timelineData: TimelineItem[] = [
  {
    year: "2024 - Present",
    title: "Software Engineering Student",
    organization: "FPT University",
    description:
      "Currently studying Software Engineering with focus on front-end development and modern web application practices.",
    icon: GraduationCap,
  },
  {
    year: "2023",
    title: "Front-end Developer Intern",
    organization: "FPT Software",
    description:
      "Completed OJT internship during my 6th semester, contributing to real web application features with React and TypeScript.",
    icon: BriefcaseBusiness,
  },
  {
    year: "2022",
    title: "Started Learning Front-end",
    organization: "Self-learning",
    description:
      "Began my web development journey by learning HTML, CSS, JavaScript, and building hands-on personal projects.",
    icon: Rocket,
  },
];

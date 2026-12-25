import { Compass, MapPinned, SquareDashedMousePointer, Store } from "lucide-react";
import careerGuidanceLogo from "../assets/4s-logo.webp";
import franchiseStoreLogo from "../assets/franchise-store-logo.webp";
import luxmapLogo from "../assets/luxmap-logo.webp";
import snapLabelLogo from "../assets/snaplabel-logo.webp";
import type { ProjectItem } from "../types/portfolio";

export const projectsData: ProjectItem[] = [
  {
    id: 1,
    title: "LuxMap | GIS & IoT Street Lighting Platform",
    description:
      "A web GIS platform that helps rural communes manage street lighting assets, detect faults and control lamps remotely. Capstone project, FPT University.",
    icon: MapPinned,
    logo: { src: luxmapLogo, alt: "LuxMap logo" },
    tags: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "Redux-Saga",
      "MapLibre GL",
      "MapTiler",
      "Tailwind CSS",
      "Recharts",
      "Vitest",
      "GitHub Actions",
    ],
    githubLink: "https://github.com/LuxMapLabs/luxmap-web",
    demoLink: "https://luxmap.com.vn",
    demoNote: "Login required",
    featured: true,
    role: "Front-end Developer (team of 5)",
    duration: "Aug 2026 - Dec 2026",
    bullets: [
      "Set up the front-end codebase from scratch (React, TypeScript, Vite) and its project structure.",
      "Built Excel asset import with a before/after map preview and row-by-row selection.",
      "Developed interactive GIS maps with MapLibre GL and MapTiler: commune boundaries, route editing, lamp status.",
      "Built the web UI for ON/OFF/AUTO lamp control and electrical history charts, using APIs from the back-end and IoT teams.",
      "Wrote Vitest tests and set up a GitHub Actions CI workflow (type check, lint, test, build).",
    ],
  },
  {
    id: 2,
    title: "AI Career Guidance Platform | Web & Mobile App",
    description:
      "An AI-powered career orientation platform helping students find careers, search for universities, and perform online payments. Includes a companion mobile application built with Flutter.",
    icon: Compass,
    logo: { src: careerGuidanceLogo, alt: "4S logo" },
    tags: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Redux Toolkit",
      "Redux-Saga",
      "SignalR",
      "VietQR",
      "PayOS",
      "Flutter",
    ],
    githubLink: "https://github.com/NTNgoc204/4S_FE",
    demoLink: "https://4s-company.vercel.app/",
    apkLink: "https://github.com/NTNgoc204/4S_Mobile/releases/download/dev-build/CareerGuidanceAI.apk",
    featured: true,
    role: "Front-end Developer",
    duration: "Mar 2026 - Aug 2026",
    bullets: [
      "Developed responsive user interfaces using React, Vite, and Tailwind CSS.",
      "Integrated REST APIs for authentication, career recommendations, university search, and VietQR (PayOS) payments.",
      "Implemented role-based UI (RBAC) and state management using Redux Toolkit, Saga, and SignalR.",
      "Supported the mobile team by preparing web routing flow and API data schemas used in the companion Flutter app.",
    ],
  },
  {
    id: 3,
    title: "Data Labeling Support System",
    description:
      "A web app for labeling image datasets, covering project setup, labeling tasks and reviewer workflows.",
    icon: SquareDashedMousePointer,
    logo: { src: snapLabelLogo, alt: "SnapLabel logo" },
    tags: ["React", "Vite", "Tailwind CSS", "Fabric.js", "Redux Toolkit", "Redux-Saga"],
    githubLink: "https://github.com/thanhnh2004/Data-Labeling-Support-System",
    featured: true,
    role: "Front-end Developer",
    duration: "Jan 2026 - Apr 2026",
    bullets: [
      "Built canvas tools for image labeling (Bounding Box and Polygon) with Fabric.js.",
      "Developed responsive user interfaces using React, Vite, and Tailwind CSS.",
      "Integrated REST APIs for user authentication, project setup, labeling tasks, and reviewer workflows.",
      "Implemented role-based UI (RBAC) and state management using Redux Toolkit, Redux-Saga, and localStorage.",
    ],
  },
  {
    id: 4,
    title: "Franchise Store",
    description: "A franchise retail store system with dashboards, forms and report export.",
    icon: Store,
    logo: { src: franchiseStoreLogo, alt: "Chicken House Franchise Store logo" },
    tags: ["React", "Recharts", "Formik", "Yup", "jsPDF", "xlsx"],
    githubLink: "https://github.com/NTNgoc204/FranchiseStore-FE",
    featured: true,
    role: "Front-end Developer",
    duration: "Jan 2026 - Mar 2026",
    bullets: [
      "Set up the front-end codebase and project structure using React.",
      "Built dashboards with Recharts and forms with Formik and Yup.",
      "Added PDF and Excel report export using jsPDF and xlsx.",
    ],
  },
];

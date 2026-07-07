import type { ProjectItem } from "../types/portfolio";
import logo4S from "../assets/4s_logo.png";

export const projectsData: ProjectItem[] = [
  {
    id: 1,
    title: "Franchise Store | Frontend",
    description:
      "A franchise retail store system focusing on frontend architecture design and dynamic business data flows.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400&auto=format&fit=crop",
    tags: ["React", "HTML", "CSS", "GitHub", "API Integration", "Responsive Design"],
    githubLink: "https://github.com/NTNgoc204/FranchiseStore-FE",
    featured: true,
    role: "Frontend Developer (Lead)",
    duration: "Jan 2026 - Mar 2026",
    bullets: [
      "Designed and structured the frontend architecture for the project",
      "Developed user interfaces using React, HTML, and CSS",
      "Implemented responsive design for multiple screen sizes",
      "Collaborated with backend APIs for dynamic data handling",
      "Managed and maintained the frontend repository on GitHub"
    ]
  },
  {
    id: 2,
    title: "AI Career Guidance Platform | Frontend & Mobile",
    description:
      "An AI-powered career orientation platform helping students find careers, search for universities, and perform online payments. Includes a companion mobile application built with Flutter.",
    image: logo4S,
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
      "Mobile App"
    ],
    githubLink: "https://github.com/NTNgoc204/4S_FE",
    demoLink: "https://4s-company.vercel.app/",
    apkLink: "https://github.com/NTNgoc204/4S_Mobile/releases/download/dev-build/CareerGuidanceAI.apk",
    featured: true,
    role: "Frontend Developer (Lead)",
    duration: "Mar 2026 - Present",
    bullets: [
      "Developed responsive, high-performance user interfaces using React, Vite, and Tailwind CSS.",
      "Integrated REST APIs for authentication, career recommendations, university search, and VietQR (PayOS) payments.",
      "Implemented role-based UI (RBAC) and state management using Redux Toolkit, Saga, and SignalR.",
      "Collaborated with backend developers to design APIs and optimized cross-device user experience.",
      "Supported the mobile team by preparing web routing flow and optimizing API data schemas used in the companion Flutter mobile app."
    ]
  }
];


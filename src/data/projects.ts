import type { ProjectItem } from "../types/portfolio";

export const projectsData: ProjectItem[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description:
      "Modern shopping experience with cart management, smart filtering, and mobile-first UI.",
    image:
      "https://images.unsplash.com/photo-1557821552-17105176677c?w=1400&auto=format&fit=crop",
    tags: ["React", "Tailwind CSS", "Context API"],
    demoLink: "https://example.com/demo/ecommerce",
    githubLink: "https://github.com/example/ecommerce",
    featured: true,
  },
  {
    id: 2,
    title: "Weather Dashboard",
    description:
      "Real-time weather app with location search, hourly insights, and 7-day forecast cards.",
    image:
      "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=1400&auto=format&fit=crop",
    tags: ["React", "API Integration", "Chart.js"],
    demoLink: "https://example.com/demo/weather",
    githubLink: "https://github.com/example/weather",
    featured: true,
  },
  {
    id: 3,
    title: "Task Manager Pro",
    description:
      "Kanban productivity board with drag-and-drop interactions, labels, and local persistence.",
    image:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1400&auto=format&fit=crop",
    tags: ["React", "DnD", "LocalStorage"],
    demoLink: "https://example.com/demo/tasks",
    githubLink: "https://github.com/example/tasks",
    featured: true,
  },
  {
    id: 4,
    title: "Portfolio Template",
    description:
      "Reusable personal website template with smooth transitions and modern section layouts.",
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1400&auto=format&fit=crop",
    tags: ["HTML", "CSS", "JavaScript"],
    demoLink: "https://example.com/demo/portfolio-template",
    githubLink: "https://github.com/example/portfolio-template",
    featured: false,
  },
  {
    id: 5,
    title: "Recipe Finder",
    description:
      "Recipe discovery app with multi-criteria filters, saved favorites, and clean card browsing.",
    image:
      "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=1400&auto=format&fit=crop",
    tags: ["React", "REST API", "Responsive"],
    demoLink: "https://example.com/demo/recipes",
    githubLink: "https://github.com/example/recipes",
    featured: false,
  },
  {
    id: 6,
    title: "SaaS Landing Page",
    description:
      "Conversion-focused landing page with hero metrics, pricing highlights, and FAQ section.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&auto=format&fit=crop",
    tags: ["Tailwind", "Animation", "Marketing"],
    demoLink: "https://example.com/demo/saas",
    githubLink: "https://github.com/example/saas-landing",
    featured: false,
  },
];

import { FaFacebookF, FaGithub, FaLinkedinIn } from "react-icons/fa";
import type { ProfileData } from "../types/portfolio";

const fullName = "Nguyen Thanh Ngoc";

export const profileData: ProfileData = {
  fullName,
  headline: "Front-end Developer",
  tagline: "I build clean, fast, and delightful web experiences.",
  heroDescription:
    "Building modern web apps that people actually enjoy using. Let's create something cool together.",
  quickIntro: [
    "I am currently studying Software Engineering at FPT University and actively looking for opportunities to grow in front-end development.",
    "Focused on responsive interfaces with React and TypeScript, with internship experience on production teams.",
  ],
  aboutStory: [
    `Hey there! I am ${fullName}, a Software Engineering student at FPT University with a strong passion for front-end development.`,
    "My coding journey started in 2022 when I began learning HTML and CSS, then gradually moved into JavaScript, React, and TypeScript.",
    "A major milestone for me was the OJT internship at FPT Software, where I worked with real teams and contributed to production web features.",
    "I am detail-oriented, a quick learner, and always motivated to keep improving while building useful, user-friendly products.",
  ],
  role: "Front-end Developer",
  availability: "Available Now",
  education: "Software Engineering Student at FPT University",
  internship: "OJT Internship at FPT Software",
  interests: ["UI/UX Design", "Open Source", "Problem Solving", "Learning", "Tech Blogs", "Clean Code"],
  contact: {
    email: "ngocnt12122004@gmail.com",
    phone: "+84 396 470 974",
    location: "Ho Chi Minh City, Vietnam",
  },
  socialLinks: [
    { label: "GitHub", href: "https://github.com/NTNgoc204", icon: FaGithub },
    { label: "LinkedIn", href: "https://linkedin.com", icon: FaLinkedinIn },
    { label: "Facebook", href: "https://www.facebook.com/thanh.ngoc.44488", icon: FaFacebookF },
  ],
};

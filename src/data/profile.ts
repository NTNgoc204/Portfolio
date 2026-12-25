import { FaFacebookF, FaGithub } from "react-icons/fa";
import type { ProfileData } from "../types/portfolio";

const fullName = "Nguyen Thanh Ngoc";

export const profileData: ProfileData = {
  fullName,
  headline: "Front-end Developer",
  heroDescription:
    "I build clean, responsive web apps with React and TypeScript. I recently passed my Software Engineering capstone at FPT University, and I am looking for a full-time front-end role.",
  quickIntro: [
    "I was a front-end intern at FPT Software Ho Chi Minh, where I worked on a Laboratory Management System with React, Ant Design and Redux-Saga.",
    "For my capstone, I set up the front end of LuxMap, a live GIS and IoT street lighting platform, and built its maps, asset import and lamp control screens.",
  ],
  aboutStory: [
    `I am ${fullName}, a front-end developer in Ho Chi Minh City. I passed my Software Engineering capstone defense at FPT University in December 2026, with graduation in January 2027.`,
    "I started with HTML and CSS, then moved on to JavaScript, React and TypeScript.",
    "During my OJT internship at FPT Software Ho Chi Minh, I developed a Laboratory Management System with React, Ant Design and Redux-Saga, and worked with back-end developers to integrate APIs.",
    "For my capstone, LuxMap, I set up the front-end codebase from scratch and built its interactive maps, asset import and lamp control screens.",
  ],
  availability: { value: "Full-time front-end role", note: "Available now" },
  education: { value: "Software Engineering", note: "FPT University, 2022 - 2027" },
  internship: { value: "Front-end OJT Intern", note: "FPT Software Ho Chi Minh, 2025" },
  awards: [
    { title: "Honorable Student of Trimester", organization: "FPT University", term: "Summer 2026" },
    { title: "Honorable Student of Trimester", organization: "FPT University", term: "Fall 2024" },
  ],
  interests: ["UI/UX Design", "Open Source", "Problem Solving", "Learning", "Tech Blogs", "Clean Code"],
  contact: {
    email: "ngocnt12122004@gmail.com",
    phone: "+84 396 470 974",
    location: "Ho Chi Minh City, Vietnam",
  },
  socialLinks: [
    { label: "GitHub", href: "https://github.com/NTNgoc204", icon: FaGithub },
    { label: "Facebook", href: "https://www.facebook.com/thanh.ngoc.44488", icon: FaFacebookF },
  ],
};

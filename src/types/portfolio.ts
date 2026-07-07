import type { LucideIcon } from "lucide-react";
import type { IconType } from "react-icons";

export interface SocialLink {
  label: string;
  href: string;
  icon: IconType;
}

export interface SkillItem {
  name: string;
  level: number;
  gradient: string;
}

export interface TechStackItem {
  name: string;
  color: string;
  icon: IconType;
}

export interface TimelineItem {
  year: string;
  title: string;
  organization: string;
  description: string;
  icon: LucideIcon;
}

export interface ProjectItem {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  demoLink?: string;
  githubLink?: string;
  featured: boolean;
  role?: string;
  duration?: string;
  bullets?: string[];
  isPrivateGithub?: boolean;
  apkLink?: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
}

export interface ProfileData {
  fullName: string;
  headline: string;
  tagline: string;
  heroDescription: string;
  quickIntro: string[];
  aboutStory: string[];
  role: string;
  availability: string;
  education: string;
  internship: string;
  interests: string[];
  contact: ContactInfo;
  socialLinks: SocialLink[];
}

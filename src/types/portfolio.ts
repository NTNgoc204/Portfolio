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
  icon: IconType | LucideIcon;
}

export interface TechStackGroup {
  title: string;
  items: TechStackItem[];
}

export interface TimelineItem {
  year: string;
  title: string;
  organization: string;
  description: string;
  icon: LucideIcon;
}

export interface ProjectLogo {
  src: string;
  alt: string;
}

export interface ProjectItem {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
  logo: ProjectLogo;
  tags: string[];
  demoLink?: string;
  demoNote?: string;
  githubLink?: string;
  featured: boolean;
  role?: string;
  duration?: string;
  bullets?: string[];
  isPrivateGithub?: boolean;
  apkLink?: string;
}

export interface AwardItem {
  title: string;
  organization: string;
  term: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
}

export interface ProfileFact {
  value: string;
  note?: string;
}

export interface ProfileData {
  fullName: string;
  headline: string;
  heroDescription: string;
  quickIntro: string[];
  aboutStory: string[];
  availability: ProfileFact;
  education: ProfileFact;
  internship: ProfileFact;
  awards: AwardItem[];
  interests: string[];
  contact: ContactInfo;
  socialLinks: SocialLink[];
}

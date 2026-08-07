import type { LucideIcon } from "lucide-react";
import type { IconType } from "react-icons";

export type SkillIcon = LucideIcon | IconType;

export interface Project {
  id: number;
  title: string;
  shortDesc: string;
  techStack: string[];
  features: string[];
  liveUrl: string;
  githubUrl: string;
  githubDisabled?: boolean;
  video: string;
  glowColor: string;
  gradientFrom: string;
  gradientTo: string;
}

export interface Certificate {
  id: number;
  title: string;
  org: string;
  skills: string[];
  description: string;
  color: string;
  image: string;
}

export interface SkillItem {
  name: string;
  color: string;
  icon: SkillIcon;
}

export interface SkillCategory {
  title: string;
  color: string;
  icon: SkillIcon;
  skills: SkillItem[];
}

export interface TimelineItem {
  year: string;
  title: string;
  org: string;
  detail: string;
  color: string;
  icon: React.ReactNode;
  status: "ongoing" | "done" | "future";
}

export interface NavLink {
  label: string;
  href: string;
}

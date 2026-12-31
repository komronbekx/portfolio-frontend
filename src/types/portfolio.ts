export type Lang = "uz" | "en";

export interface Profile {
  full_name: string;
  role: string;
  bio: string;
  avatar: string | null;
  resume_url: string;
  telegram_url: string;
  github_url: string;
  linkedin_url: string;
  email: string;
  is_open_to_work: boolean;
}

export interface HeroMetric {
  value: string;
  label: string;
}

export interface SiteContent {
  currently_label: string;
  location: string;
  currently_text: string;
  metrics: HeroMetric[];
  about_title: string;
  about_lead: string;
  about_body: string;
  languages: string;
  focus_stack: string;
}

export type SkillCategory = "backend" | "frontend" | "database" | "tools";

export interface Skill {
  id: number;
  name: string;
  category: SkillCategory;
  order: number;
}

export interface ProjectListItem {
  id: number;
  slug: string;
  title: string;
  summary: string;
  tech_stack: Skill[];
  cover_image: string | null;
  repo_url: string;
  live_url: string;
  is_featured: boolean;
}

export interface ProjectGalleryItem {
  id: number;
  image: string;
  caption: string;
  order: number;
}

export interface ProjectDetail extends ProjectListItem {
  problem: string;
  solution: string;
  architecture: string;
  gallery: ProjectGalleryItem[];
}

export interface ServiceItem {
  id: number | string;
  title: string;
  description: string;
  highlights?: string[];
}

export interface ExperienceItem {
  id: number | string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  stack?: string[];
}

export interface EducationItem {
  id: number | string;
  degree: string;
  institution: string;
  period: string;
  focus: string;
}

export interface ContactPayload {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

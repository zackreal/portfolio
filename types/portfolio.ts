// =============================================================
// PORTFOLIO TYPE DEFINITIONS
// =============================================================

export interface PersonalData {
  name: string;
  role: string;
  subRole: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  instagram: string;
  bio: string;
}

export interface SkillItem {
  name: string;
  category: string;
  dotColor: string;
}

export interface QuickStatItem {
  label: string;
  value: string;
  highlight: string;
}

export interface ExperiencePhoto {
  url: string;
  caption: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  desc: string[];
  fullDesc?: string;
  responsibilities?: string[];
  achievements?: string[];
  deliverables?: string[];
  skills: string[];
  photos?: string[];
  photoGalleries?: ExperiencePhoto[];
  isCurrent?: boolean;
  gradient?: string;
  badge?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  cat: "fullstack" | "enterprise" | "healthtech";
  desc: string;
  fullDesc: string;
  problem: string;
  solution: string;
  impact: string;
  workflow: string[];
  tags: string[];
  image: string;
  images?: string[];
  gradient: string;
  bentoClass: string;
  badge: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialId: string;
  image: string;
  badge: string;
  skills: string[];
  desc: string;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
}

export interface DevMood {
  icon: string;
  text: string;
}

export interface NavLink {
  id: string;
  label: string;
  color: string;
}

export interface Comment {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface ProjectFilter {
  id: string;
  label: string;
}

export type ThemeMode = "light" | "dark";
export type Language = "ID" | "EN";
export type ModalTab = "overview" | "architecture" | "casestudy";
export type DeviceFrame = "desktop" | "tablet" | "mobile";

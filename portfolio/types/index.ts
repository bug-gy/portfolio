export interface Project {
  _id: string;
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
  link?: string;
  github?: string;
  featured: boolean;
  category: string;
  order: number;
  createdAt: string;
}

export interface Experience {
  _id: string;
  company: string;
  role: string;
  duration: string;
  description: string[];
  technologies: string[];
  startDate: string;
  endDate: string | null;
  order: number;
  createdAt: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Social {
  platform: string;
  url: string;
  icon: string;
}

export interface About {
  _id: string;
  name: string;
  title: string;
  tagline: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  profileImage: string;
  resumeFilename: string;
  skills: SkillCategory[];
  interests: string[];
  socials: Social[];
}

export interface ContactMessage {
  _id: string;
  name: string;
  email: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  tags: string[];
  published: boolean;
  publishedAt: string;
  createdAt: string;
  readingTime: number;
}

export interface User {
  _id: string;
  email: string;
  role: 'admin';
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number;
  page: number;
  limit: number;
}

export interface ResumeData {
  profile: {
    name: string;
    title: string;
    email: string;
    phone: string;
    location: string;
    bio: string;
  };
  skills: SkillCategory[];
  experience: Experience[];
  projects: Project[];
  interests: string[];
  socials: Social[];
}

export type SectionId = 'hero' | 'about' | 'projects' | 'experience' | 'blog' | 'contact';

export interface NavItem {
  label: string;
  href: SectionId;
}

export type ThemeMode = 'dark';

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  client?: string;
  year: string;
  tools: string[];
  images: string[];
  videos?: string[];
  thumbnail: string;
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
  rating: number;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string;
  icon: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Skill {
  name: string;
  level: number;
  icon: string;
}

export type Category =
  | "All"
  | "Logos"
  | "Branding"
  | "Social Media"
  | "Posters"
  | "Flyers"
  | "Product Mockups"
  | "Packaging"
  | "UI/UX"
  | "Motion Graphics"
  | "Photo Manipulation"
  | "Thumbnails";

export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  email: string;
  phone: string;
  whatsapp: string;
  linkedin: string;
  behance: string;
  instagram: string;
  location: string;
  yearsOfExperience: number;
  projectsCompleted: number;
  happyClients: number;
  aboutText: string;
  journeyText: string;
  philosophyText: string;
  processText: string;
}

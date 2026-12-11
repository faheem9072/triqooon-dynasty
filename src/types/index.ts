export type VentureStatus = 'Active' | 'In Development' | 'Coming Soon';

export interface Venture {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: string;
  status: VentureStatus;
  shortDescription: string;
  fullDescription: string;
  services: string[];
  logoUrl?: string;
  previewImage?: string;
  websiteUrl?: string;
  foundedYear?: string;
  highlights?: string[];
  isFeatured?: boolean;
}

export interface Founder {
  id: string;
  name: string;
  role: string;
  bio: string;
  philosophy: string;
  story: string;
  image: string;
  order: number;
}

export interface FutureCategory {
  id: string;
  name: string;
  description: string;
  focusAreas: string[];
  iconName: string;
}

export interface Principle {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface ApproachStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
}

export interface Inquiry {
  id: string;
  type: 'general' | 'partnership' | 'proposal';
  name: string;
  email: string;
  organization?: string;
  subject: string;
  message: string;
  createdAt: string;
  status: 'unread' | 'read' | 'archived';
}

export interface SiteSettings {
  brandName: string;
  primaryStatement: string;
  secondaryStatement: string;
  heroHeadline: string;
  heroSupportingText: string;
  shortIntro: string;
  aboutSummary: string;
  visionHeadline: string;
  visionMainStatement: string;
  missionStatement: string;
  philosophy: string;
  valuesList: string[];
  whyChooseUs: string[];
  businessesIntro: string;
  businessesOutro: string;
  foundersHeadline: string;
  foundersStatement: string;
  contactHeadline: string;
  contactCopy: string;
  contactAddress: string;
  contactPhone: string;
  contactEmail: string;
  workingHours: string;
  socialLinks: {
    twitter?: string;
    linkedin?: string;
    instagram?: string;
    github?: string;
  };
}

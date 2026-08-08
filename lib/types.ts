export type WebsiteStatusFilter = 'all' | 'listed' | 'not_detected';
export type LeadStatus = 'New' | 'Contacted' | 'Interested' | 'Follow-up' | 'Won' | 'Not Interested';

export interface Business {
  id: string;
  name: string;
  category: string;
  rating: number;
  reviewsCount: number;
  address: string;
  city: string;
  state: string;
  phone: string | null;
  website: string | null;
  hasWebsiteDetected: boolean;
  websiteStatusText: string;
  latitude: number | null;
  longitude: number | null;
  image?: string;
  potentialClient: boolean;
  isVerified?: boolean;
}

export interface Lead extends Business {
  leadStatus: LeadStatus;
  notes: string;
  dateAdded: string;
  updatedAt: string;
  assignedDeveloper: 'Rounak Web Dev' | 'Vikram Web Dev';
}

export interface SearchHistoryItem {
  id: string;
  term: string;
  location: string;
  ratingFilter: string;
  websiteStatusFilter: WebsiteStatusFilter;
  timestamp: string;
  resultsCount: number;
  potentialLeadsCount: number;
}

export interface DeveloperProfile {
  id: string;
  name: string;
  title: string;
  whatsapp: string;
  email?: string;
  avatar: string;
  bio: string;
  skills: string[];
}

export const DEVELOPERS: DeveloperProfile[] = [
  {
    id: 'rounak',
    name: 'Rounak Web Dev',
    title: 'Senior Web Developer & UI/UX Specialist',
    whatsapp: '7061559208',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    bio: 'Crafting ultra-fast, high-converting responsive web applications and custom software solutions for local & global businesses.',
    skills: ['Next.js', 'React', 'Tailwind CSS', 'Mobile First', 'SEO & Performance']
  },
  {
    id: 'vikram',
    name: 'Vikram Web Dev',
    title: 'Full Stack Web Developer & Lead Strategist',
    whatsapp: '9205295106',
    email: 'vrwebsitedevelopment@gmail.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    bio: 'Specializing in enterprise web architecture, modern AI integrations, and digital transformation for scaling local brands.',
    skills: ['Full Stack', 'Node.js', 'UI/UX Design', 'API Integration', 'Brand Strategy']
  }
];

export interface OutreachTemplate {
  id: string;
  name: string;
  type: 'whatsapp' | 'email';
  tone: 'Professional' | 'Friendly' | 'Short';
  subject?: string;
  content: string;
}

export interface SearchQueryParams {
  query: string;
  location: string;
  rating?: string;
  websiteStatus?: WebsiteStatusFilter;
  page?: number;
  limit?: number;
}

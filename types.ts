import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  path: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string[];
  icon: LucideIcon;
  image: string;
  colorTheme: 'dark' | 'warm' | 'fresh' | 'cream';
  features: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  rating: number;
}

export interface GalleryItem {
  id: number;
  src: string;
  category: string;
  alt: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  email: string;
  whatsapp: string;
  hours: string[];
}
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Project = {
  id: string;
  name: string;
  type: string;
  location: string;
  description: string | null;
  image_url: string;
  gallery: string[];
  featured: boolean;
  sort_order: number;
};

export type Review = {
  id: string;
  author: string;
  location: string | null;
  rating: number;
  text: string;
  sort_order: number;
};

export type LeadStatus = 'new' | 'contacted' | 'consultation_scheduled' | 'quote_sent' | 'won' | 'lost';

export type Lead = {
  id: string;
  property_type: string | null;
  spaces: string[];
  property_size: string | null;
  budget: string | null;
  timeline: string | null;
  area: string | null;
  city: string | null;
  name: string | null;
  phone: string | null;
  email: string | null;
  requirements: string | null;
  image_urls: string[];
  status: LeadStatus;
  created_at: string;
};

export type Settings = {
  phone: string;
  whatsapp: string;
  address: string;
  hours: string;
  google_review_link: string;
  instagram: string | null;
  facebook: string | null;
};

export const DEFAULT_SETTINGS: Settings = {
  phone: '+91 98423 39372',
  whatsapp: '+919842339372',
  address: 'Plot No. 148, 4th Main Rd, Netaji Nagar New Colony, Secretariat Colony, Thoraipakkam, Greater Chennai, Tamil Nadu 600097',
  hours: 'Mon - Sat: 10:00 AM - 7:00 PM',
  google_review_link: 'https://www.google.com/maps/place/AG+Interior/@12.9380,80.2290,17z',
  instagram: null,
  facebook: null,
};

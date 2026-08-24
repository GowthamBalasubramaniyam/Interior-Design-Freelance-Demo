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
  address: 'Venue: #25, 10th Cross St, Venkateswara Nagar, Perungudi, Chennai, Tamil Nadu 600096',
  hours: 'Mon - Sat: 10:00 AM - 7:00 PM',
  google_review_link: 'https://www.google.com/maps/place/Fine+Oak+Interiors/@12.9536658,80.2081129,14z/data=!4m12!1m2!2m1!1sinterior+designers+in+chennai!3m8!1s0x3a525de73f023adf:0x4b85f5de35930ea!8m2!3d12.9537072!4d80.2462079!9m1!1b1!15sCh1pbnRlcmlvciBkZXNpZ25lcnMgaW4gY2hlbm5haVofIh1pbnRlcmlvciBkZXNpZ25lcnMgaW4gY2hlbm5haZIBEWludGVyaW9yX2Rlc2lnbmVymgEkQ2hkRFNVaE5NRzluUzBWSlEwRm5TVU5TTjB0VGFXMVJSUkFC4AEA-gEECAAQLw!16s%2Fg%2F11p56hmbzd?entry=ttu&g_ep=EgoyMDI2MDgxOS4wIKXMDSoASAFQAw%3D%3D',
  instagram: null,
  facebook: null,
};

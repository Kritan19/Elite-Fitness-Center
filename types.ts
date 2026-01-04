
export enum MembershipTier {
  BASIC = 'Basic',
  PREMIUM = 'Premium',
  ELITE = 'Elite'
}

export interface User {
  id: string;
  email: string;
  name: string;
  tier: MembershipTier;
  avatar: string;
}

export interface ClassItem {
  id: string;
  name: string;
  description: string;
  trainer: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  category: 'Yoga' | 'HIIT' | 'Weight' | 'Spin' | 'Pilates';
  image: string;
  timeSlots: string[];
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: 'Supplements' | 'Apparel' | 'Equipment';
  description: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  image: string;
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  bio: string;
  specialties: string[];
  image: string;
}

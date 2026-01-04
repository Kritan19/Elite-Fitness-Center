
import { ClassItem, Product, BlogPost, Trainer, MembershipTier } from './types';

export const CLASSES: ClassItem[] = [
  {
    id: '1',
    name: 'Power Yoga',
    description: 'A dynamic flow to build strength and flexibility.',
    trainer: 'Sarah Chen',
    duration: '60 min',
    level: 'Intermediate',
    category: 'Yoga',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    timeSlots: ['08:00 AM', '05:00 PM']
  },
  {
    id: '2',
    name: 'Total Body HIIT',
    description: 'High-intensity intervals for maximum calorie burn.',
    trainer: 'Mike Ross',
    duration: '45 min',
    level: 'Advanced',
    category: 'HIIT',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800',
    timeSlots: ['06:00 AM', '12:00 PM', '06:30 PM']
  },
  {
    id: '3',
    name: 'Elite Weightlifting',
    description: 'Technical coaching for Olympic lifts and strength.',
    trainer: 'David Stone',
    duration: '90 min',
    level: 'Advanced',
    category: 'Weight',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800',
    timeSlots: ['07:00 AM', '04:00 PM']
  }
];

export const PRODUCTS: Product[] = [
  // SUPPLEMENTS
  {
    id: 'p1',
    name: 'Elite ISO Whey Protein',
    price: 64.99,
    image: 'https://images.unsplash.com/photo-1593095394430-64774844297a?auto=format&fit=crop&q=80&w=600',
    category: 'Supplements',
    description: '25g of pure isolate protein per scoop. Grass-fed and non-GMO.'
  },
  {
    id: 'p2',
    name: 'Pre-Workout Fury',
    price: 44.99,
    image: 'https://images.unsplash.com/photo-1546483875-ad9014c88eba?auto=format&fit=crop&q=80&w=600',
    category: 'Supplements',
    description: 'Explosive energy and laser focus for your toughest sessions.'
  },
  {
    id: 'p3',
    name: 'Micronized Creatine',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1579722820308-d74e5719d23e?auto=format&fit=crop&q=80&w=600',
    category: 'Supplements',
    description: 'Pure monohydrate for increased power and muscle volume.'
  },
  {
    id: 'p4',
    name: 'BCAA Recovery Matrix',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1594498653385-d5172c532c00?auto=format&fit=crop&q=80&w=600',
    category: 'Supplements',
    description: 'Electrolytes and amino acids for mid-workout hydration.'
  },
  // APPAREL
  {
    id: 'p5',
    name: 'Performance Drop-Arm Tank',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1581235720704-06d3acfcba80?auto=format&fit=crop&q=80&w=600',
    category: 'Apparel',
    description: 'Ultra-lightweight mesh for maximum breathability.'
  },
  {
    id: 'p6',
    name: 'Elite Tech-Fit Shorts',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&q=80&w=600',
    category: 'Apparel',
    description: 'Squat-proof fabric with secure phone pocket.'
  },
  {
    id: 'p7',
    name: 'High-Waisted Leggings',
    price: 54.99,
    image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&q=80&w=600',
    category: 'Apparel',
    description: 'Seamless compression for superior support and fit.'
  },
  {
    id: 'p8',
    name: 'Heavyweight Zip Hoodie',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=600',
    category: 'Apparel',
    description: 'Warm, durable, and stylish for post-workout recovery.'
  },
  // EQUIPMENT
  {
    id: 'p9',
    name: 'Pro Leather Lifting Belt',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1620188467120-5042ed1eb5da?auto=format&fit=crop&q=80&w=600',
    category: 'Equipment',
    description: 'Hand-crafted leather with stainless steel lever.'
  },
  {
    id: 'p10',
    name: 'Elite Duffel Bag 45L',
    price: 74.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=600',
    category: 'Equipment',
    description: 'Dedicated shoe compartment and wet/dry storage.'
  },
  {
    id: 'p11',
    name: 'Insulated Steel Shaker',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&q=80&w=600',
    category: 'Equipment',
    description: 'Keeps shakes cold for 12 hours. BPA free.'
  },
  {
    id: 'p12',
    name: 'Heavy Resistance Bands',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1517130038641-a774d04afb3c?auto=format&fit=crop&q=80&w=600',
    category: 'Equipment',
    description: 'Set of 3 fabric bands for glute and leg activation.'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'Top 10 Nutrition Myths Debunked',
    excerpt: 'Stop following outdated advice and learn what actually fuels performance.',
    content: 'Lorem ipsum dolor sit amet...',
    date: 'Oct 15, 2024',
    category: 'Nutrition',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800'
  }
];

export const TRAINERS: Trainer[] = [
  {
    id: 't1',
    name: 'Alex Rivera',
    role: 'Head Strength Coach',
    bio: 'Former professional athlete with 10+ years experience in powerlifting and explosive movements.',
    specialties: ['Powerlifting', 'Conditioning'],
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fe?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 't2',
    name: 'Sarah Chen',
    role: 'Yoga & Mobility Lead',
    bio: 'Specializes in vinyasa flow and functional range conditioning for injury prevention.',
    specialties: ['Yoga', 'Mobility'],
    image: 'https://images.unsplash.com/photo-1518611012118-2960c8bad84a?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 't3',
    name: 'Mike Ross',
    role: 'HIIT Specialist',
    bio: 'Creator of the "Elite Burn" program. High energy, high results.',
    specialties: ['Cardio', 'Weight Loss'],
    image: 'https://images.unsplash.com/photo-1548690312-e3b507d17a4d?auto=format&fit=crop&q=80&w=400'
  }
];

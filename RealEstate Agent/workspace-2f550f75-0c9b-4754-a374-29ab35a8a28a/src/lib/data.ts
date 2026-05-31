export type PageName = 'home' | 'listings' | 'about' | 'services' | 'gallery' | 'contact';

export interface Property {
  id: number;
  title: string;
  price: string;
  address: string;
  city: string;
  beds: number;
  baths: number;
  sqft: string;
  image: string;
  category: string;
  featured: boolean;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  avatar: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface InstagramPost {
  id: number;
  image: string;
  likes: number;
  caption: string;
}

export const navLinks: { name: string; page: PageName }[] = [
  { name: 'Home', page: 'home' },
  { name: 'Listings', page: 'listings' },
  { name: 'About', page: 'about' },
  { name: 'Advisory', page: 'services' },
  { name: 'Gallery', page: 'gallery' },
  { name: 'Contact', page: 'contact' },
];

export const properties: Property[] = [
  {
    id: 1,
    title: 'Palm Sky Villa',
    price: 'AED 42,000,000',
    address: 'Frond N, Palm Jumeirah',
    city: 'Dubai, UAE',
    beds: 5,
    baths: 6,
    sqft: '6,200',
    image: '/images/property1.png',
    category: 'Villa',
    featured: true,
  },
  {
    id: 2,
    title: 'Downtown Sky Penthouse',
    price: 'AED 31,500,000',
    address: 'Burj Khalifa District',
    city: 'Downtown Dubai',
    beds: 4,
    baths: 5,
    sqft: '5,400',
    image: '/images/property2.png',
    category: 'Penthouse',
    featured: true,
  },
  {
    id: 3,
    title: 'Emirates Hills Estate',
    price: 'AED 88,000,000',
    address: 'Sector E, Emirates Hills',
    city: 'Dubai, UAE',
    beds: 6,
    baths: 7,
    sqft: '7,800',
    image: '/images/property3.png',
    category: 'Villa',
    featured: true,
  },
  {
    id: 4,
    title: 'Bluewaters Waterfront Home',
    price: 'AED 18,900,000',
    address: 'Bluewaters Island',
    city: 'Dubai, UAE',
    beds: 5,
    baths: 5,
    sqft: '5,900',
    image: '/images/property4.png',
    category: 'Waterfront',
    featured: false,
  },
  {
    id: 5,
    title: 'DIFC Private Residence',
    price: 'AED 6,800,000',
    address: 'Gate Village, DIFC',
    city: 'Dubai, UAE',
    beds: 3,
    baths: 3,
    sqft: '3,200',
    image: '/images/property5.png',
    category: 'Apartment',
    featured: false,
  },
  {
    id: 6,
    title: 'Dubai Hills Golf Villa',
    price: 'AED 24,000,000',
    address: 'Golf Place, Dubai Hills Estate',
    city: 'Dubai, UAE',
    beds: 5,
    baths: 4,
    sqft: '4,800',
    image: '/images/property6.png',
    category: 'Villa',
    featured: false,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'James & Sophie T.',
    role: 'British Expats',
    quote: 'Marcus found us a Palm villa before it reached the open market. Calm, precise, and completely transparent from viewing to transfer.',
    avatar: 'JC',
  },
  {
    id: 2,
    name: 'Dmitri V.',
    role: 'Private Investor',
    quote: 'As a foreign buyer, I needed someone who could explain the numbers without pressure. Marcus made the entire Dubai process feel simple.',
    avatar: 'SR',
  },
  {
    id: 3,
    name: 'Ahmed K.',
    role: 'Seller, Downtown Dubai',
    quote: 'He priced the apartment correctly, negotiated with discipline, and closed above our target in less than two weeks.',
    avatar: 'MT',
  },
];

export const services: Service[] = [
  {
    id: 1,
    title: 'Private Buying Advisory',
    description: 'A curated shortlist built around your lifestyle, investment thesis, and timing. No endless portals, no weak options, just properties worth seeing.',
    icon: 'home',
  },
  {
    id: 2,
    title: 'Discreet Seller Representation',
    description: 'Pricing, presentation, private buyer outreach, and negotiation managed by Marcus directly for owners who value control and discretion.',
    icon: 'trending-up',
  },
  {
    id: 3,
    title: 'Off-Plan Access',
    description: 'Early conversations around select Emaar, Nakheel, Meraas, and ultra-prime launches before the market gets noisy.',
    icon: 'lightbulb',
  },
  {
    id: 4,
    title: 'Investor Strategy',
    description: 'Yield, exit timing, rental demand, community pipeline, and developer risk explained in plain language before you commit capital.',
    icon: 'building',
  },
];

export const galleryImages = [
  { id: 1, src: '/images/gallery1.png', alt: 'Aerial neighborhood view', span: 'col-span-2 row-span-2' },
  { id: 2, src: '/images/gallery2.png', alt: 'Luxury kitchen', span: 'col-span-1 row-span-1' },
  { id: 3, src: '/images/gallery3.png', alt: 'Master bedroom', span: 'col-span-1 row-span-1' },
  { id: 4, src: '/images/gallery4.png', alt: 'Luxury bathroom', span: 'col-span-1 row-span-1' },
  { id: 5, src: '/images/property1.png', alt: 'Modern villa exterior', span: 'col-span-1 row-span-1' },
  { id: 6, src: '/images/property4.png', alt: 'Waterfront home', span: 'col-span-2 row-span-1' },
  { id: 7, src: '/images/about.png', alt: 'Interior design', span: 'col-span-1 row-span-1' },
  { id: 8, src: '/images/property6.png', alt: 'Mountain retreat', span: 'col-span-1 row-span-1' },
];

export const instagramPosts: InstagramPost[] = [
  { id: 1, image: '/images/property1.png', likes: 342, caption: 'Palm Jumeirah at golden hour' },
  { id: 2, image: '/images/gallery2.png', likes: 528, caption: 'A kitchen made for private dinners' },
  { id: 3, image: '/images/property4.png', likes: 891, caption: 'Waterfront living without compromise' },
  { id: 4, image: '/images/gallery3.png', likes: 267, caption: 'Quiet bedrooms above the city' },
  { id: 5, image: '/images/property2.png', likes: 456, caption: 'Downtown views from a private sky home' },
  { id: 6, image: '/images/gallery4.png', likes: 723, caption: 'Hotel-level detail, home-level comfort' },
];

export const stats = [
  { label: 'Deals Closed', value: 350, suffix: '+' },
  { label: 'In Sales', value: 2, prefix: 'AED ', suffix: 'B+' },
  { label: 'Years in Dubai', value: 13, suffix: '+' },
  { label: 'Client Rating', value: 49, suffix: '/50' },
];

export const agent = {
  name: 'Marcus Sterling',
  title: 'Senior Property Consultant / Dubai Luxury Real Estate',
  bio: 'Marcus Sterling advises private buyers, sellers, and investors across Dubai\'s most desirable addresses, with a particular focus on Palm Jumeirah, Downtown Dubai, Emirates Hills, Dubai Hills, DIFC, and Bluewaters Island.',
  bio2: 'His work is intentionally personal. Every shortlist, viewing, negotiation, and handover is managed with direct access to Marcus, so clients receive clear judgment rather than agency noise.',
  credentials: [
    'RERA Certified Broker / License DXB-19834',
    'Top 1% Dubai Luxury Agent 2023',
    'AED 500M+ in 2023 Sales',
    'English, Arabic, and Russian',
  ],
  philosophy: 'My job is to protect your attention. I will tell you what is worth seeing, what is overpriced, and when walking away is the smartest move.',
  awards: [
    'RERA Certified / DXB-19834',
    'Gulf Property Review Top 10 Independent Agent',
    'Arabian Business Property Awards Finalist',
    'Featured market commentator across Dubai property media',
  ],
  image: '/images/agent.png',
};

export const contactInfo = {
  address: 'Business Bay Tower, Office 2204',
  city: 'Sheikh Zayed Road, Dubai, UAE',
  phone: '+971 50 123 4567',
  email: 'marcus@sterlingestates.ae',
  hours: 'Sunday - Thursday: 9:00 AM - 7:00 PM GST',
  hoursSunday: 'Friday: 10:00 AM - 2:00 PM',
};

export const filterCategories = ['All', 'Villa', 'Apartment', 'Penthouse', 'Waterfront'];

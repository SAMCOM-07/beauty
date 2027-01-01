export type ProductCategorySlug = "perfumes" | "hair" | "skincare";

export type ServiceCategorySlug = "hairdressing" | "spa" | "makeup" | "nails";

export interface Category<T extends string = string> {
  slug: T;
  name: string;
  description: string;
  image: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategorySlug;
  description: string;
  details: string[];
  image: string;
  price: number;
  rating: number;
  size?: string;
  featured?: boolean;
}

export interface Service {
  id: string;
  slug: string;
  name: string;
  category: ServiceCategorySlug;
  description: string;
  image: string;
  price: number;
  duration: string;
  specialist: string;
  highlights: string[];
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface BookingRecord {
  id: string;
  service: Service;
  date: string;
  timeSlot: string;
  customerName: string;
  phone: string;
  notes?: string;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  readTime: string;
  image: string;
  content: string[];
}

export interface BrandConfig {
  name: string;
  tagline: string;
  shortDescription: string;
  demoNotice: string;
  currencySymbol: string;
  locationLabel: string;
  address: string;
  phone: string;
  email: string;
  hours: { day: string; time: string }[];
  socials: { label: string; href: string }[];
  stats: { value: string; label: string }[];
  valueProps: { title: string; description: string }[];
  testimonials: {
    name: string;
    role: string;
    quote: string;
    isFictional: true;
  }[];
  sampleTimeSlots: string[];
}

export type Division = "landworks" | "outdoor-living";

export interface Service {
  id: string;
  slug: string;
  division: Division;
  title: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  icon: string;
  heroImage: string;
  metaDescription: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  division: Division;
  location: string;
  services: string[];
  description: string;
  heroImage: string;
  gallery: string[];
  featured: boolean;
  completedDate: string;
  testimonial?: {
    quote: string;
    author: string;
    role?: string;
  };
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  location: string;
  division: Division;
  rating: number;
}

export interface ServiceArea {
  id: string;
  slug: string;
  city: string;
  state: string;
  stateAbbr: string;
  description: string;
  servicesOffered: Division[];
  metaDescription: string;
  nearbyAreas: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  publishedAt: string;
  author: string;
  category: string;
  division?: Division;
  heroImage: string;
  tags: string[];
}

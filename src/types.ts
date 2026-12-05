export type PortfolioCategory =
  | 'All'
  | 'Weddings'
  | 'Haldi'
  | 'Mehendi'
  | 'Engagement'
  | 'Receptions'
  | 'Birthdays'
  | 'Business Promotions';

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  turnaround: string;
  category: string;
  image: string;
  featured?: boolean;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  shortDescription: string;
  location: string;
  duration: string;
  aspectRatio: 'portrait' | 'landscape' | 'square';
  thumbnail: string;
  videoPlaceholderNote: string;
  instagramUrl: string;
  credits?: string;
}

export interface PackageItem {
  id: string;
  name: string;
  tagline: string;
  pricePlaceholder: string;
  recommended?: boolean;
  features: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  eventType: string;
  location: string;
}

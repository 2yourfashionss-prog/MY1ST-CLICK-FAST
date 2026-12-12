export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  iconKey:
    | 'qr'
    | 'google'
    | 'whatsapp'
    | 'instagram'
    | 'video'
    | 'map'
    | 'upi'
    | 'review'
    | 'custom';
  published: boolean;
}

export interface PricingPackage {
  id: string;
  name: string;
  audience: string;
  priceLabel: string; // Empty string displays "Contact for Pricing"
  features: string[];
  highlighted: boolean;
  published: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  published: boolean;
}

export interface FounderInfo {
  name: string;
  role: string;
  photoUrl: string;
  photoAlt: string;
  shortIntroduction: string;
  brandPhilosophy: string;
  messageToCustomers: string;
}

export interface ContactInfo {
  contactPerson: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  streetAddress: string;
  cityStatePin: string;
  businessHours: string;
  upiId: string;
  googleMapsUrl: string;
  instagramUrl: string;
  facebookUrl: string;
  youtubeUrl: string;
}

export interface HomepageContent {
  heroTagline: string;
  heroIntro: string;
  highlightStatement: string;
}

export interface PageSeoConfig {
  route: string;
  label: string;
  title: string;
  metaDescription: string;
  noIndex: boolean;
}

export interface SiteData {
  homepage: HomepageContent;
  services: ServiceItem[];
  pricing: PricingPackage[];
  faqs: FaqItem[];
  founder: FounderInfo;
  contact: ContactInfo;
  seoByRoute: Record<string, PageSeoConfig>;
}

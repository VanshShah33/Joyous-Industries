export type InquiryType =
  | 'General Inquiry'
  | 'Product Inquiry'
  | 'Manufacturing Inquiry'
  | 'Business Partnership'
  | 'Other';

export interface HighlightMetric {
  id: string;
  label: string;
  value: string | null;
  placeholderNote: string;
  iconName: 'clock' | 'package' | 'gauge' | 'users';
}

export interface CertificationRecord {
  id: string;
  name: string;
  issuingBody: string;
  registrationNumber: string;
  validUntil?: string;
}

export interface PartnerItem {
  id: string;
  name: string;
  logoUrl: string;
  sector?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  role: string;
  companyName: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  images: string[];
  specifications: ProductSpec[];
  variants: string[];
  applications: string[];
  gradeBadges?: { code: string; imageUrl: string }[];
  isPlaceholder?: boolean;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: 'factory' | 'wrench' | 'cog' | 'layers' | 'compass' | 'shieldCheck';
  deliverables: string[];
  suitableFor: string[];
  enabled: boolean;
  isPlaceholder?: boolean;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
  iconName: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: 'Factory' | 'Machinery' | 'Production' | 'Products' | 'Infrastructure' | 'Events';
  imageUrl: string;
  isPlaceholder?: boolean;
}

export interface InfrastructureArea {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  imageUrl: string;
  isPlaceholder?: boolean;
}

export interface CareerOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  employmentType: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  isPlaceholder?: boolean;
}

export interface InquiryPayload {
  fullName: string;
  companyName: string;
  email: string;
  phoneNumber: string;
  inquiryType: InquiryType;
  productOrService?: string;
  subject: string;
  message: string;
  captchaToken?: string;
  websiteHoneypot?: string;
}

export interface CareerApplicationPayload {
  fullName: string;
  email: string;
  phone: string;
  positionAppliedFor: string;
  experience: string;
  coverMessage: string;
  resume: File;
}

export interface ApiNormalizedError {
  status: number | null;
  code: 'NETWORK_ERROR' | 'NOT_FOUND' | 'VALIDATION_ERROR' | 'RATE_LIMITED' | 'SERVER_ERROR' | 'ABORTED';
  message: string;
  fieldErrors?: Record<string, string>;
}

export interface CompanyConfig {
  company: {
    name: string;
    shortName: string;
    tagline: string;
    eyebrow: string;
    heroHeading: string;
    heroDescription: string;
    aboutLabel: string;
    aboutHeading: string;
    aboutSummary: string;
    aboutExtended: string;
    historyNote: string;
    mission: string;
    vision: string;
    footerDescription: string;
    isProfilePlaceholder: boolean;
  };
  contact: {
    addressLine: string;
    cityRegion: string;
    phoneDisplay: string;
    phoneHref: string | null;
    emailDisplay: string;
    emailHref: string | null;
    businessHours: string[];
    whatsappNumber: string | null;
    googleMapsEmbedUrl: string | null;
    isContactPlaceholder: boolean;
  };
  social: {
    linkedinUrl: string | null;
    youtubeUrl: string | null;
    instagramUrl: string | null;
    facebookUrl: string | null;
  };
  integrations: {
    apiBaseUrl: string;
    loginRoute: string;
    externalLoginUrl: string | null;
    captchaProvider: 'none' | 'turnstile' | 'recaptcha';
    captchaSiteKey: string | null;
    canonicalBaseUrl: string;
  };
  highlights: HighlightMetric[];
  certifications: CertificationRecord[];
  partners: PartnerItem[];
  testimonials: TestimonialItem[];
  legal: {
    copyrightHolder: string;
  };
}

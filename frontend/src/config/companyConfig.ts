import type { CompanyConfig } from '@/types';

/**
 * Central editable configuration for public-facing company identity,
 * verified metrics, contact details, and backend/CMS integrations.
 *
 * Replace placeholder fields below with approved company records before production launch.
 * Unconfigured metrics, certifications, partner logos, and testimonials remain suppressed
 * or clearly flagged as editable placeholders to prevent inaccurate public claims.
 */
export const companyConfig: CompanyConfig = {
  company: {
    name: 'Joyous Industries',
    shortName: 'Joyous Industries',
    tagline: 'Nextgen Chemistry',
    eyebrow: 'NEXTGEN CHEMISTRY • ISO 9001:2015',
    heroHeading: 'Nextgen Chemistry Built to Bond & Protect',
    heroDescription:
      'Tile adhesives, waterproofing membranes & epoxy resin systems.',
    aboutLabel: 'ABOUT JOYOUS INDUSTRIES',
    aboutHeading: 'Trusted Construction Chemistry from Ahmedabad',
    aboutSummary:
      'Joyous Industries manufactures polymer-modified adhesives, grouts, waterproofing membranes, and epoxy bonding systems. Built on quality, innovation and trust, we help build stronger, longer-lasting structures.',
    aboutExtended:
      'Under ISO 9001:2015 quality management practices, we blend graded raw materials and package each batch safely for dealers, contractors, and OEM partners.',
    historyNote:
      '[Editable Company History] Add verified company founding milestones, plant expansion history, and key brand launch dates here once approved for public release.',
    mission:
      'Consistent bond strength, waterproof durability, and batch-verified quality.',
    vision:
      'Trusted leader in polymer adhesives and nextgen construction chemicals.',
    footerDescription:
      'Manufacturer of JOYO FIX adhesives, JOYO SHIELD waterproofing & JOYO EPOX resins in Ahmedabad.',
    isProfilePlaceholder: false,
  },
  contact: {
    addressLine: '216/2/2, C/O. Lalit Tiles Factory, Near Shree Ram Park,',
    cityRegion: 'Thakkarbapanagar, Ahmedabad-382350, Gujarat',
    phoneDisplay: '+91 – 97275 90994',
    phoneHref: 'tel:+919727590994',
    emailDisplay: 'contact@joyousindustries.in',
    emailHref: 'mailto:contact@joyousindustries.in',
    businessHours: [],
    whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '919727590994',
    googleMapsEmbedUrl:
      import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL ||
      'https://www.google.com/maps?q=216%2F2%2F2%2C+Lalit+Tiles+Factory%2C+Near+Shree+Ram+Park%2C+Thakkarbapanagar%2C+Ahmedabad+382350%2C+Gujarat&output=embed',
    isContactPlaceholder: false,
  },
  social: {
    linkedinUrl: import.meta.env.VITE_SOCIAL_LINKEDIN || null,
    youtubeUrl: import.meta.env.VITE_SOCIAL_YOUTUBE || null,
    instagramUrl:
      import.meta.env.VITE_SOCIAL_INSTAGRAM || 'https://www.instagram.com/joyousindustries/',
    facebookUrl:
      import.meta.env.VITE_SOCIAL_FACEBOOK || 'https://www.facebook.com/joyousindustries?_rdr',
  },
  integrations: {
    apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '',
    loginRoute: '/login',
    externalLoginUrl: import.meta.env.VITE_CMS_LOGIN_URL || null,
    captchaProvider:
      (import.meta.env.VITE_CAPTCHA_PROVIDER as 'none' | 'turnstile' | 'recaptcha') || 'none',
    captchaSiteKey: import.meta.env.VITE_CAPTCHA_SITE_KEY || null,
    canonicalBaseUrl: import.meta.env.VITE_SITE_URL || 'https://joyousindustries.in',
  },
  highlights: [
    {
      id: 'years-experience',
      label: 'Years of Experience',
      value: null,
      placeholderNote: 'Configure verified operating tenure',
      iconName: 'clock',
    },
    {
      id: 'products-manufactured',
      label: 'Products Manufactured',
      value: null,
      placeholderNote: 'Configure verified catalog output',
      iconName: 'package',
    },
    {
      id: 'production-capacity',
      label: 'Production Capacity',
      value: null,
      placeholderNote: 'Configure verified plant throughput',
      iconName: 'gauge',
    },
    {
      id: 'satisfied-customers',
      label: 'Satisfied Customers',
      value: null,
      placeholderNote: 'Configure verified active B2B clients',
      iconName: 'users',
    },
  ],
  // Populate only with real, verified certification records (name, issuing body, registration ID).
  certifications: [],
  // Populate only with approved customer logos and permissions.
  partners: [],
  // Populate only with approved, real customer testimonials.
  testimonials: [],
  legal: {
    copyrightHolder: 'Joyous Industries',
  },
};

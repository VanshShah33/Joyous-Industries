import type { ReactNode } from 'react';
import { companyConfig } from '@/config/companyConfig';

export interface SocialChannelItem {
  id: 'instagram' | 'whatsapp' | 'facebook';
  label: string;
  floatingAriaLabel: string;
  footerAriaLabel: string;
  contactAriaLabel: string;
  href: string;
  buttonClass: string;
  icon: ReactNode;
}

export function getSocialChannels(): SocialChannelItem[] {
  const whatsappNumber = companyConfig.contact.whatsappNumber
    ? companyConfig.contact.whatsappNumber.replace(/\D/g, '')
    : null;
  const whatsappUrl = whatsappNumber ? `https://wa.me/${whatsappNumber}` : null;
  const instagramUrl = companyConfig.social.instagramUrl;
  const facebookUrl = companyConfig.social.facebookUrl;

  const list: SocialChannelItem[] = [];

  if (instagramUrl) {
    list.push({
      id: 'instagram',
      label: 'Instagram',
      floatingAriaLabel: 'Follow Joyous Industries on Instagram',
      footerAriaLabel: 'Joyous Industries on Instagram',
      contactAriaLabel: 'Connect with Joyous Industries on Instagram',
      href: instagramUrl,
      buttonClass:
        'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:brightness-110',
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 fill-none stroke-current"
          strokeWidth="2"
          aria-hidden="true"
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
        </svg>
      ),
    });
  }

  if (whatsappUrl) {
    list.push({
      id: 'whatsapp',
      label: 'WhatsApp',
      floatingAriaLabel: 'Chat with Joyous Industries on WhatsApp',
      footerAriaLabel: 'Joyous Industries on WhatsApp',
      contactAriaLabel: 'Send WhatsApp Inquiry to Joyous Industries',
      href: whatsappUrl,
      buttonClass: 'bg-[#16A34A] hover:bg-[#15803D]',
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.26-1.38c1.45.79 3.08 1.21 4.78 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.79 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.14-.96-.32-1.65-.62-2.9-1.25-4.79-4.18-4.94-4.38-.15-.2-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.31.4-.44.54-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.36 1.45.3.15.47.12.64-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.01.96.29.15.49.22.56.34.07.12.07.7-.17 1.38Z" />
        </svg>
      ),
    });
  }

  if (facebookUrl) {
    list.push({
      id: 'facebook',
      label: 'Facebook',
      floatingAriaLabel: 'Follow Joyous Industries on Facebook',
      footerAriaLabel: 'Joyous Industries on Facebook',
      contactAriaLabel: 'Connect with Joyous Industries on Facebook',
      href: facebookUrl,
      buttonClass: 'bg-[#1877F2] hover:bg-[#145DBF]',
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
          <path d="M13.5 21.5v-8.2h2.75l.41-3.2H13.5V8.05c0-.93.26-1.56 1.59-1.56h1.7V3.63c-.29-.04-1.3-.13-2.47-.13-2.45 0-4.12 1.5-4.12 4.24v2.36H7.43v3.2H10.2v8.2h3.3Z" />
        </svg>
      ),
    });
  }

  return list;
}

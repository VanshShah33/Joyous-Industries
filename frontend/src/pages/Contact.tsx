import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { companyConfig } from '@/config/companyConfig';
import { inquiryTypes } from '@/data/inquiries';
import type { InquiryType } from '@/types';
import { InquiryForm } from '@/components/contact/InquiryForm';
import { BrandLogo } from '@/components/common/BrandLogo';
import { PlaceholderBadge } from '@/components/common/PlaceholderBadge';
import { SocialLinksRow } from '@/components/common/SocialIcons';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export default function Contact() {
  useDocumentTitle({
    title: 'Contact Us',
    description:
      'Contact Joyous Industries in Ahmedabad for JOYO FIX adhesives, JOYO SHIELD waterproofing, JOYO EPOX resins, dealer inquiries, or contract manufacturing.',
    path: '/contact',
  });

  const [searchParams] = useSearchParams();

  const prefilledType = useMemo<InquiryType>(() => {
    const raw = searchParams.get('type');
    if (raw && inquiryTypes.includes(raw as InquiryType)) {
      return raw as InquiryType;
    }
    return 'General Inquiry';
  }, [searchParams]);

  const prefilledProduct = searchParams.get('product') || '';
  const prefilledSubject = searchParams.get('subject') || '';

  return (
    <>
      <section className="section-padding bg-[#F0FDF4]">
        <h1 className="sr-only">Contact Joyous Industries</h1>
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left: Contact Information & Map */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-xl border border-[#D1E7DD] bg-white p-7 shadow-card">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-[#D1E7DD] pb-5">
                  <BrandLogo variant="card" className="px-3 py-2" />
                  {companyConfig.contact.isContactPlaceholder && (
                    <PlaceholderBadge label="Editable Contact Info" />
                  )}
                </div>
                <h2 className="text-xl font-bold text-[#0F231A]">
                  Corporate &amp; Plant Contact
                </h2>

                <ul className="mt-6 space-y-5 text-sm">
                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#14532D]/8 text-[#14532D]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="font-bold text-[#0F231A]">Facility Address</div>
                      <p className="mt-0.5 text-[#4A5E53]">
                        {companyConfig.contact.addressLine}
                        <br />
                        {companyConfig.contact.cityRegion}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#14532D]/8 text-[#14532D]">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="font-bold text-[#0F231A]">Phone Number</div>
                      {companyConfig.contact.phoneHref ? (
                        <a
                          href={companyConfig.contact.phoneHref}
                          className="mt-0.5 block text-[#15803D] hover:underline"
                        >
                          {companyConfig.contact.phoneDisplay}
                        </a>
                      ) : (
                        <p className="mt-0.5 text-[#4A5E53]">
                          {companyConfig.contact.phoneDisplay}
                        </p>
                      )}
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#14532D]/8 text-[#14532D]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="font-bold text-[#0F231A]">Email Address</div>
                      {companyConfig.contact.emailHref ? (
                        <a
                          href={companyConfig.contact.emailHref}
                          className="mt-0.5 block text-[#15803D] hover:underline"
                        >
                          {companyConfig.contact.emailDisplay}
                        </a>
                      ) : (
                        <p className="mt-0.5 text-[#4A5E53]">
                          {companyConfig.contact.emailDisplay}
                        </p>
                      )}
                    </div>
                  </li>

                  {companyConfig.contact.businessHours.length > 0 && (
                    <li className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#14532D]/8 text-[#14532D]">
                        <Clock className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="font-bold text-[#0F231A]">Business Hours</div>
                        <div className="mt-0.5 space-y-0.5 text-[#4A5E53]">
                          {companyConfig.contact.businessHours.map((line) => (
                            <div key={line}>{line}</div>
                          ))}
                        </div>
                      </div>
                    </li>
                  )}
                </ul>

                {/* Direct & Social Channels */}
                <div className="mt-6 border-t border-[#D1E7DD] pt-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#0F231A]">
                    Direct &amp; Social Channels
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <SocialLinksRow
                      variant="contact"
                      navAriaLabel="Direct & Social Channels"
                    />
                    {companyConfig.social.linkedinUrl && (
                      <a
                        href={companyConfig.social.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#D1E7DD] px-3 py-2 text-xs font-semibold text-[#14532D] hover:border-[#15803D]"
                      >
                        <span>LinkedIn</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {!companyConfig.contact.whatsappNumber &&
                      !companyConfig.social.instagramUrl &&
                      !companyConfig.social.facebookUrl &&
                      !companyConfig.social.linkedinUrl && (
                        <span className="rounded-md border border-[#D1E7DD] bg-[#F0FDF4] px-3 py-2 text-xs text-[#4A5E53]">
                          Social and WhatsApp channels configurable in companyConfig.ts
                        </span>
                      )}
                  </div>
                </div>
              </div>

              {/* Configurable Google Maps Embed */}
              <div className="overflow-hidden rounded-xl border border-[#D1E7DD] bg-white shadow-card">
                <div className="flex items-center justify-between border-b border-[#D1E7DD] px-5 py-3.5">
                  <h3 className="text-sm font-bold text-[#0F231A]">Facility Location Map</h3>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      `${companyConfig.contact.addressLine} ${companyConfig.contact.cityRegion}`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] hover:underline"
                  >
                    <span>Open in Maps</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
                {companyConfig.contact.googleMapsEmbedUrl ? (
                  <iframe
                    title="Company Facility Map"
                    src={companyConfig.contact.googleMapsEmbedUrl}
                    className="h-64 w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <div className="flex h-56 flex-col items-center justify-center bg-[#F0FDF4] p-6 text-center">
                    <MapPin className="h-8 w-8 text-[#15803D]" aria-hidden="true" />
                    <div className="mt-3 text-sm font-bold text-[#0F231A]">
                      Google Maps Embed Not Configured
                    </div>
                    <p className="mt-1 max-w-xs text-xs text-[#4A5E53]">
                      Set <code className="rounded bg-white px-1 py-0.5">VITE_GOOGLE_MAPS_EMBED_URL</code>{' '}
                      or update <code className="rounded bg-white px-1 py-0.5">companyConfig.ts</code> to display an interactive facility map.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Integrated Inquiry Form */}
            <div className="lg:col-span-7">
              <InquiryForm
                defaultInquiryType={prefilledType}
                defaultProductOrService={prefilledProduct}
                defaultSubject={prefilledSubject}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

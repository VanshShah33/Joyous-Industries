import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { companyConfig } from '@/config/companyConfig';

interface CTASectionProps {
  heading?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export function CTASection({
  heading = 'Ready to Place an Order or Partner?',
  description = 'Reach our Ahmedabad team for bulk pricing, samples, or technical support.',
  primaryLabel = 'Send an Inquiry',
  primaryTo = '/contact',
  secondaryLabel = 'Contact Us',
  secondaryTo = '/contact',
}: CTASectionProps) {
  return (
    <section className="bg-[#15803D] py-14 md:py-16">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 rounded-2xl bg-white p-8 text-[#0F231A] shadow-xl sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#15803D]">
              Start a Conversation
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-[#0F231A] sm:text-3xl">
              {heading}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4A5E53] sm:text-base">
              {description}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#4A5E53]">
              {companyConfig.contact.phoneHref && (
                <a
                  href={companyConfig.contact.phoneHref}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#14532D] hover:text-[#15803D] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                  <span>{companyConfig.contact.phoneDisplay}</span>
                </a>
              )}
              {companyConfig.contact.emailHref && (
                <a
                  href={companyConfig.contact.emailHref}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#14532D] hover:text-[#15803D] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                  <span>{companyConfig.contact.emailDisplay}</span>
                </a>
              )}
              <span className="inline-flex items-center gap-1.5 text-[#4A5E53]">
                <MapPin className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                <span>Ahmedabad, Gujarat</span>
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to={primaryTo}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#15803D] px-6 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#166534]"
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to={secondaryTo}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#D1E7DD] bg-[#F0FDF4] px-6 text-sm font-semibold text-[#14532D] transition-colors hover:border-[#15803D] hover:bg-[#ECFDF5]"
            >
              <Mail className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
              <span>{secondaryLabel}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

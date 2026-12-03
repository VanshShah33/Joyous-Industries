import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { companyConfig } from '@/config/companyConfig';
import { siteImages } from '@/data/media';
import { primaryNavItems } from '@/data/navigation';
import { productCategories } from '@/data/products';
import { servicesData } from '@/data/services';
import { BrandLogo } from '@/components/common/BrandLogo';
import { SocialLinksRow } from '@/components/common/SocialIcons';

const productRangeLinks = productCategories
  .filter((category) => category !== 'All Categories')
  .map((category) => ({
    label: category,
    to: `/products?category=${encodeURIComponent(category)}`,
  }));

function FooterNavLink({ to, label }: { to: string; label: string }) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-white"
    >
      <ChevronRight
        className="h-3.5 w-3.5 shrink-0 text-[#4ADE80]/85 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#4ADE80]"
        aria-hidden="true"
      />
      <span>{label}</span>
    </Link>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();
  const enabledServices = servicesData.filter((s) => s.enabled);

  return (
    <footer
      className="border-t border-[#1E2A23] bg-[#0D1210] text-slate-300"
      aria-label="Site Footer"
    >
      <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.75fr_0.98fr_1.22fr_1.15fr] lg:gap-7">
          {/* Column 1: Brand Identity & Certifications */}
          <div>
            <Link
              to="/"
              aria-label={`${companyConfig.company.name} Home`}
              className="inline-block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80]"
            >
              <BrandLogo variant="footer" />
            </Link>

            <div className="mt-4">
              <div className="text-base font-bold text-white">
                {companyConfig.company.name}
              </div>
              <div className="text-xs font-semibold tracking-wide text-[#4ADE80]">
                {companyConfig.company.tagline} · ISO 9001:2015 Certified
              </div>
            </div>

            <p className="mt-3.5 text-sm leading-relaxed text-slate-400">
              {companyConfig.company.footerDescription}
            </p>

            {/* Official Certification Seals */}
            <div className="mt-5 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white p-1.5 shadow-sm ring-1 ring-white/15">
                <img
                  src={siteImages.badges.iso9001}
                  alt="Certified ISO 9001:2015 Company"
                  width={200}
                  height={200}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white p-1.5 shadow-sm ring-1 ring-white/15">
                <img
                  src={siteImages.badges.bestBrand}
                  alt="The Best Brand Emblem"
                  width={200}
                  height={200}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>

            {(companyConfig.social.linkedinUrl || companyConfig.social.youtubeUrl) && (
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                {companyConfig.social.linkedinUrl && (
                  <a
                    href={companyConfig.social.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#4ADE80] hover:text-white"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
                {companyConfig.social.youtubeUrl && (
                  <a
                    href={companyConfig.social.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#4ADE80] hover:text-white"
                  >
                    <span>YouTube</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Column 2: Quick Links matching Navigation */}
          <div>
            <h3 className="inline-block border-b-2 border-[#4ADE80]/45 pb-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {primaryNavItems.map((item) => (
                <li key={item.to}>
                  <FooterNavLink to={item.to} label={item.label} />
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Product Range matching Catalog Categories */}
          <div>
            <h3 className="inline-block border-b-2 border-[#4ADE80]/45 pb-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white">
              Product Range
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {productRangeLinks.map((item) => (
                <li key={item.label}>
                  <FooterNavLink to={item.to} label={item.label} />
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Manufacturing & Supply Services */}
          <div>
            <h3 className="inline-block border-b-2 border-[#4ADE80]/45 pb-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {enabledServices.map((service) => (
                <li key={service.id}>
                  <FooterNavLink to={`/services#${service.slug}`} label={service.title} />
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Contact Information */}
          <div>
            <h3 className="inline-block border-b-2 border-[#4ADE80]/45 pb-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                <span>
                  {companyConfig.contact.addressLine}
                  <br />
                  {companyConfig.contact.cityRegion}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                {companyConfig.contact.phoneHref ? (
                  <a
                    href={companyConfig.contact.phoneHref}
                    className="transition-colors hover:text-white"
                  >
                    {companyConfig.contact.phoneDisplay}
                  </a>
                ) : (
                  <span>{companyConfig.contact.phoneDisplay}</span>
                )}
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                {companyConfig.contact.emailHref ? (
                  <a
                    href={companyConfig.contact.emailHref}
                    className="transition-colors hover:text-white"
                  >
                    {companyConfig.contact.emailDisplay}
                  </a>
                ) : (
                  <span>{companyConfig.contact.emailDisplay}</span>
                )}
              </li>
              {companyConfig.contact.businessHours.length > 0 && (
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                  <div className="space-y-0.5">
                    {companyConfig.contact.businessHours.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </div>
                </li>
              )}
            </ul>

            {companyConfig.contact.whatsappNumber && (
              <a
                href={`https://wa.me/${companyConfig.contact.whatsappNumber.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-all hover:border-[#4ADE80] hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
                <span>Connect via WhatsApp</span>
              </a>
            )}
          </div>
        </div>

        {/* Bottom Legal & Social Row */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-8 text-xs text-slate-400 md:flex-row">
          <p>
            &copy; {currentYear} {companyConfig.legal.copyrightHolder}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 md:justify-end">
            <div className="flex flex-wrap items-center justify-center gap-6">
              <Link to="/privacy-policy" className="transition-colors hover:text-white">
                Privacy Policy
              </Link>
              <Link to="/terms-and-conditions" className="transition-colors hover:text-white">
                Terms and Conditions
              </Link>
              <Link to="/contact" className="transition-colors hover:text-white">
                Request Quote
              </Link>
            </div>

            <SocialLinksRow
              variant="footer"
              navAriaLabel="Footer Social Links"
              className="border-white/15 sm:border-l sm:pl-6"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}

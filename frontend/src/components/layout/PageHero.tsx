import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/utils/cn';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  backgroundImage?: string;
  breadcrumbs?: { label: string; to?: string }[];
  actions?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  backgroundImage,
  breadcrumbs,
  actions,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#DCEAE2] bg-gradient-to-br from-[#F7FCF9] via-white to-[#EAF5EE] py-10 text-[#0E2419] md:py-12">
      {/* Subtle Architectural Grid */}
      <div
        className="pointer-events-none absolute inset-0 corporate-grid-bg opacity-65"
        aria-hidden="true"
      />

      {/* Top-Right Flowing Emerald Curve */}
      <svg
        viewBox="0 0 520 88"
        preserveAspectRatio="none"
        className="pointer-events-none absolute right-0 top-0 h-10 w-64 select-none sm:h-12 sm:w-96"
        aria-hidden="true"
      >
        <path
          d="M0 0 H520 V54 C440 72 345 14 235 28 C135 41 62 12 0 0 Z"
          fill="#2E8B57"
          fillOpacity="0.82"
        />
        <path
          d="M110 0 H520 V40 C445 55 370 10 275 18 C200 24 150 8 110 0 Z"
          fill="#0E4A28"
        />
      </svg>

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            backgroundImage
              ? 'grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10'
              : 'max-w-3xl',
          )}
        >
          <div className={cn(backgroundImage && 'lg:col-span-7')}>
            {breadcrumbs && breadcrumbs.length > 0 && (
              <nav
                aria-label="Breadcrumb"
                className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-[#DCEAE2] bg-white/95 px-3 py-1 text-xs text-[#5B7466] shadow-sm"
              >
                <Link to="/" className="transition-colors hover:text-[#14532D]">
                  Home
                </Link>
                {breadcrumbs.map((crumb) => (
                  <span key={crumb.label} className="inline-flex items-center gap-1.5">
                    <ChevronRight className="h-3.5 w-3.5 text-[#9BB7A7]" aria-hidden="true" />
                    {crumb.to ? (
                      <Link to={crumb.to} className="transition-colors hover:text-[#14532D]">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className="font-semibold text-[#14532D]">{crumb.label}</span>
                    )}
                  </span>
                ))}
              </nav>
            )}

            <div className="mb-2.5 inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#14532D]">
              <span className="inline-block h-[1.5px] w-7 bg-[#14532D]" aria-hidden="true" />
              <span>{eyebrow}</span>
            </div>

            <h1 className="text-3xl font-bold leading-[1.14] tracking-[-0.02em] text-[#0E2419] sm:text-4xl lg:text-[2.45rem]">
              {title}
            </h1>

            <p className="mt-3.5 max-w-2xl text-[15px] leading-relaxed text-[#3E5247] sm:text-base">
              {description}
            </p>

            <div className="mt-4 h-[2px] w-11 rounded-full bg-[#15803D]" aria-hidden="true" />

            {actions && <div className="mt-6 flex flex-wrap gap-3">{actions}</div>}
          </div>

          {backgroundImage && (
            <div className="lg:col-span-5">
              <div className="relative">
                <div
                  className="pointer-events-none absolute -bottom-2.5 -right-2.5 hidden h-full w-full rounded-2xl bg-[#0E4A28]/90 sm:block"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-2xl border border-[#DCEAE2] bg-white p-1.5 shadow-[0_18px_38px_-16px_rgba(14,74,40,0.22)]">
                  <img
                    src={backgroundImage}
                    alt=""
                    aria-hidden="true"
                    loading="eager"
                    decoding="sync"
                    className="aspect-[16/10] w-full rounded-xl object-cover"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

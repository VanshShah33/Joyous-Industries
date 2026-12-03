import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Handshake,
  Layers,
  LayoutGrid,
  MapPin,
  Package,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { companyConfig } from '@/config/companyConfig';
import { siteImages } from '@/data/media';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { PlaceholderBadge } from '@/components/common/PlaceholderBadge';
import { Reveal } from '@/components/common/Reveal';

interface BrandLineItem {
  name: string;
  detail: string;
  icon: ReactNode;
}

const brandLines: BrandLineItem[] = [
  {
    name: 'JOYO FIX',
    detail: 'Tile & Block Adhesives, Grouts',
    icon: <LayoutGrid className="h-4 w-4 text-white" aria-hidden="true" />,
  },
  {
    name: 'JOYO SHIELD',
    detail: 'Liquid Waterproofing & SBR Latex',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 text-white fill-none stroke-current"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 2.8 5 5.8v5.5c0 4.6 3 8.7 7 10 4-1.3 7-5.4 7-10V5.8l-7-3Z" />
        <path d="M12 8.2s-2.6 2.9-2.6 4.6a2.6 2.6 0 0 0 5.2 0c0-1.7-2.6-4.6-2.6-4.6Z" />
      </svg>
    ),
  },
  {
    name: 'JOYO EPOX',
    detail: 'Epoxy Grouts & Structural Resins',
    icon: <Layers className="h-4 w-4 text-white" aria-hidden="true" />,
  },
];

const previewPacks = [
  {
    src: siteImages.products.joyoFixT4Bag,
    label: 'Adhesives',
    alt: 'JOYO FIX polymer modified tile adhesive 20 kg bag',
  },
  {
    src: siteImages.products.joyoShield7000Cutout,
    label: 'Waterproofing',
    alt: 'JOYO SHIELD 7000 Damp Proof waterproofing bucket',
  },
  {
    src: siteImages.products.joyoEpoxAdhesiveCutout,
    label: 'Epoxy Systems',
    alt: 'JOYO EPOX Part A and Part B resin adhesive twin pack',
  },
];

export function AboutPreview() {
  return (
    <section className="relative overflow-hidden bg-[#FBFDFB] py-16 lg:py-20">
      {/* Top-right Flowing Organic Emerald Accent Wave */}
      <svg
        viewBox="0 0 520 88"
        preserveAspectRatio="none"
        className="pointer-events-none absolute right-0 top-0 h-11 w-72 select-none sm:h-14 sm:w-[420px]"
        aria-hidden="true"
      >
        <path
          d="M0 0 H520 V54 C440 72 345 14 235 28 C135 41 62 12 0 0 Z"
          fill="#2E8B57"
          fillOpacity="0.88"
        />
        <path
          d="M110 0 H520 V40 C445 55 370 10 275 18 C200 24 150 8 110 0 Z"
          fill="#0F4928"
        />
      </svg>

      {/* Bottom-right Architectural Construction Skyline Silhouette */}
      <svg
        viewBox="0 0 420 180"
        className="pointer-events-none absolute bottom-4 right-2 h-36 w-auto select-none text-[#0F4928] opacity-[0.075] sm:h-44"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        aria-hidden="true"
      >
        <path d="M22 178 V96 H72 V178 M34 110 H60 M34 126 H60 M34 142 H60" />
        <path d="M88 178 V62 H148 V178 M102 78 H134 M102 96 H134 M102 114 H134 M102 132 H134" />
        <path d="M164 178 V88 H214 V178 M176 104 H202 M176 122 H202" />
        <path d="M235 178 V24 M235 24 H345 L235 44 M235 24 H192 L235 40 M332 44 V82 H324" />
        <path d="M282 178 V72 H356 V178 M298 90 H340 M298 110 H340 M298 130 H340" />
        <path d="M368 178 V48 H406 V178" />
      </svg>

      {/* Bottom Full-Width Undulating Forest Wave */}
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-8 w-full select-none sm:h-11"
        aria-hidden="true"
      >
        <path
          d="M0 16 C280 56 640 52 980 28 C1190 13 1340 6 1440 20 V72 H0 Z"
          fill="#2D8C4E"
          fillOpacity="0.72"
        />
        <path
          d="M0 30 C320 62 720 60 1120 34 C1280 24 1380 22 1440 34 V72 H0 Z"
          fill="#0E4A28"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Showcase: Forest Pillar + Site Trowel Photo + Packaging Shelf */}
          <Reveal className="lg:col-span-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
              {/* Deep Forest Brand Pillar Card */}
              <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#0E4A28] via-[#135530] to-[#09361C] p-5 text-white shadow-[0_18px_38px_-14px_rgba(9,54,28,0.42)] sm:col-span-5">
                <div className="relative z-10">
                  <div className="flex w-full items-center justify-center rounded-xl bg-white px-4 py-3 shadow-sm">
                    <img
                      src={siteImages.brandLogo}
                      alt={companyConfig.company.name}
                      width={1024}
                      height={873}
                      loading="lazy"
                      className="h-14 w-auto object-contain"
                    />
                  </div>

                  <div className="mt-5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-emerald-100/80">
                    Three Core Lines
                  </div>

                  <ul className="mt-3 divide-y divide-white/15">
                    {brandLines.map((line) => (
                      <li key={line.name} className="flex items-start gap-3 py-3.5 first:pt-2 last:pb-2">
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10">
                          {line.icon}
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-bold tracking-wide text-white">
                            {line.name}
                          </div>
                          <div className="mt-0.5 text-[11px] leading-snug text-emerald-100/80">
                            {line.detail}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 mt-4 flex items-center justify-between gap-2 border-t border-white/15 pt-3.5 text-[11px] text-emerald-50/90">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <MapPin className="h-3.5 w-3.5 text-[#86EFAC]" aria-hidden="true" />
                    Ahmedabad
                  </span>
                  <span className="h-4 w-px bg-white/20" aria-hidden="true" />
                  <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#86EFAC]" aria-hidden="true" />
                    ISO 9001:2015
                  </span>
                </div>
              </div>

              {/* Right Collage Column: Clean Trowel Application Photo + Studio Shelf Packaging */}
              <div className="flex flex-col gap-4 sm:col-span-7">
                <div className="overflow-hidden rounded-2xl border border-[#DCEAE2] bg-white shadow-[0_12px_28px_-12px_rgba(15,35,26,0.18)]">
                  <OptimizedImage
                    src={siteImages.applications.aboutTrowelSite}
                    alt="Craftsman spreading polymer tile adhesive with notched steel trowel"
                    aspectClassName="aspect-[16/10]"
                    className="transition-transform duration-500 hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between rounded-2xl border border-[#DCEAE2] bg-white p-5 shadow-[0_12px_30px_-14px_rgba(15,35,26,0.12)]">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#14532D]">
                      Product Packaging
                    </span>
                    <Link
                      to="/products"
                      className="text-xs font-semibold text-[#14532D] transition-colors hover:text-[#15803D]"
                    >
                      Catalog &rarr;
                    </Link>
                  </div>

                  <div className="mt-4 grid grid-cols-3 items-end gap-3">
                    {previewPacks.map((pack) => (
                      <Link
                        key={pack.label}
                        to="/products"
                        className="group/pack flex flex-col items-center text-center"
                      >
                        <div className="relative flex h-24 w-full items-end justify-center px-1 pb-1.5">
                          <img
                            src={pack.src}
                            alt={pack.alt}
                            loading="lazy"
                            className="relative z-10 max-h-[86px] w-auto object-contain drop-shadow-[0_6px_10px_rgba(15,35,26,0.15)] transition-transform duration-300 group-hover/pack:-translate-y-1 group-hover/pack:scale-105"
                          />
                          <span
                            className="pointer-events-none absolute bottom-0.5 h-1.5 w-14 rounded-full bg-[#0F231A]/10 blur-[2px]"
                            aria-hidden="true"
                          />
                        </div>
                        <span className="mt-2 text-[11.5px] font-medium leading-tight text-[#2A3B32] group-hover/pack:text-[#15803D]">
                          {pack.label}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Editorial Narrative, Short Accent Line, Mission/Vision & CTAs */}
          <Reveal delay={0.06} className="lg:col-span-6">
            <div className="mb-3 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#14532D]">
              <span className="inline-block h-[1.5px] w-7 bg-[#14532D]" aria-hidden="true" />
              <span>{companyConfig.company.aboutLabel}</span>
            </div>

            <h2 className="text-3xl font-bold leading-[1.14] tracking-[-0.02em] text-[#0E2419] sm:text-[2.25rem]">
              {companyConfig.company.aboutHeading}
            </h2>

            {companyConfig.company.isProfilePlaceholder && (
              <div className="mt-3">
                <PlaceholderBadge label="Editable Company Profile — Configure in companyConfig.ts" />
              </div>
            )}

            <p className="mt-4 text-[15px] leading-[1.68] text-[#3E5247] sm:text-base">
              {companyConfig.company.aboutSummary}
            </p>

            <div className="mt-4 h-[2px] w-11 rounded-full bg-[#15803D]" aria-hidden="true" />

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#DCEAE2] bg-gradient-to-br from-white via-[#FAFDFB] to-[#EDF6F0] p-5 shadow-[0_8px_22px_-12px_rgba(15,35,26,0.1)] transition-colors hover:border-[#15803D]/40">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F4928] text-white shadow-sm">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-[15px] font-bold text-[#0E2419]">Our Mission</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#42584C]">
                  {companyConfig.company.mission}
                </p>
              </div>

              <div className="rounded-2xl border border-[#DCEAE2] bg-gradient-to-br from-white via-[#FAFDFB] to-[#EDF6F0] p-5 shadow-[0_8px_22px_-12px_rgba(15,35,26,0.1)] transition-colors hover:border-[#15803D]/40">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center text-[#0F4928]">
                    <Handshake className="h-8 w-8" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <h3 className="text-[15px] font-bold text-[#0E2419]">Our Vision</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#42584C]">
                  {companyConfig.company.vision}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <Link
                to="/about"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#0F4928] px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#14532D]"
              >
                <span>Read More About Us</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/products"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#2A4235]/35 bg-white px-5 text-sm font-semibold text-[#0E2419] transition-colors hover:border-[#14532D] hover:bg-[#F4FAF6]"
              >
                <Package className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
                <span>Our Products</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

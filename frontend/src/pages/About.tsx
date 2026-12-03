import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Compass,
  Expand,
  Handshake,
  Mail,
  MapPin,
  Package,
  Phone,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react';
import { companyConfig } from '@/config/companyConfig';
import { siteImages } from '@/data/media';
import { CTASection } from '@/components/home/CTASection';
import { LightboxModal } from '@/components/gallery/LightboxModal';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { PlaceholderBadge } from '@/components/common/PlaceholderBadge';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeader } from '@/components/common/SectionHeader';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const coreValues = [
  {
    code: '01 · FORMULATION',
    title: 'Formulation Consistency',
    description:
      'Disciplined proportioning of binders, polymers, and specialty resins for uniform site workability.',
    icon: Target,
  },
  {
    code: '02 · QUALITY CONTROL',
    title: 'ISO 9001:2015 Quality',
    description:
      'Proactive inspection checkpoints across raw material intake, batch blending, and final pack sealing.',
    icon: ShieldCheck,
  },
  {
    code: '03 · PARTNERSHIP',
    title: 'Partner Transparency',
    description:
      'Clear communication on product grade selection, dispatch schedules, and Technical Data Sheets.',
    icon: Handshake,
  },
  {
    code: '04 · INNOVATION',
    title: 'Nextgen Chemistry',
    description:
      'Continuous focus on modern polymer bonding, waterproofing reliability, and moisture-safe packaging.',
    icon: Award,
  },
];

const productEcosystems = [
  {
    code: '01 · ADHESIVES & GROUTS',
    brand: 'JOYO FIX',
    tagline: 'Polymer-Modified Dry-Mix Bonding',
    detail:
      'Polymer-modified T1–T4 tile adhesives, thin-bed block jointing mortar, and cementitious polymer tile grouts.',
    highlights: [
      'Grades T1 6001 through T4 6004 in Grey & White',
      '40 kg AAC & concrete block jointing adhesive mortar',
      '1 kg polymerised cement tile joint grout pouches',
    ],
    packaging: '20 kg / 40 kg Bags · 1 kg Pouches',
    imageUrl: siteImages.products.joyoFixT4Bag,
    imageAlt: 'JOYO FIX polymer modified tile adhesive 20 kg bag',
    query: 'Tile & Block Adhesives',
  },
  {
    code: '02 · WATERPROOFING',
    brand: 'JOYO SHIELD',
    tagline: 'Elastomeric & SBR Moisture Protection',
    detail:
      'Liquid-applied elastomeric membranes, damp-wall barrier coatings, and SBR latex bonding emulsions.',
    highlights: [
      '7000 Damp Proof single-component roof waterproofing membrane',
      '7002 SBR LTX bonding & structural waterproofing emulsion',
      '7003 Damp Guard interior & exterior masonry wall barrier',
    ],
    packaging: 'Factory-Sealed Industrial Buckets',
    imageUrl: siteImages.products.joyoShield7000Cutout,
    imageAlt: 'JOYO SHIELD 7000 Damp Proof liquid waterproofing bucket',
    query: 'Waterproofing Solutions',
  },
  {
    code: '03 · EPOXY SYSTEMS',
    brand: 'JOYO EPOX',
    tagline: 'Two-Component Structural Resin & Grouting',
    detail:
      'High-strength two-part resin & hardener adhesives and stain-resistant epoxy tile grouts for demanding substrates.',
    highlights: [
      'Part A resin & Part B hardener for stone, metal, glass & ceramic',
      'Stain-resistant epoxy tile grout for wet & commercial zones',
      'Industrial twin jerrycan sets & workshop twin bottle packs',
    ],
    packaging: 'Twin Bottles · Jerrycans · Buckets',
    imageUrl: siteImages.products.joyoEpoxAdhesiveCutout,
    imageAlt: 'JOYO EPOX Part A resin and Part B hardener bottles',
    query: 'Resins & Epoxy Polymers',
  },
];

const fieldMetrics = [
  {
    value: '550+',
    label: 'Happy Clients',
    detail: 'Builders, dealers & contractor partners served reliably',
    icon: Users,
  },
  {
    value: '320+',
    label: 'Projects',
    detail: 'Residential, commercial & structural installations supplied',
    icon: Building2,
  },
  {
    value: '12+',
    label: 'Products',
    detail: 'Tile adhesives, grouts, waterproofing membranes & epoxies',
    icon: Package,
  },
];

export default function About() {
  useDocumentTitle({
    title: 'About Us',
    description:
      'Learn about Joyous Industries — Nextgen Chemistry manufacturer of JOYO FIX adhesives, JOYO SHIELD waterproofing, and JOYO EPOX epoxy resins in Ahmedabad, Gujarat.',
    path: '/about',
  });

  const [certLightboxOpen, setCertLightboxOpen] = useState(false);
  const [activeEcoIndex, setActiveEcoIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeEco = productEcosystems[activeEcoIndex];

  const hasVerifiedHistory = !companyConfig.company.historyNote
    .trim()
    .startsWith('[Editable');

  return (
    <>
      {/* Company Overview */}
      <section className="section-padding bg-white">
        <h1 className="sr-only">About Joyous Industries — Nextgen Chemistry</h1>
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left: Framed Plant Showcase with Attached Brand & ISO Bar */}
            <Reveal className="lg:col-span-6">
              <div className="relative">
                <div
                  className="pointer-events-none absolute -bottom-3 -left-3 hidden h-full w-full rounded-2xl bg-[#0E4A28]/90 sm:block"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-2xl border border-[#DCEAE2] bg-white p-2 shadow-[0_18px_38px_-16px_rgba(14,74,40,0.2)]">
                  <OptimizedImage
                    src={siteImages.aboutFacility}
                    alt="Construction chemical blending vessels and ISO 9001:2015 adhesive batch testing at the Ahmedabad facility"
                    aspectClassName="aspect-[16/10]"
                    className="rounded-xl"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3 px-3 pb-2 pt-3.5">
                    <div className="flex items-center gap-3">
                      <img
                        src={siteImages.brandLogo}
                        alt={`${companyConfig.company.name} — ${companyConfig.company.tagline}`}
                        width={1024}
                        height={873}
                        loading="lazy"
                        className="h-9 w-auto object-contain"
                      />
                      <span className="hidden h-5 w-px bg-[#DCEAE2] sm:inline-block" aria-hidden="true" />
                      <span className="hidden text-xs font-medium text-[#4A5E53] sm:inline-block">
                        Ahmedabad Facility
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCEAE2] bg-[#F4FAF6] px-3 py-1 text-[11px] font-semibold text-[#14532D]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                      <span>ISO 9001:2015 Certified</span>
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right: Editorial Narrative & Architectural Plant Contact Card */}
            <Reveal delay={0.08} className="lg:col-span-6">
              <SectionHeader
                eyebrow="Company Overview"
                title={companyConfig.company.aboutHeading}
              />

              {companyConfig.company.isProfilePlaceholder && (
                <div className="mt-3">
                  <PlaceholderBadge label="Editable Corporate Overview — Configure in companyConfig.ts" />
                </div>
              )}

              <p className="mt-4 text-[15px] leading-[1.7] text-[#3E5247] sm:text-base">
                {companyConfig.company.aboutSummary}
              </p>
              <p className="mt-3.5 text-[15px] leading-[1.7] text-[#4A5E53] sm:text-base">
                {companyConfig.company.aboutExtended}
              </p>

              <div className="mt-4 h-[2px] w-11 rounded-full bg-[#15803D]" aria-hidden="true" />

              {/* Architectural Facility & Contact Ledger */}
              <div className="mt-6 rounded-xl border border-[#DCEAE2] border-l-4 border-l-[#0E4A28] bg-[#FAFDFB] p-5 shadow-sm">
                <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#14532D]">
                  Manufacturing Facility &amp; Direct Desk
                </div>

                <div className="mt-3.5 flex items-start gap-3 text-sm text-[#0E2419]">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#DCEAE2] bg-white text-[#14532D]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="leading-relaxed text-[#3E5247]">
                    {companyConfig.contact.addressLine} {companyConfig.contact.cityRegion}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-[#E6F0EA] pt-3.5 text-sm">
                  {companyConfig.contact.phoneHref && (
                    <a
                      href={companyConfig.contact.phoneHref}
                      className="inline-flex items-center gap-2 font-semibold text-[#14532D] transition-colors hover:text-[#15803D]"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#ECFDF5] text-[#15803D]">
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{companyConfig.contact.phoneDisplay}</span>
                    </a>
                  )}
                  {companyConfig.contact.emailHref && (
                    <a
                      href={companyConfig.contact.emailHref}
                      className="inline-flex items-center gap-2 font-semibold text-[#14532D] transition-colors hover:text-[#15803D]"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#ECFDF5] text-[#15803D]">
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{companyConfig.contact.emailDisplay}</span>
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Product Ecosystems (or Verified Company Milestones when configured) */}
      <section className="section-padding border-y border-[#DCEAE2] bg-[#F4FAF6]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          {hasVerifiedHistory ? (
            <div className="mx-auto max-w-4xl rounded-2xl border border-[#DCEAE2] bg-white p-8 shadow-sm sm:p-10">
              <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#14532D]">
                <span className="inline-block h-[1.5px] w-7 bg-[#14532D]" aria-hidden="true" />
                <span>Our History &amp; Evolution</span>
              </div>
              <h2 className="mt-3 text-2xl font-bold text-[#0E2419] sm:text-3xl">
                Company Milestones &amp; Growth Background
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E5247]">
                {companyConfig.company.historyNote}
              </p>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <SectionHeader
                  eyebrow="Our Brand Architecture"
                  title="Three Focused Chemical Ecosystems"
                  description="Structured formulations serving tile contractors, waterproofers, and industrial dealers across Gujarat and regional markets."
                />

                {/* Animated Ecosystem Selector Tabs */}
                <div
                  role="tablist"
                  aria-label="Product Ecosystem Divisions"
                  className="inline-flex shrink-0 flex-wrap items-center gap-1 rounded-full border border-[#DCEAE2] bg-white p-1.5 shadow-sm"
                >
                  {productEcosystems.map((item, idx) => {
                    const isActive = idx === activeEcoIndex;
                    return (
                      <button
                        key={item.brand}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveEcoIndex(idx)}
                        className={`relative rounded-full px-4 py-2 text-xs font-bold tracking-wide transition-colors ${
                          isActive
                            ? 'text-white'
                            : 'text-[#3E5247] hover:text-[#14532D]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="ecosystem-tab-indicator"
                            transition={
                              prefersReducedMotion
                                ? { duration: 0 }
                                : { type: 'spring', stiffness: 420, damping: 34 }
                            }
                            className="absolute inset-0 rounded-full bg-[#0E4A28] shadow-sm"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">{item.brand}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Animated Interactive Brand Showcase Stage */}
              <div
                role="tabpanel"
                aria-label={activeEco.brand}
                className="mt-8 overflow-hidden rounded-2xl border border-[#DCEAE2] bg-white shadow-[0_18px_40px_-18px_rgba(14,74,40,0.18)]"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeEco.brand}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="grid grid-cols-1 items-center lg:grid-cols-12"
                  >
                    {/* Left Studio Packaging Stage */}
                    <div className="relative flex min-h-[280px] items-center justify-center border-b border-[#E6F0EA] bg-gradient-to-br from-[#F7FCF9] via-[#EDF6F0] to-[#E2EFE7] p-8 sm:min-h-[320px] lg:col-span-5 lg:border-b-0 lg:border-r">
                      <span className="absolute left-5 top-5 rounded-full border border-[#DCEAE2] bg-white/95 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#14532D] shadow-sm">
                        {activeEco.code}
                      </span>

                      <div className="relative flex flex-col items-center">
                        <motion.img
                          key={activeEco.imageUrl}
                          src={activeEco.imageUrl}
                          alt={activeEco.imageAlt}
                          initial={prefersReducedMotion ? false : { scale: 0.94, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                          className="relative z-10 h-52 w-auto object-contain drop-shadow-[0_14px_22px_rgba(14,74,40,0.18)] sm:h-60"
                        />
                        <span
                          className="pointer-events-none mt-2 h-2.5 w-32 rounded-full bg-[#0E4A28]/14 blur-[3px]"
                          aria-hidden="true"
                        />
                      </div>

                      <span className="absolute bottom-5 left-5 rounded-full border border-[#DCEAE2] bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#3E5247]">
                        {activeEco.packaging}
                      </span>
                    </div>

                    {/* Right Editorial Specification Panel */}
                    <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                      <div>
                        <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#15803D]">
                          {activeEco.tagline}
                        </div>
                        <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#0E2419] sm:text-3xl">
                          {activeEco.brand}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#42584C] sm:text-base">
                          {activeEco.detail}
                        </p>

                        <ul className="mt-6 space-y-2.5 border-t border-[#E6F0EA] pt-5 text-sm text-[#0E2419]">
                          {activeEco.highlights.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2.5">
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6F0EA] pt-5">
                        <Link
                          to={`/products?category=${encodeURIComponent(activeEco.query)}`}
                          className="group inline-flex h-11 items-center gap-2 rounded-full bg-[#0E4A28] px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#15803D]"
                        >
                          <span>Explore {activeEco.brand}</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>

                        <div className="flex items-center gap-2 text-xs font-medium text-[#5B7466]">
                          <span>
                            0{activeEcoIndex + 1} / 0{productEcosystems.length}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-white">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Purpose & Direction"
            title="Guided by Quality, Engineered for Field Trust"
          />

          <div className="mt-9 grid grid-cols-1 overflow-hidden rounded-2xl border border-[#DCEAE2] shadow-[0_18px_40px_-18px_rgba(14,74,40,0.2)] lg:grid-cols-12">
            {/* Left Half: Mission (Warm Light Studio) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col justify-between border-b border-[#DCEAE2] bg-gradient-to-br from-white via-[#FAFDFB] to-[#EEF7F1] p-7 sm:p-9 lg:col-span-6 lg:border-b-0 lg:border-r"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5B7466]">
                    01 · Our Purpose
                  </span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0E4A28] text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                <h2 className="mt-6 text-2xl font-bold tracking-tight text-[#0E2419] sm:text-[1.7rem]">
                  Our Mission
                </h2>
                <p className="mt-3 text-base font-medium leading-relaxed text-[#2A3B32] sm:text-[17px]">
                  {companyConfig.company.mission}
                </p>
                <div className="mt-5 h-[2px] w-11 rounded-full bg-[#15803D]" aria-hidden="true" />
              </div>

              <ul className="mt-6 space-y-2 border-t border-[#DCEAE2] pt-5 text-xs font-medium text-[#42584C]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#15803D]" aria-hidden="true" />
                  <span>ISO 9001:2015 aligned batch inspection across every pack</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#15803D]" aria-hidden="true" />
                  <span>Consistent site workability, bond strength, and waterproof seal</span>
                </li>
              </ul>
            </motion.div>

            {/* Right Half: Vision (Deep Pine Gradient) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0E4A28] via-[#135530] to-[#0A381D] p-7 text-white sm:p-9 lg:col-span-6"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A7E3BC]/90">
                    02 · Long-Term Direction
                  </span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#86EFAC] transition-transform duration-300 group-hover:scale-105">
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                <h2 className="mt-6 text-2xl font-bold tracking-tight text-white sm:text-[1.7rem]">
                  Our Vision
                </h2>
                <p className="mt-3 text-base font-medium leading-relaxed text-emerald-50 sm:text-[17px]">
                  {companyConfig.company.vision}
                </p>
                <div className="mt-5 h-[2px] w-11 rounded-full bg-[#4ADE80]" aria-hidden="true" />
              </div>

              <ul className="relative z-10 mt-6 space-y-2 border-t border-white/15 pt-5 text-xs font-medium text-emerald-100/90">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                  <span>Dependable dealer and contractor supply from Ahmedabad</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                  <span>Focused advancement across adhesives, membranes &amp; epoxy chemistry</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values — Progressive Vertical Rail Representation */}
      <section className="section-padding border-y border-[#DCEAE2] bg-[#F4FAF6]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Sticky Editorial Anchor */}
            <Reveal className="lg:sticky lg:top-28 lg:col-span-4">
              <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#14532D]">
                <span className="inline-block h-[1.5px] w-7 bg-[#14532D]" aria-hidden="true" />
                <span>Core Values</span>
              </div>

              <h2 className="mt-3 text-3xl font-bold leading-[1.15] tracking-[-0.02em] text-[#0E2419]">
                Principles Guiding Every Production Run
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#42584C] sm:text-base">
                Every raw binder intake, polymer blend, and dispatch schedule at our Ahmedabad
                plant operates around measurable repeatability and direct B2B accountability.
              </p>

              <div className="mt-5 h-[2px] w-11 rounded-full bg-[#15803D]" aria-hidden="true" />

              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#C7DFD0] bg-white px-4 py-2 text-xs font-semibold text-[#14532D] shadow-sm">
                <ShieldCheck className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                <span>ISO 9001:2015 Aligned Operations</span>
              </div>
            </Reveal>

            {/* Right: Staggered Animated Vertical Milestone Rail */}
            <div className="relative space-y-5 pl-10 before:absolute before:bottom-6 before:left-[15px] before:top-6 before:w-[1.5px] before:bg-gradient-to-b before:from-[#15803D] before:via-[#86EFAC] before:to-[#DCEAE2] sm:pl-12 lg:col-span-8">
              {coreValues.map((value, idx) => {
                const Icon = value.icon;
                const stepNum = String(idx + 1).padStart(2, '0');
                return (
                  <motion.div
                    key={value.title}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.42,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-10 top-6 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#15803D] bg-white text-[11px] font-bold text-[#14532D] shadow-sm transition-colors duration-200 group-hover:bg-[#0E4A28] group-hover:text-white sm:-left-12"
                    >
                      {stepNum}
                    </span>

                    <div className="flex flex-col gap-4 rounded-2xl border border-[#DCEAE2] bg-white p-6 shadow-sm transition-all duration-300 group-hover:translate-x-1 group-hover:border-[#15803D]/50 group-hover:shadow-[0_14px_30px_-14px_rgba(14,74,40,0.18)] sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0">
                        <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#5B7466]">
                          {value.code}
                        </span>
                        <h3 className="mt-1 text-lg font-bold text-[#0E2419]">
                          {value.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#4A5E53]">
                          {value.description}
                        </p>
                      </div>

                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DCEAE2] bg-[#F4FAF6] text-[#14532D] transition-colors duration-200 group-hover:border-[#0E4A28] group-hover:bg-[#0E4A28] group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Manufacturing Expertise & Infrastructure Highlights */}
      <section className="section-padding bg-white">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Reveal className="h-full">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#DCEAE2] bg-white p-7 shadow-[0_12px_30px_-16px_rgba(14,74,40,0.14)] sm:p-8">
                <div>
                  <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#14532D]">
                    <span className="inline-block h-[1.5px] w-6 bg-[#14532D]" aria-hidden="true" />
                    <span>Manufacturing Expertise</span>
                  </div>
                  <h2 className="mt-2.5 text-2xl font-bold leading-snug text-[#0E2419] lg:min-h-[4rem]">
                    Formulation &amp; Packaging Execution Across Product Lines
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A5E53] lg:min-h-[3.25rem]">
                    From raw binder grading and polymer blending through liquid compounding and
                    moisture-protected packaging, operations follow clear batch traceability.
                  </p>

                  <div className="mt-5 overflow-hidden rounded-xl border border-[#DCEAE2] bg-[#F4FAF6]">
                    <OptimizedImage
                      src={siteImages.productionAssembly}
                      alt="Automated polymer blending and formulation manufacturing line"
                      aspectClassName="aspect-[16/9]"
                    />
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm text-[#0E2419]">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                      <span>Dry-mortar polymer blending for T1–T4 tile adhesives, block mortar &amp; grouts</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                      <span>Liquid waterproofing membrane dispersion and two-component epoxy filling</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                      <span>Pre-dispatch weight, seal, and batch verification backed by ISO 9001:2015</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6F0EA] pt-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="flex items-center gap-2 rounded-full border border-[#DCEAE2] bg-[#F4FAF6] px-3 py-1">
                      <img
                        src={siteImages.badges.iso9001}
                        alt="Certified ISO 9001:2015 Company"
                        width={200}
                        height={200}
                        loading="lazy"
                        className="h-6 w-6 object-contain"
                      />
                      <span className="text-[11px] font-bold text-[#14532D]">
                        ISO 9001:2015
                      </span>
                    </div>
                    <div className="flex items-center gap-2 rounded-full border border-[#DCEAE2] bg-[#F4FAF6] px-3 py-1">
                      <img
                        src={siteImages.badges.bestBrand}
                        alt="The Best Brand Emblem"
                        width={228}
                        height={200}
                        loading="lazy"
                        className="h-6 w-auto object-contain"
                      />
                      <span className="text-[11px] font-bold text-[#14532D]">
                        The Best Brand
                      </span>
                    </div>
                  </div>

                  <Link
                    to="/products"
                    className="group inline-flex items-center gap-1.5 rounded-full border border-[#C7DFD0] bg-[#F4FAF6] px-4 py-1.5 text-xs font-semibold text-[#14532D] transition-colors hover:border-[#0E4A28] hover:bg-[#0E4A28] hover:text-white"
                  >
                    <span>Explore Catalog</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="h-full">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#DCEAE2] bg-white p-7 shadow-[0_12px_30px_-16px_rgba(14,74,40,0.14)] sm:p-8">
                <div>
                  <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#14532D]">
                    <Building2 className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                    <span>Infrastructure Highlights</span>
                  </div>
                  <h2 className="mt-2.5 text-2xl font-bold leading-snug text-[#0E2419] lg:min-h-[4rem]">
                    Purpose-Organized Chemical Production &amp; Storage Bays
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A5E53] lg:min-h-[3.25rem]">
                    Dedicated zones separate dry-mix blending, liquid waterproofing &amp; resin
                    compounding, batch testing, and moisture-protected palletized storage.
                  </p>

                  <div className="mt-5 overflow-hidden rounded-xl border border-[#DCEAE2] bg-[#F4FAF6]">
                    <OptimizedImage
                      src={siteImages.infrastructureWarehouse}
                      alt="Organized warehouse and production logistics racks"
                      aspectClassName="aspect-[16/9]"
                    />
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm text-[#0E2419]">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                      <span>Segregated dry powder mixing lines for dust-controlled batch repeatability</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                      <span>Moisture-protected bag &amp; pail staging bays for regional wholesale dispatch</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                      <span>Coordinated dealer loading schedules from Thakkarbapanagar, Ahmedabad</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6F0EA] pt-5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCEAE2] bg-[#F4FAF6] px-3 py-1.5 text-[11px] font-semibold text-[#14532D]">
                    <MapPin className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                    <span>Thakkarbapanagar, Ahmedabad</span>
                  </span>

                  <Link
                    to="/infrastructure"
                    className="group inline-flex items-center gap-1.5 rounded-full border border-[#C7DFD0] bg-[#F4FAF6] px-4 py-1.5 text-xs font-semibold text-[#14532D] transition-colors hover:border-[#0E4A28] hover:bg-[#0E4A28] hover:text-white"
                  >
                    <span>Inspect Facility Infrastructure</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Quality Certification & HD ISO Certificate Showcase */}
      <section
        id="quality-certification"
        className="section-padding border-y border-[#DCEAE2] bg-[#F4FAF6]"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left: Crisp Full HD ISO 9001:2015 Certificate Frame */}
            <Reveal className="lg:col-span-5">
              <div className="relative mx-auto max-w-[420px] lg:mx-0">
                <div
                  className="pointer-events-none absolute -bottom-3 -right-3 hidden h-full w-full rounded-2xl bg-[#0E4A28]/90 sm:block"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => setCertLightboxOpen(true)}
                  aria-label="Inspect full HD ISO 9001:2015 Certificate"
                  className="group relative block w-full overflow-hidden rounded-2xl border border-[#DCEAE2] bg-white p-2.5 text-left shadow-[0_20px_42px_-16px_rgba(14,74,40,0.24)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D]"
                >
                  <img
                    src={siteImages.badges.isoCertificate}
                    alt="ISO 9001:2015 Quality Management Certificate for Joyous Industries"
                    width={1302}
                    height={1800}
                    loading="lazy"
                    className="h-auto w-full rounded-xl bg-white object-contain"
                  />
                  <span className="absolute bottom-5 right-5 inline-flex items-center gap-1.5 rounded-full bg-[#0E4A28]/90 px-3.5 py-1.5 text-xs font-semibold text-white shadow-md backdrop-blur-sm transition-colors group-hover:bg-[#15803D]">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View HD Certificate</span>
                  </span>
                </button>
              </div>
            </Reveal>

            {/* Right: Verified Certification Metadata & Controls */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <SectionHeader
                eyebrow="Quality Assurance"
                title="ISO 9001:2015 Certified Quality Management"
                description="Joyous Industries operates a documented Quality Management System independently assessed by TQV Private Limited for manufacturing and supplying epoxy resins and construction chemicals."
              />

              <div className="mt-4 h-[2px] w-11 rounded-full bg-[#15803D]" aria-hidden="true" />

              <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#DCEAE2] bg-[#DCEAE2] shadow-[0_12px_30px_-16px_rgba(14,74,40,0.16)] sm:grid-cols-2">
                <div className="bg-white p-5">
                  <div className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#5B7466]">
                    Certificate Number
                  </div>
                  <div className="mt-1.5 text-lg font-bold tracking-tight text-[#0E4A28] tabular-nums">
                    211010809092
                  </div>
                </div>

                <div className="bg-white p-5">
                  <div className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#5B7466]">
                    Standard Assessed
                  </div>
                  <div className="mt-1.5 text-base font-bold text-[#0E2419]">
                    ISO 9001:2015 Quality Management
                  </div>
                </div>

                <div className="bg-white p-5">
                  <div className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#5B7466]">
                    Certification Body
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-[#0E2419]">
                    TQV Private Limited (ASCAB Accredited)
                  </div>
                </div>

                <div className="bg-white p-5">
                  <div className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#5B7466]">
                    Registered Scope
                  </div>
                  <div className="mt-1.5 text-sm font-semibold leading-snug text-[#0E2419]">
                    Manufacturing &amp; Supply of Epoxy Resins and Construction Chemicals
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setCertLightboxOpen(true)}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#0E4A28] px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#15803D]"
                >
                  <Expand className="h-4 w-4" aria-hidden="true" />
                  <span>Inspect Full HD Certificate</span>
                </button>

                <div className="inline-flex items-center gap-2.5 rounded-full border border-[#DCEAE2] bg-white px-4 py-1.5 shadow-sm">
                  <img
                    src={siteImages.badges.iso9001}
                    alt="Certified ISO 9001:2015 Emblem"
                    width={200}
                    height={200}
                    loading="lazy"
                    className="h-7 w-7 object-contain"
                  />
                  <span className="text-xs font-semibold text-[#14532D]">
                    Certificate #211010809092 · TQV
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Field Footprint & Track Record (550+ / 320+ / 12+) */}
      <section className="relative overflow-hidden bg-[#0E4A28] py-16 text-white lg:py-20">
        <img
          src={siteImages.applications.floorTileFixing}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A381D]/95 via-[#0E4A28]/90 to-[#135530]/92"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#86EFAC]">
              <span className="inline-block h-[1.5px] w-7 bg-[#86EFAC]" aria-hidden="true" />
              <span>Proven Field Footprint</span>
              <span className="inline-block h-[1.5px] w-7 bg-[#86EFAC]" aria-hidden="true" />
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Trusted Across Real Construction Sites
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-emerald-100/85 sm:text-base">
              Consistent batch quality and dependable dispatch supporting builders, applicators,
              and wholesale dealers across residential and commercial projects.
            </p>
          </div>

          <Reveal className="mt-10">
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/15 shadow-2xl backdrop-blur-sm sm:grid-cols-3">
              {fieldMetrics.map((metric) => {
                const Icon = metric.icon;
                return (
                  <div
                    key={metric.label}
                    className="flex flex-col items-center bg-[#0D4324]/85 px-6 py-8 text-center transition-colors hover:bg-[#11522D]/90"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#86EFAC]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="mt-4 text-4xl font-extrabold tracking-tight text-white tabular-nums sm:text-[2.75rem]">
                      {metric.value}
                    </div>
                    <div className="mt-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#86EFAC]">
                      {metric.label}
                    </div>
                    <p className="mt-2 max-w-xs text-xs leading-relaxed text-emerald-100/80">
                      {metric.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Commitment to Customers */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-[1320px] px-4 text-center sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#14532D]">
              <span className="inline-block h-[1.5px] w-7 bg-[#14532D]" aria-hidden="true" />
              <span>B2B Reliability</span>
              <span className="inline-block h-[1.5px] w-7 bg-[#14532D]" aria-hidden="true" />
            </div>
            <h2 className="mt-3 text-2xl font-bold text-[#0E2419] sm:text-3xl">
              Our Commitment to Industrial Customers
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4A5E53]">
              Every B2B engagement is backed by responsive communication, honest lead-time
              planning, specification compliance, and consistent post-delivery support.
            </p>
          </div>
        </div>
      </section>

      <CTASection />

      <LightboxModal
        items={[
          {
            id: 'iso-9001-certificate',
            title: 'ISO 9001:2015 Certificate of Registration — Joyous Industries',
            caption:
              'Certificate No. 211010809092 issued by TQV Private Limited covering Manufacturing & Supply of Epoxy Resins and Construction Chemicals.',
            category: 'Quality Certification',
            imageUrl: siteImages.badges.isoCertificate,
          },
        ]}
        activeIndex={certLightboxOpen ? 0 : null}
        onClose={() => setCertLightboxOpen(false)}
        onNavigate={() => {}}
      />
    </>
  );
}

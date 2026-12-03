import {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { Link } from 'react-router-dom';
import { MotionConfigContext, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, PhoneCall } from 'lucide-react';
import { companyConfig } from '@/config/companyConfig';
import { siteImages } from '@/data/media';
import { cn } from '@/utils/cn';

interface HeroSlide {
  id: string;
  label: string;
  eyebrow: string;
  heading: string;
  description: string;
  isPrimaryHeading?: boolean;
  primaryCta: { label: string; to: string };
  secondaryCta: { label: string; to: string };
  imageUrl: string;
  imageAlt: string;
  width: number;
  height: number;
  imgClassName: string;
  loading: 'eager' | 'lazy';
  decoding: 'sync' | 'async';
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'overview',
    label: 'Nextgen Chemistry Built to Bond & Protect',
    eyebrow: companyConfig.company.eyebrow,
    heading: companyConfig.company.heroHeading,
    description: companyConfig.company.heroDescription,
    isPrimaryHeading: true,
    primaryCta: { label: 'Explore Our Products', to: '/products' },
    secondaryCta: { label: 'Contact Our Team', to: '/contact' },
    imageUrl: siteImages.homeBanner,
    imageAlt:
      'Joyous Industries construction banner showcasing JOYO FIX tile adhesives, JOYO SHIELD waterproofing buckets, and JOYO EPOX systems',
    width: 1600,
    height: 770,
    imgClassName:
      'block aspect-[2048/986] w-full object-cover object-center md:aspect-auto md:h-full md:object-right-bottom',
    loading: 'eager',
    decoding: 'sync',
  },
  {
    id: 'tile-adhesive-banner',
    label: 'Tile Adhesive for Stronger Tomorrow',
    eyebrow: 'JOYO FIX • JOYO SHIELD',
    heading: 'Tile Adhesive for Stronger Tomorrow',
    description:
      'Polymer-modified tile adhesives engineered to build better with high strength, water resistance & lasting bond.',
    primaryCta: {
      label: 'Explore Tile Adhesives',
      to: '/products?category=Tile%20%26%20Block%20Adhesives',
    },
    secondaryCta: {
      label: 'Request Quote',
      to: '/contact?product=Tile%20%26%20Block%20Adhesives',
    },
    imageUrl: siteImages.homeBannerTileAdhesive,
    imageAlt:
      'Joyous Industries Tile Adhesive for Stronger Tomorrow showcasing JOYO FIX T2 6002, JOYO FIX T3 6003, and JOYO SHIELD 7003 Damp Guard',
    width: 1024,
    height: 576,
    imgClassName:
      'block aspect-[16/9] w-full object-cover object-right md:aspect-auto md:h-full md:object-right-bottom',
    loading: 'lazy',
    decoding: 'async',
  },
];

export function Hero() {
  const osReducedMotion = useReducedMotion();
  const motionConfig = useContext(MotionConfigContext);
  const prefersReducedMotion = Boolean(
    osReducedMotion || motionConfig.reducedMotion === 'always',
  );
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const goToNext = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const goToPrev = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return undefined;
    const timer = window.setTimeout(goToNext, 6000);
    return () => window.clearTimeout(timer);
  }, [activeSlide, goToNext, isPaused, prefersReducedMotion]);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowRight') {
      goToNext();
    } else if (event.key === 'ArrowLeft') {
      goToPrev();
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Homepage Featured Banners"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onKeyDown={handleKeyDown}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const deltaX = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(deltaX) > 40) {
          if (deltaX < 0) goToNext();
          else goToPrev();
        }
      }}
      className="relative overflow-hidden border-b border-[#D1E7DD] bg-white text-[#0F231A]"
    >
      {/* Sliding Track */}
      <div
        className={cn(
          'flex w-full will-change-transform md:h-[400px] lg:h-[450px] xl:h-[490px]',
          prefersReducedMotion ? '' : 'transition-transform duration-700',
        )}
        style={{
          transform: `translateX(-${activeSlide * 100}%)`,
          transitionTimingFunction: prefersReducedMotion
            ? undefined
            : 'cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {HERO_SLIDES.map((slide, index) => {
          const isCurrent = activeSlide === index;
          const HeadingTag = slide.isPrimaryHeading ? 'h1' : 'h2';

          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${HERO_SLIDES.length}: ${slide.label}`}
              aria-hidden={!isCurrent}
              className="relative w-full shrink-0 bg-white md:h-full"
            >
              {/* Full-Height Right Panorama Visual */}
              <div className="w-full overflow-hidden bg-[#EAF5EE] md:absolute md:inset-y-0 md:right-0 md:w-[68%] lg:w-[67%] xl:w-[65%]">
                <img
                  src={slide.imageUrl}
                  alt={slide.imageAlt}
                  width={slide.width}
                  height={slide.height}
                  className={slide.imgClassName}
                  loading={slide.loading}
                  decoding={slide.decoding}
                  {...({ fetchpriority: index === 0 ? 'high' : 'low' } as Record<string, string>)}
                />
              </div>

              {/* Desktop Architectural White + Mint + Forest-Green Diagonal Frame */}
              <div
                className="pointer-events-none hidden md:block md:absolute md:inset-y-0 md:left-0 md:w-[48%] lg:w-[46%] xl:w-[45%]"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="h-full w-full drop-shadow-sm"
                >
                  <polygon points="0,0 100,0 84,100 0,100" fill="#15803D" />
                  <polygon points="0,0 97.5,0 81.5,100 0,100" fill="#DCFCE7" />
                  <polygon points="0,0 95.5,0 79.5,100 0,100" fill="#FFFFFF" />
                </svg>
              </div>

              {/* Subtle Architectural Grid Accent on Left */}
              <div
                className="pointer-events-none hidden md:block md:absolute md:inset-y-0 md:left-0 md:w-[34%] corporate-grid-bg opacity-70"
                aria-hidden="true"
              />

              {/* Hero Copy & Action Buttons (clamped safely inside white polygon at all breakpoints) */}
              <div className="relative mx-auto flex h-full max-w-[1440px] items-center px-4 pb-14 pt-6 sm:px-6 md:py-0 md:pl-14 lg:pl-16 lg:pr-8">
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full md:max-w-[235px] lg:max-w-[305px] xl:max-w-[375px]"
                >
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#BBF7D0] bg-[#ECFDF5] px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.15em] text-[#15803D]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" aria-hidden="true" />
                    <span>{slide.eyebrow}</span>
                  </div>

                  <HeadingTag className="text-2xl font-extrabold leading-[1.12] tracking-tight text-[#0F231A] sm:text-3xl lg:text-[2rem] xl:text-[2.25rem]">
                    {slide.heading}
                  </HeadingTag>

                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#4A5E53] lg:text-[14.5px]">
                    {slide.description}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5 lg:mt-6">
                    <Link
                      to={slide.primaryCta.to}
                      tabIndex={isCurrent ? 0 : -1}
                      className="inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#15803D] px-4 text-[13px] font-semibold text-white shadow-sm transition-colors hover:bg-[#14532D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2 xl:h-[42px] xl:text-[13.5px]"
                    >
                      <span>{slide.primaryCta.label}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </Link>

                    <Link
                      to={slide.secondaryCta.to}
                      tabIndex={isCurrent ? 0 : -1}
                      className="inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#D1E7DD] bg-white px-4 text-[13px] font-semibold text-[#14532D] transition-colors hover:border-[#15803D] hover:bg-[#F0FDF4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2 xl:h-[42px] xl:text-[13.5px]"
                    >
                      <PhoneCall className="h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                      <span>{slide.secondaryCta.label}</span>
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop Left / Right Navigation Arrows */}
      <button
        type="button"
        onClick={goToPrev}
        aria-label="Previous hero banner"
        className="hidden sm:flex absolute left-2.5 top-1/2 z-10 h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#DCEAE2] bg-white/90 text-[#14532D] shadow-sm backdrop-blur-sm transition-all hover:scale-105 hover:border-[#15803D] hover:bg-[#F0FDF4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] lg:left-3.5 lg:h-9 lg:w-9"
      >
        <ChevronLeft className="h-4 w-4 lg:h-5 lg:w-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={goToNext}
        aria-label="Next hero banner"
        className="hidden sm:flex absolute right-2.5 top-1/2 z-10 h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#DCEAE2] bg-white/90 text-[#14532D] shadow-sm backdrop-blur-sm transition-all hover:scale-105 hover:border-[#15803D] hover:bg-[#F0FDF4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] lg:right-3.5 lg:h-9 lg:w-9"
      >
        <ChevronRight className="h-4 w-4 lg:h-5 lg:w-5" aria-hidden="true" />
      </button>

      {/* Bottom Pagination Pill Controls */}
      <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#DCEAE2] bg-white/95 px-3 py-1.5 shadow-sm backdrop-blur-sm">
        <button
          type="button"
          onClick={goToPrev}
          aria-label="Previous slide"
          className="flex h-5 w-5 items-center justify-center rounded-full text-[#14532D] transition-colors hover:bg-[#ECFDF5] sm:hidden"
        >
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        {HERO_SLIDES.map((slide, index) => {
          const isCurrent = activeSlide === index;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveSlide(index)}
              aria-label={`Show banner slide ${index + 1}: ${slide.label}`}
              aria-current={isCurrent ? 'true' : undefined}
              className={cn(
                'h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-1',
                isCurrent
                  ? 'w-7 bg-[#0E4A28]'
                  : 'w-2.5 bg-[#B7D1C2] hover:bg-[#15803D]/70',
              )}
            />
          );
        })}

        <button
          type="button"
          onClick={goToNext}
          aria-label="Next slide"
          className="flex h-5 w-5 items-center justify-center rounded-full text-[#14532D] transition-colors hover:bg-[#ECFDF5] sm:hidden"
        >
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

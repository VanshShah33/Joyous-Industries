import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { companyProducts } from '@/data/products';
import { ProductCard } from '@/components/products/ProductCard';
import { SectionHeader } from '@/components/common/SectionHeader';

const CARD_WIDTH_CLASS = 'w-[272px] sm:w-[292px] lg:w-[300px] shrink-0';

export function ProductShowcase() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section
      className="section-padding border-b border-[#E6F0EA] bg-[#FAFDFB]"
      aria-label="Our Product Range"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Products"
          title="Our Product Range"
          description="Core tile adhesives, waterproofing membranes, and epoxy bonding systems engineered in Ahmedabad."
          action={
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-pressed={isPaused}
                aria-label={isPaused ? 'Resume product rotation' : 'Pause product rotation'}
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#DCEAE2] bg-white px-4 text-xs font-semibold text-[#4A5E53] transition-colors hover:border-[#14532D] hover:text-[#14532D]"
              >
                {isPaused ? (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current text-[#15803D]" aria-hidden="true" />
                    <span>Resume</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                )}
              </button>

              <Link
                to="/products"
                className="group inline-flex h-10 items-center gap-2 rounded-full border border-[#C7DFD0] bg-white px-5 text-xs font-semibold text-[#14532D] transition-colors hover:border-[#14532D] hover:bg-[#ECFDF5] sm:text-sm"
              >
                <span>View All {companyProducts.length} Products</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          }
        />
      </div>

      {/* Continuous Seamless Single-Line Horizontal Marquee */}
      <div className="group/marquee relative mx-auto mt-10 max-w-[1380px] overflow-x-auto overflow-y-visible px-4 sm:px-6 lg:px-8 motion-safe:overflow-hidden">
        {/* Soft Left & Right Edge Fades */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-12 bg-gradient-to-r from-[#FAFDFB] via-[#FAFDFB]/85 to-transparent sm:block lg:w-20"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-12 bg-gradient-to-l from-[#FAFDFB] via-[#FAFDFB]/85 to-transparent sm:block lg:w-20"
          aria-hidden="true"
        />

        <div
          style={isPaused ? { animationPlayState: 'paused' } : undefined}
          className="flex w-max py-2 animate-product-marquee group-hover/marquee:[animation-play-state:paused] group-focus-within/marquee:[animation-play-state:paused]"
        >
          {[false, true].map((isClone) => (
            <div
              key={isClone ? 'clone-track' : 'primary-track'}
              aria-hidden={isClone || undefined}
              className="flex shrink-0 gap-5 pr-5"
            >
              {companyProducts.map((product) => (
                <div key={isClone ? `clone-${product.id}` : product.id} className={CARD_WIDTH_CLASS}>
                  <ProductCard
                    product={product}
                    priority
                    isDecorativeClone={isClone}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Brand Line Bar Indicator */}
      <div className="mx-auto mt-6 flex max-w-[1320px] items-center justify-between gap-4 px-4 text-[11px] font-medium text-[#5B7466] sm:px-6 lg:px-8">
        <span>JOYO FIX · JOYO SHIELD · JOYO EPOX</span>
        <span className="hidden sm:inline">Hover any product card to pause rotation</span>
      </div>
    </section>
  );
}

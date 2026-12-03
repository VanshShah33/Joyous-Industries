import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Product } from '@/types';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { PlaceholderBadge } from '@/components/common/PlaceholderBadge';

interface ProductCardProps {
  product: Product;
  priority?: boolean;
  isDecorativeClone?: boolean;
}

export function ProductCard({
  product,
  priority = false,
  isDecorativeClone = false,
}: ProductCardProps) {
  const brandLine = product.specifications.find((s) => s.label === 'Brand Line')?.value;
  const linkTabIndex = isDecorativeClone ? -1 : undefined;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCEAE2] bg-white shadow-[0_8px_24px_-14px_rgba(14,74,40,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-[#15803D]/45 hover:shadow-[0_16px_36px_-16px_rgba(14,74,40,0.22)]">
      <Link
        to={`/products/${product.slug}`}
        tabIndex={linkTabIndex}
        className="relative flex h-[236px] sm:h-[244px] items-center justify-center overflow-hidden border-b border-[#E6F0EA] bg-gradient-to-b from-[#FAFDFB] via-[#F2F8F4] to-[#E6F1EA] px-3 pt-4 pb-2.5"
      >
        {brandLine && (
          <span className="absolute left-2.5 top-2.5 z-10 rounded-full border border-[#DCEAE2] bg-white/95 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.08em] text-[#14532D] shadow-sm">
            {brandLine}
          </span>
        )}

        {product.gradeBadges && product.gradeBadges.length > 0 && (
          <div className="absolute right-2.5 top-2.5 z-10 flex items-center gap-1">
            {product.gradeBadges.map((badge) => (
              <div
                key={badge.code}
                className="inline-flex items-center rounded-md border border-[#DCEAE2] bg-white/95 px-1.5 py-0.5 shadow-sm"
                title={`Grade ${badge.code}`}
              >
                <img
                  src={badge.imageUrl}
                  alt={`JOYO FIX ${badge.code}`}
                  width={320}
                  height={224}
                  loading={priority ? 'eager' : 'lazy'}
                  className="h-4 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        )}

        <OptimizedImage
          src={product.images[0]}
          alt={product.name}
          priority={priority}
          aspectClassName="h-full w-full"
          containerClassName="bg-transparent"
          className="relative z-[1] object-contain drop-shadow-[0_12px_16px_rgba(14,74,40,0.16)] transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:scale-[1.04]"
        />
        <span
          className="pointer-events-none absolute bottom-2 left-1/2 h-2 w-28 -translate-x-1/2 rounded-full bg-[#0E4A28]/12 blur-[3px]"
          aria-hidden="true"
        />
      </Link>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[11px] font-semibold tracking-wide text-[#15803D]">
            {product.category}
          </span>
          <span className="shrink-0 text-[10px] font-medium tracking-wider text-[#62796D]">
            {product.id}
          </span>
        </div>

        {product.isPlaceholder && (
          <div className="mt-1">
            <PlaceholderBadge label="Sample Catalog Entry" />
          </div>
        )}

        <h2 className="mt-1 mb-3 min-h-[2.35rem] line-clamp-2 text-[14px] sm:text-[14.5px] font-bold leading-snug text-[#0E2419] transition-colors group-hover:text-[#15803D]">
          <Link to={`/products/${product.slug}`} tabIndex={linkTabIndex}>
            {product.name}
          </Link>
        </h2>

        <div className="mt-auto flex items-center justify-between border-t border-[#E6F0EA] pt-2.5">
          <Link
            to={`/products/${product.slug}`}
            tabIndex={linkTabIndex}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E2419] transition-colors hover:text-[#15803D]"
          >
            <span>View Details</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          <Link
            to={`/contact?type=Product%20Inquiry&product=${encodeURIComponent(
              `${product.name} (${product.id})`,
            )}`}
            tabIndex={linkTabIndex}
            className="rounded-full border border-[#C7DFD0] bg-[#F4FAF6] px-3 py-1 text-[11px] font-semibold text-[#14532D] transition-all hover:border-[#14532D] hover:bg-[#14532D] hover:text-white"
          >
            Request Quote
          </Link>
        </div>
      </div>
    </article>
  );
}

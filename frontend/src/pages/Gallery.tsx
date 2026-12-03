import { useEffect, useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import { galleryCategories, placeholderGalleryItems } from '@/data/gallery';
import { fetchWebsiteGallery } from '@/services/api';
import type { GalleryItem } from '@/types';
import { LightboxModal } from '@/components/gallery/LightboxModal';
import { CTASection } from '@/components/home/CTASection';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { cn } from '@/utils/cn';

export default function Gallery() {
  useDocumentTitle({
    title: 'Product & Facility Gallery',
    description:
      'Visual showcase of Joyous Industries JOYO FIX, JOYO SHIELD, and JOYO EPOX products, blending lines, infrastructure, and field applications.',
    path: '/gallery',
  });

  const [items, setItems] = useState<GalleryItem[]>(placeholderGalleryItems);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetchWebsiteGallery(controller.signal)
      .then((apiItems) => {
        if (Array.isArray(apiItems) && apiItems.length > 0) {
          setItems(apiItems);
        }
      })
      .catch(() => {
        // Keep configurable temporary industrial photography if API is unavailable
      });
    return () => controller.abort();
  }, []);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return items;
    return items.filter((item) => item.category === activeCategory);
  }, [items, activeCategory]);

  return (
    <>
      <section className="section-padding bg-white">
        <h1 className="sr-only">Product &amp; Facility Gallery</h1>
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          {/* Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {galleryCategories.map((category) => {
              const count =
                category === 'All'
                  ? items.length
                  : items.filter((item) => item.category === category).length;
              const isSelected = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  aria-pressed={isSelected}
                  aria-label={`Filter by ${category} (${count})`}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold transition-all',
                    isSelected
                      ? 'bg-[#14532D] text-white shadow-sm'
                      : 'border border-[#D1E7DD] bg-[#F0FDF4] text-[#0F231A] hover:border-[#15803D] hover:text-[#15803D]',
                  )}
                >
                  <span>{category}</span>
                  <span
                    className={cn(
                      'rounded px-1.5 py-0.5 text-[10px]',
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-white text-[#4A5E53]',
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Responsive Masonry-Inspired Card Grid */}
          {filteredItems.length > 0 ? (
            <div className="mt-10 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
              {filteredItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group block w-full break-inside-avoid overflow-hidden rounded-xl border border-[#D1E7DD] bg-white text-left shadow-card transition-all duration-300 hover:shadow-card-hover"
                >
                  <div className="relative overflow-hidden">
                    <OptimizedImage
                      src={item.imageUrl}
                      alt={item.title}
                      className="transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded bg-[#14532D]/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                      {item.category}
                    </span>
                    <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-md bg-[#14532D]/80 text-white opacity-0 transition-opacity group-hover:opacity-100">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="p-5">
                    <h2 className="text-base font-bold text-[#0F231A] group-hover:text-[#15803D]">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4A5E53]">
                      {item.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-xl border border-[#D1E7DD] bg-[#F0FDF4] p-12 text-center">
              <p className="text-sm text-[#4A5E53]">
                No photos found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      <LightboxModal
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />

      <CTASection />
    </>
  );
}

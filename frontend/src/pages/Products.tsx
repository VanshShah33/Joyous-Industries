import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Filter, RotateCcw, Search } from 'lucide-react';
import { companyProducts, productCategories } from '@/data/products';
import { fetchWebsiteProducts } from '@/services/api';
import type { Product } from '@/types';
import { ProductCard } from '@/components/products/ProductCard';
import { GradeSeriesShowcase } from '@/components/products/GradeSeriesShowcase';
import { CTASection } from '@/components/home/CTASection';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export default function Products() {
  useDocumentTitle({
    title: 'Products Catalog',
    description:
      'Explore Joyous Industries JOYO FIX tile and block adhesives, JOYO SHIELD waterproofing solutions, and JOYO EPOX grouts and epoxy adhesives.',
    path: '/products',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const prefersReducedMotion = useReducedMotion();

  const [products, setProducts] = useState<Product[]>(companyProducts);
  const [dataSource, setDataSource] = useState<'local' | 'api'>('local');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(() =>
    categoryParam && (productCategories as readonly string[]).includes(categoryParam)
      ? categoryParam
      : 'All Categories',
  );

  useEffect(() => {
    if (categoryParam && (productCategories as readonly string[]).includes(categoryParam)) {
      setSelectedCategory(categoryParam);
    } else if (!categoryParam) {
      setSelectedCategory('All Categories');
    }
  }, [categoryParam]);

  useEffect(() => {
    const controller = new AbortController();
    fetchWebsiteProducts(controller.signal)
      .then((apiProducts) => {
        if (Array.isArray(apiProducts) && apiProducts.length > 0) {
          setProducts(apiProducts);
          setDataSource('api');
        }
      })
      .catch(() => {
        // Retain static Joyous Industries catalog if backend product API is not active
      });
    return () => controller.abort();
  }, []);

  const categories = useMemo(() => {
    const fromData = Array.from(new Set(products.map((p) => p.category)));
    const ordered =
      dataSource === 'local'
        ? [...productCategories]
        : ['All Categories', ...fromData];
    return ordered;
  }, [products, dataSource]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { 'All Categories': products.length };
    for (const product of products) {
      counts[product.category] = (counts[product.category] || 0) + 1;
    }
    return counts;
  }, [products]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All Categories' || product.category === selectedCategory;
      const matchesQuery =
        query.length === 0 ||
        product.name.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.id.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [products, searchQuery, selectedCategory]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 || selectedCategory !== 'All Categories';

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    const next = new URLSearchParams(searchParams);
    if (category === 'All Categories') {
      next.delete('category');
    } else {
      next.set('category', category);
    }
    setSearchParams(next, { replace: true });
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All Categories');
    if (searchParams.has('category')) {
      const next = new URLSearchParams(searchParams);
      next.delete('category');
      setSearchParams(next, { replace: true });
    }
  };

  return (
    <>
      <section className="section-padding bg-white">
        <h1 className="sr-only">JOYO FIX, JOYO SHIELD &amp; JOYO EPOX Products Catalog</h1>
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          {/* Architectural Search & Animated Category Dock */}
          <div className="rounded-2xl border border-[#DCEAE2] bg-gradient-to-br from-[#FAFDFB] via-white to-[#F4FAF6] p-5 shadow-[0_14px_34px_-18px_rgba(14,74,40,0.16)] sm:p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              {/* Search Box */}
              <div className="relative flex-1 lg:max-w-md">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4A5E53]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products by name, category, or grade..."
                  aria-label="Search products"
                  className="h-11 w-full rounded-full border border-[#C7DFD0] bg-white pl-10 pr-4 text-sm text-[#0E2419] placeholder:text-slate-400 transition-colors focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#15803D]/20"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#4A5E53]">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCEAE2] bg-white px-3.5 py-1.5 font-medium shadow-2xs">
                  Showing{' '}
                  <strong className="font-bold text-[#0E4A28] tabular-nums">
                    {filteredProducts.length}
                  </strong>{' '}
                  of {products.length} products
                </span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C7DFD0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#14532D] transition-colors hover:border-[#0E4A28] hover:bg-[#0E4A28] hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Clear Filters</span>
                  </button>
                )}
              </div>
            </div>

            {/* Animated Category Filter Pills */}
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#E6F0EA] pt-4">
              <span className="mr-1 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#5B7466]">
                <Filter className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                <span>Category:</span>
              </span>
              {categories.map((category) => {
                const active = selectedCategory === category;
                const count = categoryCounts[category] ?? 0;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategorySelect(category)}
                    aria-pressed={active}
                    className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'text-white'
                        : 'border border-[#DCEAE2] bg-white text-[#2A3B32] hover:border-[#15803D] hover:text-[#14532D]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="catalog-category-pill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 34 }
                        }
                        className="absolute inset-0 rounded-full bg-[#0E4A28] shadow-sm"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                    <span
                      className={`relative z-10 text-[10px] tabular-nums ${
                        active ? 'text-[#A7E3BC]' : 'text-[#62796D]'
                      }`}
                    >
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Grid or Empty State */}
          {filteredProducts.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {filteredProducts.map((product, idx) => (
                <motion.div
                  key={product.id}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.25,
                    delay: prefersReducedMotion ? 0 : Math.min(idx * 0.03, 0.18),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full"
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-2xl border border-[#DCEAE2] bg-[#FAFDFB] p-12 text-center shadow-sm">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#DCEAE2] bg-white text-[#15803D]">
                <Search className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-[#0E2419]">
                No Matching Products Found
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#4A5E53]">
                No catalog entries matched your current search or category filter. Try clearing
                your filters or submit a custom manufacturing inquiry.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 inline-flex h-10 items-center gap-2 rounded-full bg-[#0E4A28] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Reset Search &amp; Filters</span>
              </button>
            </div>
          )}
        </div>
      </section>

      <GradeSeriesShowcase compact />

      <CTASection
        heading="Need Bulk Project Supply or Custom Formulations?"
        description="Share your required product grades, bag or bucket quantities, and project location to request a commercial quotation or TDS."
      />
    </>
  );
}

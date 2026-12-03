import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, FileText } from 'lucide-react';
import { companyProducts } from '@/data/products';
import { fetchWebsiteProductBySlug } from '@/services/api';
import type { Product } from '@/types';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { PlaceholderBadge } from '@/components/common/PlaceholderBadge';
import { ProductCard } from '@/components/products/ProductCard';
import { CTASection } from '@/components/home/CTASection';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { cn } from '@/utils/cn';

export default function ProductDetails() {
  const { slug } = useParams<{ slug: string }>();
  const localMatch = companyProducts.find((p) => p.slug === slug);
  const prefersReducedMotion = useReducedMotion();

  const [product, setProduct] = useState<Product | undefined>(localMatch);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [loading, setLoading] = useState(!localMatch);

  useEffect(() => {
    setActiveImageIndex(0);
    const local = companyProducts.find((p) => p.slug === slug);
    setProduct(local);
    setLoading(!local);

    if (!slug) return;
    const controller = new AbortController();
    fetchWebsiteProductBySlug(slug, controller.signal)
      .then((apiProduct) => {
        if (apiProduct && apiProduct.slug) {
          setProduct(apiProduct);
        }
      })
      .catch(() => {
        // Retain local catalog match if backend is not active
      })
      .finally(() => {
        setLoading(false);
      });

    return () => controller.abort();
  }, [slug]);

  useDocumentTitle({
    title: product ? product.name : 'Product Details',
    description:
      product?.shortDescription ||
      'Joyous Industries product specification details and quotation request.',
    path: `/products/${slug || ''}`,
  });

  if (loading) {
    return (
      <div className="mx-auto max-w-[1320px] px-4 py-24 text-center sm:px-6 lg:px-8">
        <div className="text-sm font-medium text-[#4A5E53]">Loading product details...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-[1320px] px-4 py-24 text-center sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-[#0E2419]">Product Not Found</h1>
        <p className="mt-3 text-sm text-[#4A5E53]">
          The requested product entry does not exist or may have been moved.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-[#0E4A28] px-6 text-sm font-semibold text-white hover:bg-[#15803D]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Products</span>
        </Link>
      </div>
    );
  }

  const sameCategory = companyProducts.filter(
    (p) => p.slug !== product.slug && p.category === product.category,
  );
  const otherProducts = companyProducts.filter(
    (p) => p.slug !== product.slug && p.category !== product.category,
  );
  const relatedProducts = [...sameCategory, ...otherProducts].slice(0, 3);

  const quoteUrl = `/contact?type=Product%20Inquiry&product=${encodeURIComponent(
    `${product.name} (${product.id})`,
  )}&subject=${encodeURIComponent(`Quote Request: ${product.name}`)}`;

  const activeImgSrc = product.images[activeImageIndex] || product.images[0];

  return (
    <>
      <section className="border-b border-[#DCEAE2] bg-[#F7FCF9] py-4">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-full border border-[#DCEAE2] bg-white px-4 py-1.5 text-xs font-semibold text-[#14532D] transition-colors hover:border-[#0E4A28] hover:bg-[#ECFDF5] sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Products</span>
          </Link>
          <span className="text-xs font-medium text-[#4A5E53]">
            Category: <strong className="text-[#0E2419]">{product.category}</strong>
          </span>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Compact Studio Gallery Column */}
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="mx-auto w-full max-w-[340px] sm:max-w-[360px]">
                <div className="relative flex h-[300px] sm:h-[340px] items-center justify-center overflow-hidden rounded-2xl border border-[#DCEAE2] bg-gradient-to-b from-[#FAFDFB] via-[#F2F8F4] to-[#E6F1EA] p-6 shadow-[0_14px_34px_-18px_rgba(14,74,40,0.16)]">
                  <AnimatePresence mode={prefersReducedMotion ? 'sync' : 'wait'}>
                    <motion.div
                      key={activeImgSrc}
                      initial={prefersReducedMotion ? false : { opacity: 0.5, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0.5 }}
                      transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.22 }}
                      className="h-full w-full"
                    >
                      <OptimizedImage
                        src={activeImgSrc}
                        alt={`${product.name} view ${activeImageIndex + 1}`}
                        aspectClassName="h-full w-full"
                        containerClassName="bg-transparent"
                        className="object-contain p-2 drop-shadow-[0_10px_16px_rgba(14,74,40,0.14)]"
                        priority
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {product.images.length > 1 && (
                  <div className="mt-3 grid grid-cols-4 gap-2.5">
                    {product.images.map((imgUrl, idx) => (
                      <button
                        key={`${product.id}-thumb-${idx}`}
                        type="button"
                        onClick={() => setActiveImageIndex(idx)}
                        className={cn(
                          'overflow-hidden rounded-xl border-2 bg-[#FAFDFB] transition-all',
                          activeImageIndex === idx
                            ? 'border-[#0E4A28] ring-2 ring-[#15803D]/20'
                            : 'border-[#DCEAE2] opacity-75 hover:opacity-100',
                        )}
                      >
                        <OptimizedImage
                          src={imgUrl}
                          alt={`${product.name} thumbnail ${idx + 1}`}
                          aspectClassName="aspect-square"
                          containerClassName="bg-transparent"
                          className="object-contain p-1.5"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Product Details Column */}
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#15803D]">
                  <span className="inline-block h-[1.5px] w-6 bg-[#15803D]" aria-hidden="true" />
                  <span>{product.category}</span>
                </div>
                <span className="rounded-full border border-[#DCEAE2] bg-[#FAFDFB] px-3 py-0.5 font-mono text-[11px] font-medium text-[#5B7466]">
                  ID: {product.id}
                </span>
                {product.isPlaceholder && (
                  <PlaceholderBadge label="Sample Catalog Product — Editable Specifications" />
                )}
              </div>

              <h1 className="mt-3 text-3xl font-bold leading-[1.14] tracking-[-0.02em] text-[#0E2419] sm:text-4xl">
                {product.name}
              </h1>

              {product.gradeBadges && product.gradeBadges.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  {product.gradeBadges.map((badge) => (
                    <div
                      key={badge.code}
                      className="inline-flex items-center rounded-xl border border-[#DCEAE2] bg-[#FAFDFB] px-3 py-2 shadow-sm"
                    >
                      <img
                        src={badge.imageUrl}
                        alt={`JOYO FIX ${badge.code}`}
                        width={320}
                        height={224}
                        className="h-11 w-auto object-contain"
                      />
                    </div>
                  ))}
                </div>
              )}

              <p className="mt-5 text-base leading-relaxed text-[#42584C]">
                {product.fullDescription}
              </p>

              {/* CTA */}
              <div className="mt-7 flex flex-wrap gap-3.5 border-y border-[#E6F0EA] py-6">
                <Link
                  to={quoteUrl}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#0E4A28] px-7 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#15803D]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Request a Quote</span>
                </Link>
                <Link
                  to="/contact?type=Product%20Inquiry"
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#C7DFD0] bg-white px-6 text-sm font-semibold text-[#14532D] transition-colors hover:border-[#0E4A28] hover:bg-[#F4FAF6]"
                >
                  <span>Request Technical Data Sheet</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              {/* Specifications Table */}
              <div className="mt-8">
                <h2 className="text-lg font-bold text-[#0E2419]">
                  Product Specifications
                </h2>
                <div className="mt-3 overflow-hidden rounded-2xl border border-[#DCEAE2] shadow-sm">
                  <table className="w-full text-left text-sm">
                    <tbody className="divide-y divide-[#E6F0EA]">
                      {product.specifications.map((spec) => (
                        <tr key={spec.label} className="bg-white">
                          <th
                            scope="row"
                            className="w-2/5 bg-[#FAFDFB] px-4 py-3 font-semibold text-[#0E2419]"
                          >
                            {spec.label}
                          </th>
                          <td className="px-4 py-3 text-[#4A5E53]">{spec.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Variants & Applications */}
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#DCEAE2] bg-[#FAFDFB] p-5">
                  <h3 className="text-sm font-bold text-[#14532D]">Available Variants</h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#0E2419]">
                    {product.variants.map((variant) => (
                      <li key={variant} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]"
                          aria-hidden="true"
                        />
                        <span>{variant}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#DCEAE2] bg-[#FAFDFB] p-5">
                  <h3 className="text-sm font-bold text-[#14532D]">
                    Industrial Applications
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#0E2419]">
                    {product.applications.map((app) => (
                      <li key={app} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]"
                          aria-hidden="true"
                        />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          <div className="mt-20 border-t border-[#E6F0EA] pt-16">
            <h2 className="text-2xl font-bold text-[#0E2419]">Related Product Lines</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

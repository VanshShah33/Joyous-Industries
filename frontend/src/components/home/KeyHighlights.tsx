import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Clock,
  Gauge,
  Layers,
  Package,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { companyConfig } from '@/config/companyConfig';
import { joyoFixGrades } from '@/data/grades';
import { companyProducts } from '@/data/products';
import { Reveal } from '@/components/common/Reveal';

const metricIcons = {
  clock: Clock,
  package: Package,
  gauge: Gauge,
  users: Users,
};

interface HighlightCardData {
  id: string;
  indexLabel: string;
  value: string;
  unit?: string;
  title: string;
  subtitle: string;
  icon: typeof Package;
  featured?: boolean;
}

export function KeyHighlights() {
  const allConfigured = companyConfig.highlights.every(
    (h) => h.value !== null && h.value.trim().length > 0,
  );

  const cards: HighlightCardData[] = allConfigured
    ? companyConfig.highlights.map((metric, idx) => ({
        id: metric.id,
        indexLabel: `${String(idx + 1).padStart(2, '0')} · ${idx === 0 ? 'VERIFIED METRIC' : 'OPERATIONS'}`,
        value: metric.value || '',
        title: metric.label,
        subtitle: 'Verified company benchmark',
        icon: metricIcons[metric.iconName],
        featured: idx === 0,
      }))
    : [
        {
          id: 'iso-quality',
          indexLabel: '01 · QUALITY STANDARD',
          value: 'ISO 9001:2015',
          title: 'Quality Management',
          subtitle: 'Batch-verified blending & protective packing',
          icon: Award,
          featured: true,
        },
        {
          id: 'brand-lines',
          indexLabel: '02 · BRAND LINES',
          value: '3',
          unit: 'Product Lines',
          title: 'FIX • SHIELD • EPOX',
          subtitle: 'Adhesives, waterproofing & epoxy resins',
          icon: Layers,
        },
        {
          id: 'product-skus',
          indexLabel: '03 · READY CATALOG',
          value: `${companyProducts.length}`,
          unit: 'Formulations',
          title: 'Multi-Pack Supply',
          subtitle: '20 kg / 40 kg bags, buckets & twin packs',
          icon: Package,
        },
        {
          id: 'grade-series',
          indexLabel: '04 · GRADE SPECS',
          value: `${joyoFixGrades.length}`,
          unit: 'Grade Series',
          title: '6001 T1 to 7002',
          subtitle: 'Engineered for tile, block, wall & stone',
          icon: ShieldCheck,
        },
      ];

  return (
    <section
      className="border-b border-[#DCEAE2] bg-[#F4FAF6] py-12 md:py-14"
      aria-label="Key Business Highlights"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#14532D]">
            <span className="inline-block h-[1.5px] w-7 bg-[#14532D]" aria-hidden="true" />
            <span>Joyous Industries at a Glance</span>
          </div>
          <Link
            to="/products"
            className="group inline-flex items-center gap-1.5 rounded-full border border-[#C7DFD0] bg-white px-4 py-1.5 text-xs font-semibold text-[#14532D] transition-colors hover:border-[#14532D] hover:bg-[#ECFDF5]"
          >
            <span>Explore Full Catalog</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <Reveal>
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#DCEAE2] bg-[#DCEAE2] shadow-[0_14px_36px_-18px_rgba(14,74,40,0.18)] sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card) => {
              const Icon = card.icon;
              const isFeatured = Boolean(card.featured);

              return (
                <div
                  key={card.id}
                  className={
                    isFeatured
                      ? 'relative flex flex-col justify-between bg-gradient-to-br from-[#0E4A28] via-[#135530] to-[#0A381D] p-6 text-white'
                      : 'flex flex-col justify-between bg-white p-6 transition-colors duration-200 hover:bg-[#FAFDFB]'
                  }
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={
                        isFeatured
                          ? 'text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#A7E3BC]/90'
                          : 'text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#5B7466]'
                      }
                    >
                      {card.indexLabel}
                    </span>
                    <span
                      className={
                        isFeatured
                          ? 'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#86EFAC]'
                          : 'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#DCEAE2] bg-[#F6FBF8] text-[#14532D]'
                      }
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="mt-6">
                    <div className="flex items-baseline gap-2">
                      <span
                        className={
                          isFeatured
                            ? 'text-[1.65rem] font-bold leading-tight tracking-[-0.02em] text-white xl:text-[1.75rem]'
                            : 'text-[2.25rem] font-bold leading-none tracking-[-0.03em] text-[#0E4A28] tabular-nums'
                        }
                      >
                        {card.value}
                      </span>
                      {card.unit && (
                        <span className="text-xs font-semibold text-[#15803D]">
                          {card.unit}
                        </span>
                      )}
                    </div>

                    <div
                      className={
                        isFeatured
                          ? 'mt-2.5 text-sm font-bold text-white'
                          : 'mt-2.5 text-sm font-bold text-[#0E2419]'
                      }
                    >
                      {card.title}
                    </div>
                    <p
                      className={
                        isFeatured
                          ? 'mt-1 text-xs leading-relaxed text-emerald-100/80'
                          : 'mt-1 text-xs leading-relaxed text-[#4A5E53]'
                      }
                    >
                      {card.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

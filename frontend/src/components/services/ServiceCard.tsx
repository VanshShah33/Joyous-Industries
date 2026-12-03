import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Cog,
  Compass,
  Factory,
  Layers,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import type { ServiceItem } from '@/types';
import { PlaceholderBadge } from '@/components/common/PlaceholderBadge';
import { cn } from '@/utils/cn';

const serviceIconMap = {
  factory: Factory,
  wrench: Wrench,
  cog: Cog,
  layers: Layers,
  compass: Compass,
  shieldCheck: ShieldCheck,
};

interface ServiceDetailCardProps {
  service: ServiceItem;
  index?: number;
  defaultExpanded?: boolean;
}

export function ServiceDetailCard({
  service,
  index = 0,
  defaultExpanded = false,
}: ServiceDetailCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const prefersReducedMotion = useReducedMotion();
  const Icon = serviceIconMap[service.iconName];
  const stepCode = `${String(index + 1).padStart(2, '0')} · SERVICE CAPABILITY`;

  return (
    <article
      id={service.slug}
      className={cn(
        'scroll-mt-28 overflow-hidden rounded-2xl border bg-white p-6 transition-all duration-300 sm:p-8',
        expanded
          ? 'border-[#C7DFD0] border-l-4 border-l-[#0E4A28] shadow-[0_16px_38px_-18px_rgba(14,74,40,0.2)]'
          : 'border-[#DCEAE2] shadow-sm hover:border-[#15803D]/45 hover:shadow-[0_12px_28px_-16px_rgba(14,74,40,0.16)]',
      )}
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0E4A28] to-[#15803D] text-white shadow-sm">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <div className="mb-1.5 flex flex-wrap items-center gap-2">
              <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#15803D]">
                {stepCode}
              </span>
              {service.isPlaceholder && (
                <PlaceholderBadge label="Configurable Service Profile" />
              )}
            </div>
            <h2 className="text-xl font-bold tracking-tight text-[#0E2419]">
              {service.title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#4A5E53]">
              {service.shortDescription}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className={cn(
            'inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border px-4 py-2 text-xs font-semibold transition-colors',
            expanded
              ? 'border-[#0E4A28] bg-[#0E4A28] text-white shadow-sm hover:bg-[#15803D]'
              : 'border-[#C7DFD0] bg-[#FAFDFB] text-[#14532D] hover:border-[#0E4A28] hover:bg-[#ECFDF5]',
          )}
        >
          <span>{expanded ? 'Hide Details' : 'View Scope'}</span>
          <ChevronDown
            className={cn(
              'h-4 w-4 transition-transform duration-200',
              expanded && 'rotate-180',
            )}
            aria-hidden="true"
          />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="service-expanded-body"
            initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-6 border-t border-[#E6F0EA] pt-6">
              <p className="text-sm leading-relaxed text-[#2A3B32] sm:text-[15px]">
                {service.fullDescription}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#DCEAE2] bg-[#DCEAE2] md:grid-cols-2">
                <div className="bg-[#FAFDFB] p-5 sm:p-6">
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#14532D]">
                    Key Deliverables
                  </h3>
                  <ul className="mt-3.5 space-y-2.5">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#0E2419]">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white p-5 sm:p-6">
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#14532D]">
                    Suitable For
                  </h3>
                  <ul className="mt-3.5 space-y-2.5">
                    {service.suitableFor.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#0E2419]">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 flex justify-end">
                <Link
                  to="/contact"
                  className="group inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#0E4A28] px-6 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#15803D]"
                >
                  <span>Inquire About {service.title}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}

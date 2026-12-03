import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  MotionConfigContext,
  motion,
  useReducedMotion,
} from 'framer-motion';
import { ArrowRight, CheckCircle2, FileText } from 'lucide-react';
import { joyoFixGrades } from '@/data/grades';
import { SectionHeader } from '@/components/common/SectionHeader';
import { cn } from '@/utils/cn';

interface GradeSeriesShowcaseProps {
  compact?: boolean;
}

export function GradeSeriesShowcase({ compact = false }: GradeSeriesShowcaseProps) {
  const [selectedId, setSelectedId] = useState<string>(joyoFixGrades[2].id); // Default highlight: 6003 T3
  const osReducedMotion = useReducedMotion();
  const motionConfig = useContext(MotionConfigContext);
  const prefersReducedMotion = Boolean(
    osReducedMotion || motionConfig.reducedMotion === 'always',
  );

  const activeGrade =
    joyoFixGrades.find((item) => item.id === selectedId) || joyoFixGrades[0];

  return (
    <section
      className={cn(
        'border-y border-[#DCEAE2] bg-[#F4FAF6]',
        compact ? 'py-12 md:py-14' : 'section-padding',
      )}
      aria-label="JOYO FIX Grade and SKU Series"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Grade Architecture"
          title="JOYO FIX Grade Directory"
          description="Select a grade emblem to check pack options and request specifications."
          align="center"
        />

        {/* 7 Official Grade Emblem Selector Grid */}
        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-7">
          {joyoFixGrades.map((grade) => {
            const isActive = grade.id === activeGrade.id;
            return (
              <button
                key={grade.id}
                type="button"
                onClick={() => setSelectedId(grade.id)}
                aria-pressed={isActive}
                className={cn(
                  'group relative flex flex-col items-center justify-between rounded-2xl border bg-white p-3.5 text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D]',
                  isActive
                    ? '-translate-y-0.5 border-[#0E4A28] shadow-[0_14px_30px_-14px_rgba(14,74,40,0.28)] ring-2 ring-[#0E4A28]/15'
                    : 'border-[#DCEAE2] shadow-sm hover:-translate-y-0.5 hover:border-[#15803D]/50 hover:shadow-md',
                )}
              >
                <div className="flex h-16 w-full items-center justify-center overflow-hidden rounded-lg bg-[#FAFDFB] p-1">
                  <img
                    src={grade.badgeImageUrl}
                    alt={grade.title}
                    width={320}
                    height={224}
                    loading="lazy"
                    className="max-h-full w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                  />
                </div>

                <div className="mt-2.5 flex w-full items-center justify-center gap-1 border-t border-[#E6F0EA] pt-2">
                  <span
                    className={cn(
                      'text-[11px] font-bold tracking-wide',
                      isActive ? 'text-[#0E4A28]' : 'text-[#4A5E53]',
                    )}
                  >
                    {grade.code}
                  </span>
                  {isActive && (
                    <CheckCircle2
                      className="h-3.5 w-3.5 text-[#15803D]"
                      aria-hidden="true"
                    />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Grade Details Stage */}
        <div className="mt-6">
          <AnimatePresence mode={prefersReducedMotion ? 'sync' : 'wait'}>
            <motion.div
              key={activeGrade.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
              }
              className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#DCEAE2] bg-white p-6 shadow-[0_16px_38px_-18px_rgba(14,74,40,0.18)] md:flex-row md:items-center sm:p-8"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="flex h-24 w-36 shrink-0 items-center justify-center rounded-xl border border-[#DCEAE2] bg-gradient-to-b from-[#FAFDFB] to-[#EEF7F1] p-3">
                  <img
                    src={activeGrade.badgeImageUrl}
                    alt={activeGrade.title}
                    width={320}
                    height={224}
                    className="max-h-full w-auto object-contain"
                  />
                </div>

                <div>
                  <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#15803D]">
                    <span className="inline-block h-[1.5px] w-5 bg-[#15803D]" aria-hidden="true" />
                    <span>{activeGrade.seriesGroup}</span>
                  </div>
                  <h3 className="mt-2 text-xl font-bold tracking-tight text-[#0E2419]">
                    {activeGrade.title}
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#4A5E53]">
                    {activeGrade.summary}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-[#14532D]">
                    {activeGrade.tdsNote}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3">
                {activeGrade.linkedProductSlug && (
                  <Link
                    to={`/products/${activeGrade.linkedProductSlug}`}
                    className="group inline-flex h-10 items-center gap-2 rounded-full border border-[#C7DFD0] bg-[#FAFDFB] px-5 text-xs font-semibold text-[#14532D] transition-colors hover:border-[#0E4A28] hover:bg-[#ECFDF5] sm:text-sm"
                  >
                    <span>{activeGrade.linkedProductLabel || 'View Product'}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                )}

                <Link
                  to={`/contact?type=Product%20Inquiry&product=${encodeURIComponent(
                    activeGrade.title,
                  )}&subject=${encodeURIComponent(`Technical Data Sheet & Quote: ${activeGrade.title}`)}`}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0E4A28] px-5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#15803D] sm:text-sm"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Request Grade Quote</span>
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

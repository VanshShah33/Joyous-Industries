import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Compass, Handshake } from 'lucide-react';
import { servicesData } from '@/data/services';
import { ServiceDetailCard } from '@/components/services/ServiceCard';
import { ApplicationShowcase } from '@/components/home/ApplicationShowcase';
import { ProcessSection } from '@/components/home/ProcessSection';
import { CTASection } from '@/components/home/CTASection';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeader } from '@/components/common/SectionHeader';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export default function Services() {
  useDocumentTitle({
    title: 'Manufacturing & Supply Services',
    description:
      'Adhesive & construction chemical manufacturing, private label supply, polymer blending, bulk distribution, and quality testing.',
    path: '/services',
  });

  const enabledServices = servicesData.filter((s) => s.enabled);
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* Service Introduction, Quick Jump Index & Animated Expandable Scope Cards */}
      <section className="section-padding bg-white">
        <h1 className="sr-only">Manufacturing &amp; Supply Services</h1>
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Service Categories"
            title="Tailored Manufacturing Support for Distributors &amp; Brands"
            description="Expand any service module below to review scope deliverables across adhesive blending, waterproofing compounding, OEM packaging, and testing."
          />

          {/* Clean Quick-Jump Anchor Index */}
          <div className="mt-7 flex flex-wrap items-center gap-2">
            {enabledServices.map((service, idx) => (
              <a
                key={service.id}
                href={`#${service.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#DCEAE2] bg-[#FAFDFB] px-3.5 py-1.5 text-xs font-semibold text-[#14532D] transition-colors hover:border-[#0E4A28] hover:bg-[#ECFDF5]"
              >
                <span className="text-[10px] font-bold text-[#15803D]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{service.title}</span>
              </a>
            ))}
          </div>

          <div className="mt-9 space-y-5">
            {enabledServices.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.04}>
                <ServiceDetailCard
                  service={service}
                  index={index}
                  defaultExpanded={index === 0}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Requirements & Dealer Partnership Unified Split Ledger */}
      <section className="section-padding border-y border-[#DCEAE2] bg-[#F4FAF6]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#DCEAE2] shadow-[0_18px_40px_-18px_rgba(14,74,40,0.2)] lg:grid-cols-12">
            {/* Left Half: Custom OEM & Private Label */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between border-b border-[#DCEAE2] bg-gradient-to-br from-white via-[#FAFDFB] to-[#EEF7F1] p-7 sm:p-9 lg:col-span-6 lg:border-b-0 lg:border-r"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#15803D]">
                    01 · Custom Requirements
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0E4A28] text-white shadow-sm">
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                <h2 className="mt-5 text-2xl font-bold tracking-tight text-[#0E2419]">
                  Private-Label &amp; Custom Polymer Formulations
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#42584C] sm:text-[15px]">
                  Share your target grade performance, packaging sizes (20 kg / 40 kg bags, pouches,
                  buckets, or twin-pack cans), and shade preferences for tailored OEM production.
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#DCEAE2] pt-4 text-xs font-medium text-[#3E5247]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#15803D]" aria-hidden="true" />
                    <span>Formulation review &amp; trial batch sampling</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#15803D]" aria-hidden="true" />
                    <span>Moisture-safe OEM packaging in bags, buckets &amp; twin packs</span>
                  </li>
                </ul>
              </div>

              <div className="mt-7">
                <Link
                  to="/contact?type=Manufacturing%20Inquiry"
                  className="group inline-flex h-11 items-center gap-2 rounded-full bg-[#0E4A28] px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#15803D]"
                >
                  <span>Submit Custom Requirements</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </motion.div>

            {/* Right Half: Dealers & Bulk Supply */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0E4A28] via-[#135530] to-[#0A381D] p-7 text-white sm:p-9 lg:col-span-6"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#A7E3BC]">
                    02 · Dealers &amp; Bulk Supply
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#86EFAC]">
                    <Handshake className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                <h2 className="mt-5 text-2xl font-bold tracking-tight text-white">
                  Partner With Joyous Industries
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-emerald-50/90 sm:text-[15px]">
                  Looking to stock JOYO FIX tile adhesives, JOYO SHIELD waterproofing solutions, or
                  JOYO EPOX grouts for your showroom or construction project? Connect with our team.
                </p>

                <ul className="mt-5 space-y-2 border-t border-white/15 pt-4 text-xs font-medium text-emerald-100/90">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                    <span>Mixed-SKU dealer dispatches from Ahmedabad</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                    <span>Scheduled phase replenishment for active project sites</span>
                  </li>
                </ul>
              </div>

              <div className="relative z-10 mt-7">
                <Link
                  to="/contact?type=Business%20Partnership"
                  className="group inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-[#0E4A28] shadow-sm transition-colors hover:bg-[#ECFDF5]"
                >
                  <span>Discuss Bulk &amp; Dealer Supply</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <ApplicationShowcase />

      <ProcessSection />

      <CTASection
        heading="Need a Tailored Service Package?"
        description="Connect with our operations team to discuss recurring manufacturing or specialized job processing."
      />
    </>
  );
}

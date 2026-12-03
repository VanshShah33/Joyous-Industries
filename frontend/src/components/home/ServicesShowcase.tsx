import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Cog,
  Compass,
  Factory,
  Layers,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { servicesData } from '@/data/services';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeader } from '@/components/common/SectionHeader';

const serviceIcons = {
  factory: Factory,
  wrench: Wrench,
  cog: Cog,
  layers: Layers,
  compass: Compass,
  shieldCheck: ShieldCheck,
};

export function ServicesShowcase() {
  const enabledServices = servicesData.filter((s) => s.enabled);

  return (
    <section className="section-padding border-y border-[#D1E7DD] bg-[#F0FDF4]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Services"
          title="Manufacturing &amp; Blending Services"
          description="Adhesive production, private labeling, polymer compounding, and batch QC."
          action={
            <Link
              to="/services"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-[#14532D] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
            >
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {enabledServices.map((service, idx) => {
            const Icon = serviceIcons[service.iconName];
            return (
              <Reveal key={service.id} delay={idx * 0.05}>
                <div className="group flex h-full flex-col rounded-xl border border-[#D1E7DD] bg-white p-7 shadow-card transition-all duration-300 hover:border-[#15803D]/40 hover:shadow-card-hover">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#14532D] text-white transition-colors group-hover:bg-[#15803D]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-[#0F231A]">
                    {service.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4A5E53]">
                    {service.shortDescription}
                  </p>

                  <div className="mt-6">
                    <Link
                      to={`/services#${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] transition-colors hover:text-[#14532D]"
                    >
                      <span>Learn More</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

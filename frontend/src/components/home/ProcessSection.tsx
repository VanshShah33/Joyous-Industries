import {
  CalendarCheck,
  ClipboardList,
  Cog,
  MessageSquare,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { homeProcessSteps } from '@/data/manufacturing';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeader } from '@/components/common/SectionHeader';

const stepIcons: Record<string, typeof MessageSquare> = {
  messageSquare: MessageSquare,
  clipboardList: ClipboardList,
  calendarCheck: CalendarCheck,
  cog: Cog,
  shieldCheck: ShieldCheck,
  truck: Truck,
};

export function ProcessSection() {
  return (
    <section className="section-padding bg-gradient-to-br from-[#0E4A28] via-[#135530] to-[#0A381D] text-white">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Process"
          title="From Inquiry to Dispatch"
          description="Six clear stages from grade confirmation to quality-checked delivery."
          align="center"
          theme="dark"
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {homeProcessSteps.map((step, index) => {
            const Icon = stepIcons[step.iconName] || Cog;
            return (
              <Reveal key={step.stepNumber} delay={index * 0.04} className="h-full">
                <div className="group flex h-full flex-col rounded-2xl border border-white/15 bg-white p-5 text-[#0E2419] shadow-lg transition-all duration-200 hover:-translate-y-1 hover:shadow-xl">
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCEAE2] bg-[#F4FAF6] text-[#14532D] transition-colors group-hover:border-[#0E4A28] group-hover:bg-[#0E4A28] group-hover:text-white">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-[10.5px] font-bold tracking-[0.14em] text-[#15803D]">
                      STEP {step.stepNumber}
                    </span>
                  </div>

                  <h3 className="mt-4 text-sm font-bold text-[#0E2419]">{step.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4A5E53]">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { CheckCircle2, Expand } from 'lucide-react';
import { infrastructureAreas } from '@/data/manufacturing';
import { siteImages } from '@/data/media';
import { PageHero } from '@/components/layout/PageHero';
import {
  LightboxModal,
  type LightboxImage,
} from '@/components/gallery/LightboxModal';
import { CTASection } from '@/components/home/CTASection';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeader } from '@/components/common/SectionHeader';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const workplaceImages: LightboxImage[] = [
  {
    id: 'infra-1',
    title: 'Dry-Mix Silo & Blending Bay',
    caption: 'Stainless dry-mortar hoppers and polymer mixing stations supporting JOYO FIX bagged output.',
    category: 'Dry-Mix Blending',
    imageUrl: siteImages.heroManufacturing,
  },
  {
    id: 'infra-2',
    title: 'Liquid Waterproofing & Epoxy Line',
    caption: 'Compounding vessels and clean 20 L bucket sealing stations for JOYO SHIELD & JOYO EPOX.',
    category: 'Liquid Compounding',
    imageUrl: siteImages.productionAssembly,
  },
  {
    id: 'infra-3',
    title: 'Moisture-Protected Warehouse Storage',
    caption: 'Palletized rack storage separating finished adhesives, membranes, and dispatched lots.',
    category: 'Warehouse Facilities',
    imageUrl: siteImages.infrastructureWarehouse,
  },
  {
    id: 'infra-4',
    title: 'Quality Control & Formulation Testing Lab',
    caption: 'In-house viscosity, trowel workability, and sample verification bench at our plant.',
    category: 'Quality Control Area',
    imageUrl: siteImages.qualityInspection,
  },
  {
    id: 'infra-5',
    title: 'Field Workability & Trowel Benchmarking',
    caption: 'Application validation checking open time, wet-out transfer, and bond ridge uniformity.',
    category: 'Application QC',
    imageUrl: siteImages.applications.aboutTrowelSite,
  },
  {
    id: 'infra-6',
    title: 'Process Monitoring & Batch Supervision',
    caption: 'Technical planning and production workflow supervision.',
    category: 'Operations',
    imageUrl: siteImages.applications.engineeringOversight,
  },
];

export default function Infrastructure() {
  useDocumentTitle({
    title: 'Plant Infrastructure & Facilities',
    description:
      'Tour our Ahmedabad plant layout—dry-mix blending bays, liquid waterproofing and epoxy filling zones, quality lab, and warehouse storage.',
    path: '/infrastructure',
  });

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      <PageHero
        eyebrow="Infrastructure"
        title="Purpose-Built Chemical Production &amp; Storage Facilities"
        description="Structured plant zones supporting dry-mix polymer blending, liquid resin compounding, ISO 9001:2015 aligned quality checks, and moisture-safe warehousing."
        backgroundImage={siteImages.infrastructureWarehouse}
        breadcrumbs={[{ label: 'Infrastructure' }]}
      />

      {/* Factory Overview & Functional Zones */}
      <section className="section-padding bg-white">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Factory Overview"
            title="Integrated Production, Inspection &amp; Storage Zones"
            description="Every department is arranged to support safe handling, batch separation, and predictable throughput."
          />

          <div className="mt-12 space-y-12">
            {infrastructureAreas.map((area, index) => {
              const reversed = index % 2 === 1;
              return (
                <Reveal key={area.id}>
                  <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#D1E7DD] bg-[#F0FDF4] p-6 sm:p-8 lg:grid-cols-12">
                    <div
                      className={
                        reversed ? 'lg:col-span-6 lg:order-2' : 'lg:col-span-6'
                      }
                    >
                      <button
                        type="button"
                        onClick={() => {
                          const matchIdx = workplaceImages.findIndex(
                            (img) => img.imageUrl === area.imageUrl,
                          );
                          setLightboxIndex(matchIdx >= 0 ? matchIdx : 0);
                        }}
                        className="group relative block w-full overflow-hidden rounded-xl border border-[#D1E7DD] bg-white text-left shadow-card"
                      >
                        <OptimizedImage
                          src={area.imageUrl}
                          alt={area.title}
                          aspectClassName="aspect-[16/10]"
                          className="transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-[#14532D]/85 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                          <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Enlarge View</span>
                        </span>
                      </button>
                    </div>

                    <div
                      className={
                        reversed ? 'lg:col-span-6 lg:order-1' : 'lg:col-span-6'
                      }
                    >
                      <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#15803D]">
                        {area.subtitle}
                      </div>
                      <h2 className="mt-1.5 text-2xl font-bold text-[#0F231A]">
                        {area.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#4A5E53]">
                        {area.description}
                      </p>
                      <ul className="mt-5 space-y-2.5">
                        {area.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm text-[#0F231A]"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Workplace Gallery */}
      <section className="section-padding border-t border-[#D1E7DD] bg-[#F0FDF4]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Workplace Gallery"
            title="Visual Tour of Facility Bays"
            description="Select any facility card to preview in high-resolution lightbox view."
            align="center"
          />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {workplaceImages.map((img, idx) => (
              <button
                key={img.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group overflow-hidden rounded-xl border border-[#D1E7DD] bg-white text-left shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover"
              >
                <div className="relative overflow-hidden">
                  <OptimizedImage
                    src={img.imageUrl}
                    alt={img.title}
                    aspectClassName="aspect-[16/10]"
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-md bg-[#14532D]/80 text-white opacity-0 transition-opacity group-hover:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <div className="p-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#15803D]">
                    {img.category}
                  </div>
                  <div className="mt-1 text-base font-bold text-[#0F231A]">
                    {img.title}
                  </div>
                  <p className="mt-1 text-xs text-[#4A5E53]">{img.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal
        items={workplaceImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />

      <CTASection />
    </>
  );
}

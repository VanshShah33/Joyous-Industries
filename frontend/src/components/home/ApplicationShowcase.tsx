import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { siteImages } from '@/data/media';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeader } from '@/components/common/SectionHeader';

const siteApplications = [
  {
    title: 'Liquid Waterproofing Membrane Application',
    description:
      'Uniform roller-applied waterproofing barrier for roofs, terraces, and parapet surfaces using JOYO SHIELD systems.',
    imageUrl: siteImages.applications.waterproofingRoller,
    to: '/products/joyo-shield-7000-damp-proof',
    tag: 'JOYO SHIELD',
  },
  {
    title: 'Polymer-Modified Adhesive Trowel Bed',
    description:
      'Consistent ribbed notch-trowel coverage designed for heavy-duty interior and exterior wall and floor tile installation.',
    imageUrl: siteImages.applications.tileAdhesiveTrowel,
    to: '/products/joyo-fix-tile-adhesive-t3-6003',
    tag: 'JOYO FIX T3 / T4',
  },
  {
    title: 'Precision Large-Format Floor Tile Fixing',
    description:
      'Controlled workability and uniform bedding supporting accurate floor alignment with leveling wedges and spacers.',
    imageUrl: siteImages.applications.floorTileFixing,
    to: '/products/joyo-fix-tile-adhesive-t2-6002',
    tag: 'JOYO FIX T2',
  },
  {
    title: 'Epoxy Resin Tile Joint Grouting',
    description:
      'Smooth, chemical- and stain-resistant epoxy joint filling using JOYO EPOX Epoxy Tile Grout for wet and heavy-duty floors.',
    imageUrl: siteImages.applications.epoxyTileGrout,
    to: '/products/joyo-epox-epoxy-tile-grout',
    tag: 'JOYO EPOX',
  },
];

export function ApplicationShowcase() {
  return (
    <section className="section-padding bg-white" aria-label="On-Site Product Applications">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Field Applications"
          title="Engineered for Real-World Site Performance"
          description="Proven site performance across tiling, block masonry, roof waterproofing, and stone bonding."
        />

        {/* Spotlight Banner: Block Adhesive Masonry Wall Application */}
        <Reveal className="mt-10">
          <div className="relative overflow-hidden rounded-2xl border border-[#DCEAE2] bg-[#0E4A28] shadow-[0_18px_40px_-18px_rgba(14,74,40,0.24)]">
            <img
              src={siteImages.applications.blockAdhesiveWall}
              alt="JOYO FIX Polymer Modified Block Adhesive applied on masonry block joint wall"
              loading="lazy"
              className="h-64 w-full object-cover object-right sm:h-80 lg:h-[380px]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#0A381D]/92 via-[#0E4A28]/65 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-0 flex items-center p-6 sm:p-10 lg:p-12">
              <div className="max-w-lg text-white">
                <span className="inline-block rounded-full bg-white px-3.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#0E4A28]">
                  Masonry &amp; Block Jointing
                </span>
                <h3 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                  JOYO FIX Polymer Modified Block Adhesive
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-emerald-50/90 sm:text-base">
                  Thin-bed block jointing with strong bond, shock resistance, and low shrinkage (40
                  kg).
                </p>
                <div className="mt-5">
                  <Link
                    to="/products/joyo-fix-polymer-modified-block-adhesive"
                    className="group inline-flex h-10 items-center gap-2 rounded-full bg-white px-5 text-xs font-bold text-[#0E4A28] shadow-sm transition-colors hover:bg-[#ECFDF5]"
                  >
                    <span>Explore Block Adhesive</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 4-Column Equal-Height Field Application Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {siteApplications.map((app, idx) => (
            <Reveal key={app.title} delay={idx * 0.06} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCEAE2] bg-white shadow-[0_10px_26px_-16px_rgba(14,74,40,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-[#15803D]/45 hover:shadow-[0_16px_36px_-16px_rgba(14,74,40,0.22)]">
                <Link to={app.to} className="relative block overflow-hidden bg-[#F4FAF6]">
                  <OptimizedImage
                    src={app.imageUrl}
                    alt={app.title}
                    aspectClassName="aspect-[12/7]"
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full border border-[#DCEAE2] bg-white/95 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.08em] text-[#0E4A28] shadow-sm">
                    {app.tag}
                  </span>
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-base font-bold leading-snug text-[#0E2419] transition-colors group-hover:text-[#15803D]">
                    <Link to={app.to}>{app.title}</Link>
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-[#4A5E53] sm:text-sm">
                    {app.description}
                  </p>
                  <div className="mt-4 border-t border-[#E6F0EA] pt-3.5">
                    <Link
                      to={app.to}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14532D] transition-colors hover:text-[#15803D]"
                    >
                      <span>View Application Product</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

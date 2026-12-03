import type { ServiceItem } from '@/types';

/**
 * Joyous Industries B2B construction chemical & polymer manufacturing services.
 * Set `enabled: false` to hide any service not currently active.
 */
export const servicesData: ServiceItem[] = [
  {
    id: 'manufacturing-services',
    slug: 'manufacturing-services',
    title: 'Adhesive & Chemical Manufacturing',
    shortDescription:
      'Batch-controlled tile & block adhesives, grouts, waterproofing coatings, and epoxy resins.',
    fullDescription:
      'Structured production covering graded mineral and polymer raw material sourcing, precision dry-mix and liquid resin blending, batch quality verification, and moisture-protected packaging for distributors and B2B project buyers.',
    iconName: 'factory',
    deliverables: [
      'Consistent batch production across JOYO FIX, JOYO SHIELD, and JOYO EPOX lines',
      'Standard 20 kg / 40 kg bags, 1 kg pouches, sealed buckets, and twin-pack cans',
      'Batch coding and lot traceability on dispatch',
    ],
    suitableFor: [
      'Building material distributors and regional stockists',
      'Infrastructure and commercial construction procurement teams',
      'Industrial & architectural stone bonding contractors',
    ],
    enabled: true,
  },
  {
    id: 'custom-manufacturing',
    slug: 'custom-manufacturing',
    title: 'Private Label & Custom Formulations',
    shortDescription:
      'Custom chemical grades, shade matching, and OEM packaging tailored to your supply needs.',
    fullDescription:
      'Flexible OEM and custom formulation manufacturing supporting partner brand packaging, specialized polymer performance grades, and custom pack weights built around documented technical targets.',
    iconName: 'compass',
    deliverables: [
      'Formulation review and sample trial batch validation',
      'Custom packaging format and brand print coordination',
      'Scheduled bulk supply replenishment programs',
    ],
    suitableFor: [
      'OEM construction material brands expanding regional supply',
      'Large real estate and industrial developers with custom specs',
      'Export and institutional procurement partners',
    ],
    enabled: true,
  },
  {
    id: 'industrial-processing',
    slug: 'industrial-processing',
    title: 'Polymer Blending & Compounding',
    shortDescription:
      'Uniform dry-mortar mixing, liquid membrane dispersion, and two-part epoxy compounding.',
    fullDescription:
      'Controlled homogenization of graded fillers, cementitious binders, and performance polymers alongside liquid emulsion dispersion and two-component epoxy resin and hardener compounding.',
    iconName: 'cog',
    deliverables: [
      'Uniform dry-mix powder blending for tile & block adhesives',
      'Homogeneous liquid waterproofing membrane dispersion',
      'Measured Part A (Resin) & Part B (Hardener) two-pack filling',
    ],
    suitableFor: [
      'Construction chemical marketers seeking reliable processing',
      'Specialty adhesive and grout supply partners',
      'Multi-grade industrial bonding product lines',
    ],
    enabled: true,
  },
  {
    id: 'bulk-supply-distribution',
    slug: 'bulk-supply-distribution',
    title: 'Bulk Supply & Distribution',
    shortDescription:
      'Scheduled bulk dispatches for building material dealers, builders, and project contractors.',
    fullDescription:
      'Dedicated supply planning supporting regional dealers, distributors, and commercial project sites with palletized lots, clean moisture-safe bags and buckets, and coordinated dispatch schedules.',
    iconName: 'wrench',
    deliverables: [
      'Mixed-pallet dispatches across JOYO FIX, JOYO SHIELD, and JOYO EPOX',
      'Scheduled lot replenishment for multi-phase project timelines',
      'Standardized weight verification and clean batch labeling prior to pickup',
    ],
    suitableFor: [
      'Authorized dealers and regional construction chemical stockists',
      'Residential townships, commercial builders, and infrastructure contractors',
      'Turnkey flooring and waterproofing project teams',
    ],
    enabled: true,
  },
  {
    id: 'product-development',
    slug: 'product-development',
    title: 'Application & Formulation Support',
    shortDescription:
      'Practical grade selection guidance, surface matching, and Technical Data Sheets (TDS).',
    fullDescription:
      'Practical technical guidance helping contractors, distributors, and specifiers select the right adhesive grade (T1–T4), grout system, waterproofing coating, or epoxy bonding pack for specific site conditions.',
    iconName: 'layers',
    deliverables: [
      'Grade recommendation across ceramic, vitrified, AAC block, stone, metal, and glass',
      'Application method guidance (trowel, roller, grout float, twin-pack mixing)',
      'Technical Data Sheet (TDS) documentation upon request',
    ],
    suitableFor: [
      'Project engineers and site applicators',
      'Tile, marble, and granite installation teams',
      'Dealer networks onboarding new chemical product lines',
    ],
    enabled: true,
  },
  {
    id: 'quality-inspection',
    slug: 'quality-inspection',
    title: 'Batch Quality Testing & Verification',
    shortDescription:
      'Raw material checks, in-process sampling, and final seal audits under ISO 9001:2015.',
    fullDescription:
      'Dedicated quality control stages verifying ingredient consistency, mixing uniformity, pack net-weight accuracy, and seal integrity across every manufactured lot before release.',
    iconName: 'shieldCheck',
    deliverables: [
      'Incoming binder, polymer, and additive verification',
      'In-process batch sampling and consistency monitoring',
      'Pre-dispatch seal, weight, and labeling verification',
    ],
    suitableFor: [
      'Quality-focused B2B and institutional projects',
      'Long-term dealer and contractor supply agreements',
      'Audited contract manufacturing partnerships',
    ],
    enabled: true,
  },
];

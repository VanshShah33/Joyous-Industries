import { siteImages } from '@/data/media';
import type { InfrastructureArea, ProcessStep } from '@/types';

export const homeProcessSteps: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Inquiry',
    description: 'Share product grade, quantity, or custom pack requirements.',
    iconName: 'messageSquare',
  },
  {
    stepNumber: '02',
    title: 'Grade Alignment',
    description: 'Confirm JOYO FIX, JOYO SHIELD, or JOYO EPOX grade & pack size.',
    iconName: 'clipboardList',
  },
  {
    stepNumber: '03',
    title: 'Batch Planning',
    description: 'Stage graded polymers, binders, bags, and QC checks.',
    iconName: 'calendarCheck',
  },
  {
    stepNumber: '04',
    title: 'Blending',
    description: 'Execute dry-mortar mixing, waterproofing, or epoxy compounding.',
    iconName: 'cog',
  },
  {
    stepNumber: '05',
    title: 'Quality Check',
    description: 'Verify consistency, net weight, and pack seals per batch.',
    iconName: 'shieldCheck',
  },
  {
    stepNumber: '06',
    title: 'Dispatch',
    description: 'Moisture-protected delivery from our Ahmedabad plant.',
    iconName: 'truck',
  },
];

export const infrastructureAreas: InfrastructureArea[] = [
  {
    id: 'dry-mix-blending-bay',
    title: 'Dry-Mix Blending & Bagging Line',
    subtitle: 'JOYO FIX Tile & Block Adhesive Production',
    description:
      'Dedicated dry-mortar processing zone structured for blending graded fillers, binders, and performance polymers into consistent 20 kg and 40 kg adhesive bags and 1 kg grout pouches.',
    highlights: [
      'Controlled batch weighing and homogeneous dry-powder mixing',
      'Automated and semi-automated 20 kg, 40 kg, and 1 kg pouch filling workflows',
      'Dedicated dust-mitigated powder staging for consistent batch output',
    ],
    imageUrl: siteImages.cncMachining,
  },
  {
    id: 'liquid-resin-compounding',
    title: 'Liquid Waterproofing & Epoxy Compounding Area',
    subtitle: 'JOYO SHIELD & JOYO EPOX Lines',
    description:
      'Segregated liquid dispersion and two-component resin filling bays dedicated to liquid waterproofing membranes, SBR latex formulations, and Part A / Part B epoxy systems.',
    highlights: [
      'Separate liquid dispersion and resin/hardener filling stations',
      'Clean pail sealing and twin-can packaging workflows',
      'Dedicated safety ventilation and spill-containment housekeeping',
    ],
    imageUrl: siteImages.productionAssembly,
  },
  {
    id: 'quality-testing-lab',
    title: 'Quality Control & Testing Room',
    subtitle: 'ISO 9001:2015 Aligned Inspection Area',
    description:
      'Isolated testing environment used to verify raw material moisture/grading, batch workability, viscosity, shade consistency, and net-weight compliance before lot release.',
    highlights: [
      'Incoming binder and polymer inspection protocols',
      'Batch sample retention and lot traceability logs',
      'Pre-dispatch packaging seal and labeling checks',
    ],
    imageUrl: siteImages.qualityInspection,
  },
  {
    id: 'warehouse-dispatch',
    title: 'Moisture-Protected Warehouse & Dispatch Hub',
    subtitle: 'Ahmedabad Logistics & Staging Bays',
    description:
      'Organized palletized storage separating incoming raw materials, packaging inventory, and finished goods ready for scheduled dealer and project site dispatch.',
    highlights: [
      'Elevated pallet storage protecting cementitious bags from floor moisture',
      'Segregated SKU stacking across JOYO FIX, JOYO SHIELD, and JOYO EPOX',
      'Structured dispatch staging at Thakkarbapanagar, Ahmedabad-382350',
    ],
    imageUrl: siteImages.infrastructureWarehouse,
  },
];

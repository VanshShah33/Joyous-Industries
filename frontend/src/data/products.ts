import { siteImages } from '@/data/media';
import type { Product } from '@/types';

export const productCategories = [
  'All Categories',
  'Tile & Block Adhesives',
  'Tile & Epoxy Grouts',
  'Waterproofing Solutions',
  'Resins & Epoxy Polymers',
] as const;

/**
 * Joyous Industries construction chemicals & adhesives product catalog
 * covering the JOYO FIX, JOYO SHIELD, and JOYO EPOX product lines.
 */
export const companyProducts: Product[] = [
  {
    id: 'JF-6001',
    slug: 'joyo-fix-tile-adhesive-t1-6001',
    name: 'JOYO FIX Tile Adhesive (T1 6001)',
    category: 'Tile & Block Adhesives',
    shortDescription:
      'Polymer-modified premium tile adhesive engineered for ceramic floor tile installations (Grey, 20 kg).',
    fullDescription:
      'JOYO FIX T1 6001 Polymer Modified Tile Adhesive is formulated for ceramic floor tile fixing with smooth workability and dependable floor adhesion in a 20 kg bag.',
    images: [
      siteImages.products.joyoFixT1Bag,
      siteImages.applications.floorTileFixing,
    ],
    specifications: [
      { label: 'Brand Line', value: 'JOYO FIX' },
      { label: 'Product Grade', value: 'T1 6001' },
      { label: 'Formulation Type', value: 'Polymer Modified Tile Adhesive' },
      { label: 'Recommended Surface', value: 'Ceramic Floor Tiles' },
      { label: 'Color', value: 'Grey' },
      { label: 'Net Weight', value: '20 kg' },
      { label: 'Technical Data Sheet', value: 'Available upon technical request' },
    ],
    variants: ['T1 6001 — Grey (20 kg Bag)'],
    gradeBadges: [{ code: '6001 T1', imageUrl: siteImages.grades.g6001T1 }],
    applications: [
      'Ceramic floor tile fixing',
      'Interior residential and commercial flooring',
      'Standard cementitious floor substrates',
    ],
    isPlaceholder: false,
  },
  {
    id: 'JF-6002',
    slug: 'joyo-fix-tile-adhesive-t2-6002',
    name: 'JOYO FIX Tile Adhesive (T2 6002)',
    category: 'Tile & Block Adhesives',
    shortDescription:
      'High-performance polymer-modified tile adhesive formulated for all kinds of floor tiles in Grey shade (20 kg).',
    fullDescription:
      'JOYO FIX T2 6002 Polymer Modified Tile Adhesive delivers consistent workability and strong bonding performance for all kinds of floor tile applications.',
    images: [
      siteImages.products.joyoFixT2Bag,
      siteImages.products.joyoFixT2,
      siteImages.applications.floorTileFixing,
    ],
    specifications: [
      { label: 'Brand Line', value: 'JOYO FIX' },
      { label: 'Product Grade', value: 'T2 6002' },
      { label: 'Formulation Type', value: 'Polymer Modified Tile Adhesive' },
      { label: 'Recommended Surface', value: 'All Kinds of Floor Tiles' },
      { label: 'Color', value: 'Grey' },
      { label: 'Net Weight', value: '20 kg' },
      { label: 'Technical Data Sheet', value: 'Available upon technical request' },
    ],
    variants: ['T2 6002 — Grey (20 kg Bag)'],
    gradeBadges: [{ code: '6002 T2', imageUrl: siteImages.grades.g6002T2 }],
    applications: [
      'All types of interior floor tiles',
      'Ceramic and vitrified floor installations',
      'Commercial and residential flooring projects',
    ],
    isPlaceholder: false,
  },
  {
    id: 'JF-6003',
    slug: 'joyo-fix-tile-adhesive-t3-6003',
    name: 'JOYO FIX Tile Adhesive (T3 6003)',
    category: 'Tile & Block Adhesives',
    shortDescription:
      'Heavy-duty polymer-modified premium tile adhesive engineered for interior and exterior wall and floor tile fixing (20 kg).',
    fullDescription:
      'JOYO FIX T3 6003 Polymer Modified Tile Adhesive is engineered for heavy-duty tile installation across interior and exterior wall and floor surfaces. Available in Grey and White options in a 20 kg industrial bag.',
    images: [
      siteImages.products.joyoFixT3Bag,
      siteImages.products.joyoFixT3T4,
      siteImages.applications.tileAdhesiveTrowel,
    ],
    specifications: [
      { label: 'Brand Line', value: 'JOYO FIX' },
      { label: 'Product Grade', value: 'T3 6003' },
      { label: 'Formulation Type', value: 'Polymer Modified Tile Adhesive' },
      { label: 'Recommended Surface', value: 'Interior & Exterior Walls and Floor Tiles' },
      { label: 'Color Variants', value: 'Grey / White' },
      { label: 'Net Weight', value: '20 kg' },
      { label: 'Technical Data Sheet', value: 'Available upon technical request' },
    ],
    variants: ['T3 6003 — Grey (20 kg)', 'T3 6003 — White (20 kg)'],
    gradeBadges: [{ code: '6003 T3', imageUrl: siteImages.grades.g6003T3 }],
    applications: [
      'Interior and exterior wall tile fixing',
      'Heavy-duty floor tile installations',
      'Residential, commercial, and industrial tiling projects',
    ],
    isPlaceholder: false,
  },
  {
    id: 'JF-6004',
    slug: 'joyo-fix-tile-adhesive-t4-6004',
    name: 'JOYO FIX Tile Adhesive (T4 6004)',
    category: 'Tile & Block Adhesives',
    shortDescription:
      'Heavy-duty T4 grade polymer-modified tile adhesive for demanding interior and exterior wall and floor tile installations (20 kg).',
    fullDescription:
      'JOYO FIX T4 6004 Polymer Modified Tile Adhesive is engineered for demanding interior and exterior wall and floor tile applications requiring high heavy-duty bonding. Available in Grey and White options (20 kg).',
    images: [
      siteImages.products.joyoFixT4Bag,
      siteImages.products.joyoFixT3T4,
      siteImages.applications.tileAdhesiveTrowel,
    ],
    specifications: [
      { label: 'Brand Line', value: 'JOYO FIX' },
      { label: 'Product Grade', value: 'T4 6004' },
      { label: 'Formulation Type', value: 'Polymer Modified Tile Adhesive' },
      { label: 'Recommended Surface', value: 'Interior & Exterior Walls and Floor Tiles' },
      { label: 'Color Variants', value: 'Grey / White' },
      { label: 'Net Weight', value: '20 kg' },
      { label: 'Technical Data Sheet', value: 'Available upon technical request' },
    ],
    variants: ['T4 6004 — Grey (20 kg)', 'T4 6004 — White (20 kg)'],
    gradeBadges: [{ code: '6004 T4', imageUrl: siteImages.grades.g6004T4 }],
    applications: [
      'Demanding interior and exterior wall & floor tile fixing',
      'Large-format and heavy tile installations',
      'Commercial facade, podium, and heavy-traffic projects',
    ],
    isPlaceholder: false,
  },
  {
    id: 'JF-BLOCK-40',
    slug: 'joyo-fix-polymer-modified-block-adhesive',
    name: 'JOYO FIX Polymer Modified Block Adhesive',
    category: 'Tile & Block Adhesives',
    shortDescription:
      'Polymer-modified block jointing mortar engineered for high bond strength, thermal insulation, and crack resistance (40 kg).',
    fullDescription:
      'JOYO FIX Polymer Modified Block Adhesive is designed for thin-bed block jointing applications, offering strong adhesion between masonry blocks, shock and impact resistance, thermal insulation, and minimal shrinkage cracking.',
    images: [
      siteImages.products.joyoFixBlockAdhesiveBag,
      siteImages.products.joyoFixBlockAdhesive,
      siteImages.applications.blockAdhesiveWall,
    ],
    specifications: [
      { label: 'Brand Line', value: 'JOYO FIX' },
      { label: 'Formulation Type', value: 'Polymer Modified Block Adhesive' },
      {
        label: 'Key Advantages',
        value:
          'High bond strength, no shrinkage cracks, thermal insulation, flexible shock & impact resistance',
      },
      { label: 'Net Weight', value: '40 kg' },
      { label: 'Technical Data Sheet', value: 'Available upon technical request' },
    ],
    variants: ['Standard 40 kg Bag'],
    applications: [
      'Block jointing masonry construction',
      'AAC / concrete block wall assembly',
      'High-strength commercial and industrial partition walls',
    ],
    isPlaceholder: false,
  },
  {
    id: 'JF-GROUT-1',
    slug: 'joyo-fix-polymer-grout',
    name: 'JOYO FIX Polymer Grout',
    category: 'Tile & Epoxy Grouts',
    shortDescription:
      'Polymerised cement-based tile joint filler formulated for clean, durable tile joint grouting (1 kg pouch).',
    fullDescription:
      'JOYO FIX Polymer Grout is a polymerised cement-based tile joint filler developed by Joyous Industries for filling tile joints cleanly and reliably across wall and floor installations.',
    images: [
      siteImages.products.joyoFixPolymerGroutBag,
      siteImages.products.joyoFixPolymerGrout,
    ],
    specifications: [
      { label: 'Brand Line', value: 'JOYO FIX' },
      { label: 'Product Type', value: 'Polymerised Tile Joint Filler' },
      { label: 'Base Chemistry', value: 'Polymer-Modified Cementitious Joint Filler' },
      { label: 'Net Weight', value: '1 kg' },
      { label: 'Technical Data Sheet', value: 'Available upon technical request' },
    ],
    variants: ['1 kg Pouch (Multiple Shade Options — Contact for Shade Card)'],
    applications: [
      'Tile joint filling for ceramic and vitrified tiles',
      'Interior wall and floor tile grouting',
      'Residential and commercial finishing work',
    ],
    isPlaceholder: false,
  },
  {
    id: 'JE-GROUT',
    slug: 'joyo-epox-epoxy-tile-grout',
    name: 'JOYO EPOX Epoxy Tile Grout',
    category: 'Tile & Epoxy Grouts',
    shortDescription:
      'High-performance epoxy tile grout engineered for durable adhesion, stain resistance, and heavy-duty tile joints.',
    fullDescription:
      'JOYO EPOX Epoxy Tile Grout provides resilient, hygienic, and chemical-resistant joint filling for demanding tile fixing environments requiring lasting bond performance.',
    images: [
      siteImages.products.joyoEpoxTileGroutCutout,
      siteImages.products.joyoEpoxTileGrout,
      siteImages.applications.epoxyTileGrout,
    ],
    specifications: [
      { label: 'Brand Line', value: 'JOYO EPOX' },
      { label: 'Product Type', value: 'Epoxy Tile Grout' },
      { label: 'Pack Format', value: 'Industrial Pail / Bucket' },
      { label: 'Key Attributes', value: 'Strong adhesion, easy-to-use formulation, high durability' },
      { label: 'Technical Data Sheet', value: 'Available upon technical request' },
    ],
    variants: ['Standard Bucket Pack (Shade Options Configurable on Order)'],
    applications: [
      'Wet areas, kitchens, bathrooms, and utility zones',
      'Commercial floors and industrial workspaces',
      'High-durability tile joint sealing',
    ],
    isPlaceholder: false,
  },
  {
    id: 'JS-7003',
    slug: 'joyo-shield-7003-damp-guard',
    name: 'JOYO SHIELD 7003 Damp Guard',
    category: 'Waterproofing Solutions',
    shortDescription:
      'Protective damp-wall barrier coating formulated as a reliable solution for interior and exterior wall dampness.',
    fullDescription:
      'JOYO SHIELD 7003 Damp Guard is engineered to shield masonry walls against dampness and moisture seepage, helping preserve surface finishes and wall integrity.',
    images: [
      siteImages.products.joyoShield7003Cutout,
      siteImages.products.joyoShield7003,
      siteImages.applications.waterproofingRoller,
    ],
    specifications: [
      { label: 'Brand Line', value: 'JOYO SHIELD' },
      { label: 'Product Code', value: '7003 Damp Guard' },
      { label: 'Primary Function', value: 'Damp Wall Protection Coating' },
      { label: 'Pack Format', value: 'Sealed Bucket' },
      { label: 'Technical Data Sheet', value: 'Available upon technical request' },
    ],
    variants: ['Standard Bucket Pack (Configurable Pack Sizes)'],
    applications: [
      'Damp-affected interior and exterior masonry walls',
      'Pre-paint damp barrier treatment',
      'Building maintenance and moisture protection',
    ],
    isPlaceholder: false,
  },
  {
    id: 'JS-7000',
    slug: 'joyo-shield-7000-damp-proof',
    name: 'JOYO SHIELD 7000 Damp Proof',
    category: 'Waterproofing Solutions',
    shortDescription:
      'Single-component liquid-applied waterproofing membrane for roofs, terraces, and exposed building surfaces.',
    fullDescription:
      'JOYO SHIELD 7000 Damp Proof is a single-component, liquid-applied waterproofing membrane engineered for roller or brush application to create a flexible, protective waterproof layer.',
    images: [
      siteImages.products.joyoShield7000Cutout,
      siteImages.products.joyoShield7000,
      siteImages.applications.waterproofingRoller,
    ],
    specifications: [
      { label: 'Brand Line', value: 'JOYO SHIELD' },
      { label: 'Product Code', value: '7000 Damp Proof' },
      { label: 'Chemistry', value: 'Single Component Liquid Applied Waterproofing Membrane' },
      { label: 'Application Method', value: 'Brush / Roller Coating' },
      { label: 'Technical Data Sheet', value: 'Available upon technical request' },
    ],
    variants: ['Single-Component Bucket Pack (Configurable Pack Sizes)'],
    gradeBadges: [{ code: '7000', imageUrl: siteImages.grades.g7000 }],
    applications: [
      'Roof and terrace waterproofing membranes',
      'Parapet walls and exterior wet surfaces',
      'New construction and repair waterproofing',
    ],
    isPlaceholder: false,
  },
  {
    id: 'JS-7002',
    slug: 'joyo-shield-7002-sbr-ltx',
    name: 'JOYO SHIELD 7002 SBR LTX',
    category: 'Waterproofing Solutions',
    shortDescription:
      'High-bond SBR latex waterproofing solution engineered for durable structural waterproofing and repair works.',
    fullDescription:
      'JOYO SHIELD 7002 SBR LTX ("The Ultimate Solution for Water Proofing") is formulated for reliable waterproofing barrier performance, flexible adhesion, and multi-surface site protection.',
    images: [
      siteImages.products.joyoShield7002Cutout,
      siteImages.products.joyoShield7002,
      siteImages.applications.waterproofingRoller,
    ],
    specifications: [
      { label: 'Brand Line', value: 'JOYO SHIELD' },
      { label: 'Product Code', value: '7002 SBR LTX' },
      { label: 'Product Category', value: 'SBR Latex Waterproofing Solution' },
      { label: 'Pack Format', value: 'Sealed Bucket' },
      { label: 'Technical Data Sheet', value: 'Available upon technical request' },
    ],
    variants: ['Standard Bucket Pack (Configurable Pack Sizes)'],
    gradeBadges: [{ code: '7002', imageUrl: siteImages.grades.g7002 }],
    applications: [
      'Terrace, roof slab, and wet area waterproofing',
      'Bonding coat and repair mortar modification',
      'Exterior and interior moisture protection',
    ],
    isPlaceholder: false,
  },
  {
    id: 'JE-ADH-BULK',
    slug: 'joyo-epox-epoxy-adhesive-bulk-pack',
    name: 'JOYO EPOX Epoxy Adhesive (Industrial Twin Can)',
    category: 'Resins & Epoxy Polymers',
    shortDescription:
      'Industrial two-component resin and polymer epoxy adhesive formulated for bonding marble, granite, metal, ceramic, glass, and wood.',
    fullDescription:
      'JOYO EPOX Epoxy Adhesive (Industrial Twin Can Pack) provides structural two-part resin & hardener bonding across heavy architectural, stone, and industrial substrates including marble, granite, metal, ceramic, glass, and wood.',
    images: [
      siteImages.products.joyoEpoxBulkCutout,
      siteImages.products.joyoEpoxAdhesiveBulk,
    ],
    specifications: [
      { label: 'Brand Line', value: 'JOYO EPOX' },
      { label: 'Product Type', value: 'Two-Component Epoxy Resin & Polymer Adhesive (Part A & Hardener)' },
      { label: 'Substrates', value: 'Marble, Granite, Metal, Ceramic, Glass, Wood' },
      { label: 'Pack Format', value: 'Industrial Twin Jerrycan Set' },
      { label: 'Technical Data Sheet', value: 'Available upon technical request' },
    ],
    variants: ['Part A (Resin) + Part B (Hardener) Industrial Jerrycan Combo'],
    applications: [
      'Stone cladding, marble, and granite structural bonding',
      'Metal, ceramic, glass, and wood industrial assembly',
      'Heavy-duty contractor and factory bonding work',
    ],
    isPlaceholder: false,
  },
  {
    id: 'JE-ADH-PACK',
    slug: 'joyo-epox-epoxy-adhesive-part-a-b',
    name: 'JOYO EPOX Epoxy Adhesive (Part A & Part B Pack)',
    category: 'Resins & Epoxy Polymers',
    shortDescription:
      'Compact two-part resin (Part A) and hardener (Part B) polymer epoxy adhesive for precision multi-surface bonding.',
    fullDescription:
      'JOYO EPOX Epoxy Adhesive Part A (Resin) & Part B (Hardener) twin-bottle pack delivers convenient mixing and reliable bonding strength for marble, granite, metal, ceramic, glass, and wood.',
    images: [
      siteImages.products.joyoEpoxAdhesiveCutout,
      siteImages.products.joyoEpoxAdhesivePack,
    ],
    specifications: [
      { label: 'Brand Line', value: 'JOYO EPOX' },
      { label: 'System', value: 'Part A (Resin) + Part B (Hardener)' },
      { label: 'Substrates', value: 'Marble, Granite, Metal, Ceramic, Glass, Wood' },
      { label: 'Pack Format', value: 'Twin Bottle Set (A + B)' },
      { label: 'Technical Data Sheet', value: 'Available upon technical request' },
    ],
    variants: ['Part A & Part B Twin Bottle Pack'],
    applications: [
      'Stone and marble fabrication bonding',
      'Precision repair and installation across metal, glass, ceramic, and wood',
      'Workshop and site maintenance applications',
    ],
    isPlaceholder: false,
  },
];

export const placeholderProducts = companyProducts;

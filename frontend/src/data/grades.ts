import { siteImages } from '@/data/media';

export interface GradeSeriesItem {
  id: string;
  code: string;
  title: string;
  seriesGroup: string;
  summary: string;
  badgeImageUrl: string;
  linkedProductSlug?: string;
  linkedProductLabel?: string;
  tdsNote: string;
}

export const joyoFixGrades: GradeSeriesItem[] = [
  {
    id: 'grade-6001-t1',
    code: '6001 T1',
    title: 'JOYO FIX 6001 T1',
    seriesGroup: '6000 Adhesive Series',
    summary:
      'Polymer-modified premium tile adhesive engineered for ceramic floor tile installations (Grey, 20 kg).',
    badgeImageUrl: siteImages.grades.g6001T1,
    linkedProductSlug: 'joyo-fix-tile-adhesive-t1-6001',
    linkedProductLabel: 'View JOYO FIX T1 6001 Product',
    tdsNote: 'Available in 20 kg Grey bag packaging.',
  },
  {
    id: 'grade-6002-t2',
    code: '6002 T2',
    title: 'JOYO FIX 6002 T2',
    seriesGroup: '6000 Adhesive Series',
    summary:
      'High-performance polymer-modified tile adhesive formulated for all kinds of floor tiles (20 kg Grey bag).',
    badgeImageUrl: siteImages.grades.g6002T2,
    linkedProductSlug: 'joyo-fix-tile-adhesive-t2-6002',
    linkedProductLabel: 'View JOYO FIX T2 6002 Product',
    tdsNote: 'Available in 20 kg industrial bag packaging.',
  },
  {
    id: 'grade-6003-t3',
    code: '6003 T3',
    title: 'JOYO FIX 6003 T3',
    seriesGroup: '6000 Adhesive Series',
    summary:
      'Heavy-duty polymer-modified premium tile adhesive engineered for interior and exterior walls and floor tiles (Grey & White, 20 kg).',
    badgeImageUrl: siteImages.grades.g6003T3,
    linkedProductSlug: 'joyo-fix-tile-adhesive-t3-6003',
    linkedProductLabel: 'View JOYO FIX T3 6003 Product',
    tdsNote: 'Available in Grey and White color options (20 kg).',
  },
  {
    id: 'grade-6004-t4',
    code: '6004 T4',
    title: 'JOYO FIX 6004 T4',
    seriesGroup: '6000 Adhesive Series',
    summary:
      'Heavy-duty T4 grade polymer-modified tile adhesive for demanding interior and exterior wall and floor tile installations (Grey & White, 20 kg).',
    badgeImageUrl: siteImages.grades.g6004T4,
    linkedProductSlug: 'joyo-fix-tile-adhesive-t4-6004',
    linkedProductLabel: 'View JOYO FIX T4 6004 Product',
    tdsNote: 'Available in Grey and White color options (20 kg).',
  },
  {
    id: 'grade-6005',
    code: '6005',
    title: 'JOYO FIX 6005',
    seriesGroup: '6000 Specialty Grade',
    summary:
      'Specialized JOYO FIX 6005 series formulation grade. Connect with our technical team for approved substrate compatibility and TDS specifications.',
    badgeImageUrl: siteImages.grades.g6005,
    tdsNote: 'Technical Data Sheet (TDS) & pack options available on inquiry.',
  },
  {
    id: 'grade-7000',
    code: '7000',
    title: 'JOYO SHIELD / FIX 7000',
    seriesGroup: '7000 Waterproofing Series',
    summary:
      '7000 Damp Proof single-component liquid-applied waterproofing membrane for roofs, terraces, and exterior surfaces.',
    badgeImageUrl: siteImages.grades.g7000,
    linkedProductSlug: 'joyo-shield-7000-damp-proof',
    linkedProductLabel: 'View JOYO SHIELD 7000 Damp Proof',
    tdsNote: 'Available in sealed bucket packaging.',
  },
  {
    id: 'grade-7002',
    code: '7002',
    title: 'JOYO SHIELD / FIX 7002',
    seriesGroup: '7000 Waterproofing Series',
    summary:
      '7002 SBR LTX waterproofing formulation engineered for flexible adhesion, moisture protection, and structural waterproofing.',
    badgeImageUrl: siteImages.grades.g7002,
    linkedProductSlug: 'joyo-shield-7002-sbr-ltx',
    linkedProductLabel: 'View JOYO SHIELD 7002 SBR LTX',
    tdsNote: 'Available in sealed bucket packaging.',
  },
];

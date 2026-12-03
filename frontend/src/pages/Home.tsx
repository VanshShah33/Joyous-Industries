import { Hero } from '@/components/home/Hero';
import { AboutPreview } from '@/components/home/AboutPreview';
import { KeyHighlights } from '@/components/home/KeyHighlights';
import { ProductShowcase } from '@/components/home/ProductShowcase';
import { GradeSeriesShowcase } from '@/components/products/GradeSeriesShowcase';
import { ApplicationShowcase } from '@/components/home/ApplicationShowcase';
import { ProcessSection } from '@/components/home/ProcessSection';
import { CTASection } from '@/components/home/CTASection';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export default function Home() {
  useDocumentTitle({
    title: 'Nextgen Chemistry — Tile Adhesives, Waterproofing & Epoxy Resins',
    description:
      'Joyous Industries (Ahmedabad, Gujarat) manufactures JOYO FIX polymer-modified tile & block adhesives and grouts, JOYO SHIELD waterproofing solutions, and JOYO EPOX epoxy resins.',
    path: '/',
  });

  return (
    <>
      <Hero />
      <AboutPreview />
      <KeyHighlights />
      <ProductShowcase />
      <GradeSeriesShowcase />
      <ApplicationShowcase />
      <ProcessSection />
      <CTASection />
    </>
  );
}

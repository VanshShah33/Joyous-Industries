import { companyConfig } from '@/config/companyConfig';
import { PageHero } from '@/components/layout/PageHero';
import { PlaceholderBadge } from '@/components/common/PlaceholderBadge';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export default function PrivacyPolicy() {
  useDocumentTitle({
    title: 'Privacy Policy',
    description: 'Configurable corporate website privacy policy and inquiry data handling notice.',
    path: '/privacy-policy',
  });

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description={`Information handling practices for ${companyConfig.company.name} public website visitors and inquiry submissions.`}
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />

      <section className="section-padding bg-white">
        <div className="mx-auto max-w-3xl space-y-6 px-4 text-sm leading-relaxed text-[#4A5E53] sm:px-6">
          <PlaceholderBadge label="Editable Legal Template — Review With Legal Counsel" />
          <p>
            This privacy policy template outlines how B2B product, dealer, and business inquiries
            submitted through the {companyConfig.company.name} public website are processed.
          </p>
          <div>
            <h2 className="text-lg font-bold text-[#0F231A]">1. Information Collected</h2>
            <p className="mt-2">
              When submitting an inquiry, contact details such as your name, company name, email
              address, phone number, selected product or service, and message details are
              transmitted directly to our Company Management System API.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#0F231A]">2. Purpose of Use</h2>
            <p className="mt-2">
              Submitted business details are used strictly to review adhesive, waterproofing,
              resin supply, dealership, or bulk order requests and provide quotations.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#0F231A]">3. Contact Information</h2>
            <p className="mt-2">
              {companyConfig.company.name} — {companyConfig.contact.addressLine}{' '}
              {companyConfig.contact.cityRegion} | Phone:{' '}
              {companyConfig.contact.phoneDisplay} | Email:{' '}
              {companyConfig.contact.emailDisplay}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

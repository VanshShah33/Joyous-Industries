import { companyConfig } from '@/config/companyConfig';
import { PageHero } from '@/components/layout/PageHero';
import { PlaceholderBadge } from '@/components/common/PlaceholderBadge';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export default function TermsAndConditions() {
  useDocumentTitle({
    title: 'Terms and Conditions',
    description: 'Configurable terms and conditions governing use of the public website.',
    path: '/terms-and-conditions',
  });

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms and Conditions"
        description={`Terms governing public website access and B2B inquiry usage for ${companyConfig.company.name}.`}
        breadcrumbs={[{ label: 'Terms and Conditions' }]}
      />

      <section className="section-padding bg-white">
        <div className="mx-auto max-w-3xl space-y-6 px-4 text-sm leading-relaxed text-[#4A5E53] sm:px-6">
          <PlaceholderBadge label="Editable Legal Template — Review With Legal Counsel" />
          <div>
            <h2 className="text-lg font-bold text-[#0F231A]">1. Website Information</h2>
            <p className="mt-2">
              Product descriptions, grade details, and specifications published on this
              website are provided for general B2B reference and remain subject to formal
              technical review and written quotation acceptance.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#0F231A]">2. Quotations &amp; Orders</h2>
            <p className="mt-2">
              Submitting an online inquiry does not constitute a binding manufacturing contract.
              Commercial pricing, lead times, and product specifications are finalized only through
              authorized written quotations and purchase orders.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#0F231A]">3. Intellectual Property &amp; Contact</h2>
            <p className="mt-2">
              All website content, visual materials, and layout assets remain the property of{' '}
              {companyConfig.legal.copyrightHolder} unless otherwise attributed. For official
              inquiries, contact {companyConfig.contact.emailDisplay} or{' '}
              {companyConfig.contact.phoneDisplay} ({companyConfig.contact.addressLine}{' '}
              {companyConfig.contact.cityRegion}).
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

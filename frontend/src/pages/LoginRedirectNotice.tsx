import { Link } from 'react-router-dom';
import { ArrowLeft, Lock } from 'lucide-react';
import { companyConfig } from '@/config/companyConfig';
import { BrandLogo } from '@/components/common/BrandLogo';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

/**
 * Lightweight coexistence route for `/login` when the public website runs standalone.
 * In an integrated deployment alongside the Company Management System, the host router
 * handles `/login` directly without duplicating authentication UI inside the public website.
 */
export default function LoginRedirectNotice() {
  useDocumentTitle({
    title: 'System Portal Login',
    description: 'Portal login route linking to the existing Company Management System.',
    path: '/login',
  });

  return (
    <section className="section-padding bg-[#F0FDF4]">
      <div className="mx-auto max-w-lg px-4 text-center sm:px-6">
        <div className="rounded-xl border border-[#D1E7DD] bg-white p-8 shadow-card sm:p-10">
          <div className="mb-6 flex justify-center">
            <BrandLogo variant="card" />
          </div>
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#14532D]/10 text-[#14532D]">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>
          <h1 className="mt-5 text-2xl font-bold text-[#0F231A]">
            Company Management System Login Route
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#4A5E53]">
            This <code className="rounded bg-[#F0FDF4] px-1.5 py-0.5 text-xs">/login</code>{' '}
            route connects to the existing Company Management System authentication portal. Per
            project scope, no separate login form or duplicate authentication module is created
            within the public website.
          </p>

          {companyConfig.integrations.externalLoginUrl && (
            <a
              href={companyConfig.integrations.externalLoginUrl}
              className="mt-6 inline-flex h-11 items-center justify-center rounded-md bg-[#14532D] px-6 text-sm font-semibold text-white hover:bg-[#15803D]"
            >
              Continue to Configured Portal URL
            </a>
          )}

          <div className="mt-6 border-t border-[#D1E7DD] pt-5">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#14532D] hover:text-[#15803D]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return to Public Website</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

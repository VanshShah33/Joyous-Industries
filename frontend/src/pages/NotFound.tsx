import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export default function NotFound() {
  useDocumentTitle({
    title: 'Page Not Found (404)',
    description: 'The requested page could not be found.',
    path: '/404',
  });

  return (
    <section className="section-padding bg-[#F0FDF4]">
      <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
        <div className="rounded-xl border border-[#D1E7DD] bg-white p-10 shadow-card">
          <div className="text-5xl font-extrabold text-[#14532D]">404</div>
          <h1 className="mt-3 text-2xl font-bold text-[#0F231A]">Page Not Found</h1>
          <p className="mt-2 text-sm text-[#4A5E53]">
            The page you requested does not exist or may have moved. Use the navigation below to
            return to our corporate website.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-[#14532D] px-6 text-sm font-semibold text-white hover:bg-[#15803D]"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Go to Homepage</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex h-11 items-center gap-2 rounded-md border border-[#D1E7DD] px-5 text-sm font-semibold text-[#0F231A] hover:border-[#15803D]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

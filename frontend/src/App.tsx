import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Toaster } from 'sonner';
import { PublicLayout } from '@/components/layout/PublicLayout';

import Home from '@/pages/Home';
const About = lazy(() => import('@/pages/About'));
const Products = lazy(() => import('@/pages/Products'));
const ProductDetails = lazy(() => import('@/pages/ProductDetails'));
const Services = lazy(() => import('@/pages/Services'));
const Infrastructure = lazy(() => import('@/pages/Infrastructure'));
const Gallery = lazy(() => import('@/pages/Gallery'));
const Contact = lazy(() => import('@/pages/Contact'));
const LoginRedirectNotice = lazy(() => import('@/pages/LoginRedirectNotice'));
const PrivacyPolicy = lazy(() => import('@/pages/PrivacyPolicy'));
const TermsAndConditions = lazy(() => import('@/pages/TermsAndConditions'));
const NotFound = lazy(() => import('@/pages/NotFound'));

function RouteLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center bg-white">
      <div className="flex items-center gap-3 text-sm font-medium text-[#4A5E53]">
        <span
          className="h-5 w-5 animate-spin rounded-full border-2 border-[#D1E7DD] border-t-[#14532D]"
          aria-hidden="true"
        />
        <span>Loading page...</span>
      </div>
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Toaster position="top-right" richColors closeButton />
        <Suspense fallback={<RouteLoader />}>
          <Routes>
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:slug" element={<ProductDetails />} />
              <Route path="/services" element={<Services />} />
              <Route path="/infrastructure" element={<Infrastructure />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<LoginRedirectNotice />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;

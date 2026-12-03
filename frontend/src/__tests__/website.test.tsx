import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import * as apiModule from '@/services/api';
import { PublicLayout } from '@/components/layout/PublicLayout';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Products from '@/pages/Products';
import ProductDetails from '@/pages/ProductDetails';
import Services from '@/pages/Services';
import Infrastructure from '@/pages/Infrastructure';
import Gallery from '@/pages/Gallery';
import Contact from '@/pages/Contact';
import LoginRedirectNotice from '@/pages/LoginRedirectNotice';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import TermsAndConditions from '@/pages/TermsAndConditions';
import NotFound from '@/pages/NotFound';

function renderWithRouter(initialEntries: string[]) {
  return render(
    <MotionConfig reducedMotion="always">
      <MemoryRouter initialEntries={initialEntries}>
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
      </MemoryRouter>
    </MotionConfig>,
  );
}

describe('Corporate Manufacturing Public Website', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.spyOn(apiModule, 'fetchWebsiteProducts').mockRejectedValue(new Error('offline'));
    vi.spyOn(apiModule, 'fetchWebsiteProductBySlug').mockRejectedValue(new Error('offline'));
    vi.spyOn(apiModule, 'fetchWebsiteGallery').mockRejectedValue(new Error('offline'));
  });

  it('renders Homepage with all core sections, configurable placeholders, and navigation links', async () => {
    const user = userEvent.setup();
    renderWithRouter(['/']);

    expect(document.title).toMatch(/^Joyous Industries \|/i);

    expect(
      screen.getByAltText(
        /Joyous Industries construction banner showcasing JOYO FIX tile adhesives/i,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: /Nextgen Chemistry Built to Bond & Protect/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText('NEXTGEN CHEMISTRY • ISO 9001:2015')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Explore Our Products/i })).toHaveAttribute(
      'href',
      '/products',
    );
    expect(screen.getByRole('link', { name: /Contact Our Team/i })).toHaveAttribute(
      'href',
      '/contact',
    );

    // Verifies Hero Banner Slider switches to uploaded Tile Adhesive banner (same split layout) and back
    const slide1Dot = screen.getByRole('button', { name: /Show banner slide 1/i });
    const slide2Dot = screen.getByRole('button', { name: /Show banner slide 2/i });
    expect(slide1Dot).toHaveAttribute('aria-current', 'true');
    await user.click(screen.getByRole('button', { name: /Next hero banner/i }));
    expect(slide2Dot).toHaveAttribute('aria-current', 'true');
    expect(
      screen.getByRole('heading', { name: /Tile Adhesive for Stronger Tomorrow/i, level: 2 }),
    ).toBeInTheDocument();
    expect(
      screen.getByAltText(/Joyous Industries Tile Adhesive for Stronger Tomorrow/i),
    ).toBeInTheDocument();
    await user.click(slide1Dot);
    expect(slide1Dot).toHaveAttribute('aria-current', 'true');
    const logoLinks = screen.getAllByRole('link', { name: /Joyous Industries Home/i });
    expect(logoLinks).toHaveLength(2);
    logoLinks.forEach((link) => expect(link).toHaveAttribute('href', '/'));
    expect(
      screen.getAllByAltText(/Joyous Industries — Nextgen Chemistry/i).length,
    ).toBeGreaterThanOrEqual(2);
    expect(screen.queryByRole('link', { name: /^Login$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /System Portal Login/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Facility & Storage/i })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Get In Touch/i })).toHaveAttribute('href', '/contact');
    const primaryNav = screen.getByRole('navigation', { name: /Primary Navigation/i });
    expect(primaryNav.className).toContain('lg:flex');
    expect(primaryNav).not.toHaveTextContent('Manufacturing');
    expect(primaryNav).not.toHaveTextContent('Job Work');
    expect(primaryNav).not.toHaveTextContent('Quality');
    expect(primaryNav).not.toHaveTextContent('Careers');
    expect(
      screen.getByRole('heading', {
        name: /Ready to Place an Order or Partner\?/i,
      }),
    ).toBeInTheDocument();
    // Verifies configurable placeholder partner/testimonial block is absent from Home
    expect(
      screen.queryByText(/Partner Marks & Customer Testimonials Ready for Configuration/i),
    ).not.toBeInTheDocument();

    // Verifies interactive Grade Directory switches grade selection cleanly
    const grade7002Btn = screen.getByRole('button', { name: /7002/i });
    await user.click(grade7002Btn);
    expect(
      await screen.findByRole('heading', { name: /JOYO SHIELD \/ FIX 7002/i }),
    ).toBeInTheDocument();

    // Verifies continuous single-line product showcase & Pause/Resume toggle
    const pauseMarqueeBtn = screen.getByRole('button', { name: /Pause product rotation/i });
    expect(pauseMarqueeBtn).toHaveAttribute('aria-pressed', 'false');
    await user.click(pauseMarqueeBtn);
    expect(screen.getByRole('button', { name: /Resume product rotation/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    // Verifies field applications showcase & ISO/Best Brand seals render on Home
    expect(
      screen.getByRole('heading', { name: /Engineered for Real-World Site Performance/i }),
    ).toBeInTheDocument();
    expect(screen.getByAltText(/Certified ISO 9001:2015 Company/i)).toBeInTheDocument();
    expect(screen.getByAltText(/The Best Brand Emblem/i)).toBeInTheDocument();
    // Verifies official Ahmedabad contact info, floating buttons & horizontal footer social links
    expect(screen.getAllByText(/contact@joyousindustries\.in/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/\+91 – 97275 90994/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/Thakkarbapanagar, Ahmedabad-382350, Gujarat/i)).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Follow Joyous Industries on Instagram/i }),
    ).toHaveAttribute('href', 'https://www.instagram.com/joyousindustries/');
    expect(
      screen.getByRole('link', { name: /Chat with Joyous Industries on WhatsApp/i }),
    ).toHaveAttribute('href', 'https://wa.me/919727590994');
    expect(
      screen.getByRole('link', { name: /Follow Joyous Industries on Facebook/i }),
    ).toHaveAttribute('href', 'https://www.facebook.com/joyousindustries?_rdr');

    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getByRole('link', { name: 'Tile & Block Adhesives' })).toHaveAttribute(
      'href',
      '/products?category=Tile%20%26%20Block%20Adhesives',
    );
    expect(within(footer).getByRole('link', { name: 'Tile & Epoxy Grouts' })).toHaveAttribute(
      'href',
      '/products?category=Tile%20%26%20Epoxy%20Grouts',
    );
    expect(within(footer).getByRole('link', { name: 'Waterproofing Solutions' })).toHaveAttribute(
      'href',
      '/products?category=Waterproofing%20Solutions',
    );
    expect(within(footer).getByRole('link', { name: 'Resins & Epoxy Polymers' })).toHaveAttribute(
      'href',
      '/products?category=Resins%20%26%20Epoxy%20Polymers',
    );
    expect(within(footer).queryByRole('link', { name: /T1–T4 Grade Series/i })).not.toBeInTheDocument();

    const footerSocialNav = screen.getByRole('navigation', { name: /Footer Social Links/i });
    expect(footerSocialNav).toBeInTheDocument();
    expect(
      within(footerSocialNav).getByRole('link', { name: /^Joyous Industries on Instagram$/i }),
    ).toHaveAttribute('href', 'https://www.instagram.com/joyousindustries/');
    expect(
      within(footerSocialNav).getByRole('link', { name: /^Joyous Industries on WhatsApp$/i }),
    ).toHaveAttribute('href', 'https://wa.me/919727590994');
    expect(
      within(footerSocialNav).getByRole('link', { name: /^Joyous Industries on Facebook$/i }),
    ).toHaveAttribute('href', 'https://www.facebook.com/joyousindustries?_rdr');
  }, 30000);

  it('toggles mobile navigation drawer cleanly', async () => {
    const user = userEvent.setup();
    renderWithRouter(['/']);

    expect(document.title).toMatch(/^Joyous Industries \|/i);

    const menuButton = screen.getByRole('button', { name: /Open navigation menu/i });
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');

    await user.click(menuButton);
    expect(screen.getByRole('button', { name: /Close navigation menu/i })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    expect(screen.getByRole('navigation', { name: /Mobile Navigation/i })).toBeInTheDocument();
  });

  it('renders every required public page and custom 404 route', async () => {
    const user = userEvent.setup();
    const routeExpectations: Array<[string, RegExp]> = [
      ['/about', /About Joyous Industries — Nextgen Chemistry/i],
      ['/services', /Manufacturing & Supply Services/i],
      ['/manufacturing', /Page Not Found/i],
      ['/job-work', /Page Not Found/i],
      ['/quality', /Page Not Found/i],
      ['/infrastructure', /Purpose-Built Chemical Production & Storage Facilities/i],
      ['/login', /Company Management System Login Route/i],
      ['/privacy-policy', /Privacy Policy/i],
      ['/terms-and-conditions', /Terms and Conditions/i],
      ['/unknown-nested/path', /Page Not Found/i],
    ];

    for (const [path, headingPattern] of routeExpectations) {
      const { unmount } = renderWithRouter([path]);
      expect(screen.getByRole('heading', { name: headingPattern, level: 1 })).toBeInTheDocument();
      if (path === '/services') {
        expect(
          screen.queryByRole('heading', {
            name: /Construction Chemical & Polymer Manufacturing Solutions/i,
          }),
        ).not.toBeInTheDocument();
        expect(
          screen.getByRole('heading', {
            name: /Tailored Manufacturing Support for Distributors & Brands/i,
          }),
        ).toBeInTheDocument();
      }
      if (path === '/about') {
        expect(
          screen.queryByRole('heading', {
            name: /Nextgen Chemistry Built for Lasting Bond & Protection/i,
          }),
        ).not.toBeInTheDocument();
        expect(
          screen.getByRole('heading', {
            name: /Trusted Construction Chemistry from Ahmedabad/i,
          }),
        ).toBeInTheDocument();
        expect(
          screen.getByRole('heading', { name: /Three Focused Chemical Ecosystems/i }),
        ).toBeInTheDocument();
        const shieldTab = screen.getByRole('tab', { name: /JOYO SHIELD/i });
        expect(shieldTab).toHaveAttribute('aria-selected', 'false');
        await user.click(shieldTab);
        expect(
          await screen.findByText(/Elastomeric & SBR Moisture Protection/i),
        ).toBeInTheDocument();
        expect(shieldTab).toHaveAttribute('aria-selected', 'true');
        expect(
          screen.getByRole('heading', {
            name: /ISO 9001:2015 Certified Quality Management/i,
          }),
        ).toBeInTheDocument();
        expect(
          screen.getByAltText(/ISO 9001:2015 Quality Management Certificate for Joyous Industries/i),
        ).toBeInTheDocument();
        expect(screen.getByText(/^211010809092$/)).toBeInTheDocument();
        expect(screen.getByText('550+')).toBeInTheDocument();
        expect(screen.getByText('320+')).toBeInTheDocument();
        expect(screen.getByText('12+')).toBeInTheDocument();
        expect(screen.queryByText(/Editable History Record/i)).not.toBeInTheDocument();
        expect(screen.queryByText(/companyConfig\.ts/i)).not.toBeInTheDocument();
      }
      unmount();
    }

    const { unmount: unmountFiltered } = renderWithRouter([
      '/products?category=Waterproofing%20Solutions',
    ]);
    expect(
      screen.getAllByRole('link', { name: /JOYO SHIELD 7000 Damp Proof/i }).length,
    ).toBeGreaterThan(0);
    expect(
      screen.queryByRole('link', { name: /JOYO FIX Tile Adhesive \(T1 6001\)/i }),
    ).not.toBeInTheDocument();
    unmountFiltered();
  }, 15000);

  it('filters products by search and category and navigates to ProductDetails & Quote pre-fill', async () => {
    const user = userEvent.setup();
    renderWithRouter(['/products']);

    expect(
      screen.queryByRole('heading', {
        name: /^JOYO FIX, JOYO SHIELD & JOYO EPOX Products$/i,
      }),
    ).not.toBeInTheDocument();

    const searchInput = screen.getByRole('searchbox', { name: /Search products/i });
    await user.type(searchInput, '7003');

    expect(
      screen.getAllByRole('link', { name: /JOYO SHIELD 7003 Damp Guard/i }).length,
    ).toBeGreaterThan(0);
    expect(
      screen.queryByRole('link', { name: /JOYO FIX Tile Adhesive \(T1 6001\)/i }),
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Clear Filters/i }));
    expect(
      screen.getAllByRole('link', { name: /JOYO FIX Tile Adhesive \(T1 6001\)/i }).length,
    ).toBeGreaterThan(0);

    await user.click(
      screen.getAllByRole('link', { name: /JOYO FIX Tile Adhesive \(T3 6003\)/i })[0],
    );
    expect(
      await screen.findByRole('heading', {
        name: /JOYO FIX Tile Adhesive \(T3 6003\)/i,
        level: 1,
      }),
    ).toBeInTheDocument();

    const quoteLink = screen.getByRole('link', { name: /Request a Quote/i });
    expect(quoteLink.getAttribute('href')).toContain('/contact?type=Product%20Inquiry');
    expect(quoteLink.getAttribute('href')).toContain('JOYO%20FIX%20Tile%20Adhesive');

    await user.click(quoteLink);
    expect(
      await screen.findByRole('heading', { name: /Corporate & Plant Contact/i }),
    ).toBeInTheDocument();

    expect(screen.queryByLabelText(/Inquiry Type/i)).not.toBeInTheDocument();
    const productField = screen.getByLabelText(/Product Category/i) as HTMLSelectElement;
    expect(productField.value).toContain('JOYO FIX Tile Adhesive');
    expect(within(productField).getByRole('option', { name: 'Tile & Block Adhesives' })).toBeInTheDocument();
    expect(within(productField).getByRole('option', { name: 'Tile & Epoxy Grouts' })).toBeInTheDocument();
    expect(within(productField).getByRole('option', { name: 'Waterproofing Solutions' })).toBeInTheDocument();
    expect(within(productField).getByRole('option', { name: 'Resins & Epoxy Polymers' })).toBeInTheDocument();
  }, 15000);

  it('filters gallery categories and opens and closes lightbox modal', async () => {
    const user = userEvent.setup();
    renderWithRouter(['/gallery']);

    expect(
      screen.queryByText(/Replaceable Temporary Industrial Imagery/i),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: /Inside Our Products & Plant Operations/i }),
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Filter by Factory/i }));
    const factoryCard = screen.getByRole('button', {
      name: /Dry-Mix Polymer Blending & Bagging Hall/i,
    });
    await user.click(factoryCard);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Close lightbox/i }));
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });

  it('validates contact inquiry form and handles backend unavailability honestly without faking success', async () => {
    const user = userEvent.setup();
    vi.spyOn(apiModule, 'submitWebsiteInquiry').mockRejectedValue(
      Object.assign(new Error('Network Error'), { isAxiosError: true }),
    );

    renderWithRouter(['/contact']);

    // Verifies Contact hero banner section is removed cleanly
    expect(
      screen.queryByRole('heading', { name: /Connect With Joyous Industries/i }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Corporate & Plant Contact/i })).toBeInTheDocument();

    // Verifies Contact page displays the 3 horizontal colored social buttons cleanly
    const contactSocialNav = screen.getByRole('navigation', {
      name: /Direct & Social Channels/i,
    });
    expect(
      within(contactSocialNav).getByRole('link', {
        name: /Connect with Joyous Industries on Instagram/i,
      }),
    ).toHaveAttribute('href', 'https://www.instagram.com/joyousindustries/');
    expect(
      within(contactSocialNav).getByRole('link', {
        name: /Send WhatsApp Inquiry to Joyous Industries/i,
      }),
    ).toHaveAttribute('href', 'https://wa.me/919727590994');
    expect(
      within(contactSocialNav).getByRole('link', {
        name: /Connect with Joyous Industries on Facebook/i,
      }),
    ).toHaveAttribute('href', 'https://www.facebook.com/joyousindustries?_rdr');

    // Submit empty -> validation errors appear
    await user.click(screen.getByRole('button', { name: /Submit Inquiry/i }));
    expect(
      await screen.findByText(/Please enter your full name/i),
    ).toBeInTheDocument();

    // Fill valid payload and submit
    expect(screen.queryByLabelText(/Subject/i)).not.toBeInTheDocument();
    await user.type(screen.getByLabelText(/Full Name/i), 'Alex Mercer');
    await user.type(screen.getByLabelText(/Company Name/i), 'Mercer Builders LLP');
    await user.type(screen.getByLabelText(/Business Email/i), 'alex@mercerbuilders.example');
    await user.type(screen.getByLabelText(/Phone Number/i), '+91 98765 43210');
    await user.type(
      screen.getByLabelText(/Requirement Details/i),
      'Requesting quotation for 500 bags of JOYO FIX T3 6003 Grey tile adhesive.',
    );

    await user.click(screen.getByRole('button', { name: /Submit Inquiry/i }));

    expect(
      await screen.findByText(/Inquiry Submission Temporarily Unavailable/i),
    ).toBeInTheDocument();
    expect(screen.queryByText(/Inquiry Submitted/i)).not.toBeInTheDocument();
  });

  it('submits inquiry successfully when API resolves and shows reference ID', async () => {
    const user = userEvent.setup();
    vi.spyOn(apiModule, 'submitWebsiteInquiry').mockResolvedValue({
      success: true,
      referenceNumber: 'INQ-2026-0042',
      message: 'Recorded in Company Management System.',
    });

    renderWithRouter(['/contact']);

    await user.type(screen.getByLabelText(/Full Name/i), 'Priya Nair');
    await user.type(screen.getByLabelText(/Company Name/i), 'Apex Construction Supply');
    await user.type(screen.getByLabelText(/Business Email/i), 'priya@apexsupply.example');
    await user.type(screen.getByLabelText(/Phone Number/i), '+91 98200 11223');
    await user.type(
      screen.getByLabelText(/Requirement Details/i),
      'Need contract dry-mix blending and 20 kg bagging for polymer tile adhesive.',
    );

    await user.click(screen.getByRole('button', { name: /Submit Inquiry/i }));

    expect(await screen.findByText(/Inquiry Submitted/i)).toBeInTheDocument();
    expect(screen.getByText(/INQ-2026-0042/i)).toBeInTheDocument();
  });
});

import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  ChevronDown,
  Factory,
  Mail,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { companyConfig } from '@/config/companyConfig';
import { primaryNavItems } from '@/data/navigation';
import { BrandLogo } from '@/components/common/BrandLogo';
import { cn } from '@/utils/cn';

const desktopLinkBase =
  'relative inline-flex items-center whitespace-nowrap px-3.5 py-2.5 text-[15px] xl:px-4 xl:text-[15.5px] tracking-[0.005em] transition-colors duration-200 after:pointer-events-none after:absolute after:bottom-1 after:left-3.5 after:right-3.5 xl:after:left-4 xl:after:right-4 after:h-[2.5px] after:rounded-full after:bg-[#15803D] after:transition-transform after:duration-200 after:origin-center';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-t-[3px] border-t-[#14532D] border-b bg-white/95 backdrop-blur-md transition-all duration-200 lg:border-t-0',
        scrolled ? 'border-b-[#C7DFD0] shadow-nav' : 'border-b-[#E2EFE7]',
      )}
    >
      {/* Slim Corporate Utility Strip (desktop) */}
      <div className="hidden h-[30px] bg-[#14532D] text-emerald-50/90 lg:block">
        <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between px-4 text-[11px] font-medium tracking-[0.02em] sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" aria-hidden="true" />
              ISO 9001:2015 Certified Manufacturing
            </span>
            <span className="text-white/25" aria-hidden="true">
              |
            </span>
            <span className="text-emerald-100/80">
              JOYO FIX · JOYO SHIELD · JOYO EPOX
            </span>
          </div>

          <div className="flex items-center gap-4">
            {companyConfig.contact.phoneHref && (
              <a
                href={companyConfig.contact.phoneHref}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Phone className="h-3 w-3 text-[#4ADE80]" aria-hidden="true" />
                <span>{companyConfig.contact.phoneDisplay}</span>
              </a>
            )}
            {companyConfig.contact.phoneHref && companyConfig.contact.emailHref && (
              <span className="text-white/25" aria-hidden="true">
                |
              </span>
            )}
            {companyConfig.contact.emailHref && (
              <a
                href={companyConfig.contact.emailHref}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Mail className="h-3 w-3 text-[#4ADE80]" aria-hidden="true" />
                <span>{companyConfig.contact.emailDisplay}</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Main Navigation Row aligned with site grid */}
      <div className="mx-auto flex h-[70px] sm:h-[74px] lg:h-[78px] max-w-[1320px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo Lockup */}
        <Link
          to="/"
          className="flex shrink-0 items-center py-1 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2"
          aria-label={`${companyConfig.company.name} Home`}
        >
          <BrandLogo variant="header" />
        </Link>

        {/* Clean Architectural Navigation (visible from lg 1024px+) */}
        <nav
          ref={dropdownRef}
          className="hidden lg:flex items-center justify-center gap-2 lg:gap-3 xl:gap-5"
          aria-label="Primary Navigation"
        >
          {primaryNavItems.map((item) => {
            if (item.children && item.children.length > 0) {
              const isOpen = openDropdown === item.label;
              const isParentActive =
                pathname.startsWith(item.to) ||
                item.children.some((sub) => pathname.startsWith(sub.to));
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <div
                    className={cn(
                      'relative inline-flex items-center whitespace-nowrap transition-colors duration-200 after:pointer-events-none after:absolute after:bottom-0.5 after:left-3 after:right-3 after:h-[2px] after:rounded-full after:bg-[#15803D] after:transition-transform after:duration-200',
                      isParentActive
                        ? 'font-semibold text-[#14532D] after:scale-x-100'
                        : 'font-medium text-[#2A3B32] hover:text-[#15803D] after:scale-x-0 hover:after:scale-x-100',
                    )}
                  >
                    <NavLink
                      to={item.to}
                      className="py-2.5 pl-3.5 pr-1 text-[15px] xl:pl-4 xl:text-[15.5px] tracking-[0.005em]"
                    >
                      {item.label}
                    </NavLink>
                    <button
                      type="button"
                      aria-label={`Toggle ${item.label} submenu`}
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                      className="py-2 pr-2.5 text-current"
                    >
                      <ChevronDown
                        className={cn(
                          'h-3.5 w-3.5 transition-transform duration-150',
                          isOpen && 'rotate-180',
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {isOpen && (
                    <div className="absolute left-0 top-full pt-2.5">
                      <div className="w-80 rounded-xl border border-[#D1E7DD] bg-white p-2 shadow-card-hover">
                        {item.children.map((sub, idx) => {
                          const SubIcon = idx === 0 ? Factory : Building2;
                          return (
                            <NavLink
                              key={sub.to}
                              to={sub.to}
                              className={({ isActive }) =>
                                cn(
                                  'flex items-start gap-3 rounded-lg px-3.5 py-3 transition-colors',
                                  isActive
                                    ? 'bg-[#ECFDF5] text-[#14532D]'
                                    : 'text-[#0F231A] hover:bg-[#F0FDF4] hover:text-[#15803D]',
                                )
                              }
                            >
                              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#14532D]/8 text-[#14532D]">
                                <SubIcon className="h-4 w-4" aria-hidden="true" />
                              </span>
                              <div>
                                <div className="text-sm font-semibold">{sub.label}</div>
                                {sub.description && (
                                  <div className="mt-0.5 text-xs leading-snug text-[#4A5E53]">
                                    {sub.description}
                                  </div>
                                )}
                              </div>
                            </NavLink>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    desktopLinkBase,
                    isActive
                      ? 'font-semibold text-[#14532D] after:scale-x-100'
                      : 'font-medium text-[#1D2F26] hover:text-[#15803D] after:scale-x-0 hover:after:scale-x-100',
                  )
                }
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Right Action Cluster: Primary Pill CTA + Mobile Drawer Trigger */}
        <div className="flex shrink-0 items-center gap-2.5">
          <Link
            to="/contact"
            className="group hidden sm:inline-flex h-10 lg:h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#14532D] px-6 text-[14px] lg:text-[14.5px] font-semibold text-white shadow-sm transition-all hover:bg-[#15803D] hover:shadow-md"
          >
            <span>Get In Touch</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#D1E7DD] text-[#0F231A] hover:bg-[#F0FDF4]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-[#D1E7DD] bg-white lg:hidden"
          >
            <nav
              className="mx-auto max-h-[calc(100vh-4rem)] max-w-[1320px] space-y-1 overflow-y-auto px-4 py-4 sm:px-6"
              aria-label="Mobile Navigation"
            >
              {primaryNavItems.map((item) => (
                <div key={item.label}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      cn(
                        'block rounded-r-lg border-l-2 px-3.5 py-2.5 text-sm transition-colors',
                        isActive
                          ? 'border-[#15803D] bg-[#F0FDF4] font-semibold text-[#14532D]'
                          : 'border-transparent font-medium text-[#0F231A] hover:bg-[#F8FCF9]',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                  {item.children && (
                    <div className="ml-4 mt-1 space-y-1 border-l border-[#D1E7DD] pl-3">
                      {item.children.map((sub) => (
                        <NavLink
                          key={sub.to}
                          to={sub.to}
                          className={({ isActive }) =>
                            cn(
                              'block rounded-lg px-3 py-2 text-xs font-medium transition-colors',
                              isActive
                                ? 'bg-[#ECFDF5] font-semibold text-[#14532D]'
                                : 'text-[#4A5E53] hover:bg-[#F0FDF4] hover:text-[#0F231A]',
                            )
                          }
                        >
                          {sub.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <div className="mt-4 border-t border-[#D1E7DD] pt-4 sm:hidden">
                <Link
                  to="/contact"
                  className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full bg-[#14532D] text-sm font-semibold text-white hover:bg-[#15803D]"
                >
                  <span>Get In Touch</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import { useEffect, useState } from 'react';
import { getSocialChannels } from '@/data/socialChannels';

export function FloatingSocialButtons() {
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const items = getSocialChannels();

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const footerEl = document.querySelector('footer');
    if (!footerEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setIsFooterVisible(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.05 },
    );

    observer.observe(footerEl);
    return () => observer.disconnect();
  }, []);

  if (items.length === 0) return null;

  return (
    <aside
      aria-label="Floating Social & Contact Buttons"
      aria-hidden={isFooterVisible}
      className={`fixed bottom-5 right-4 z-40 flex flex-col items-end gap-2.5 transition-all duration-300 sm:bottom-6 sm:right-6 ${
        isFooterVisible ? 'pointer-events-none translate-y-2 opacity-0' : 'opacity-100'
      }`}
    >
      {items.map((item) => (
        <a
          key={item.id}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.floatingAriaLabel}
          tabIndex={isFooterVisible ? -1 : undefined}
          className="group relative flex items-center"
        >
          <span className="pointer-events-none mr-2.5 hidden rounded-md bg-[#14532D] px-2.5 py-1 text-xs font-semibold text-white opacity-0 shadow-md transition-all duration-200 translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 sm:inline-block">
            {item.label}
          </span>
          <span
            className={`flex h-11 w-11 items-center justify-center rounded-full text-white shadow-lg ring-2 ring-white/95 transition-transform duration-200 group-hover:scale-110 group-focus-visible:outline-none group-focus-visible:ring-[#14532D] sm:h-12 sm:w-12 ${item.buttonClass}`}
          >
            {item.icon}
          </span>
        </a>
      ))}
    </aside>
  );
}

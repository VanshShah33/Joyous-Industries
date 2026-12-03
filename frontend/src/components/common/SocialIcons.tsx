import { getSocialChannels } from '@/data/socialChannels';

interface SocialLinksRowProps {
  variant: 'footer' | 'contact';
  navAriaLabel: string;
  className?: string;
}

const variantClasses: Record<SocialLinksRowProps['variant'], string> = {
  footer:
    'h-10 w-10 ring-2 ring-white/90 focus-visible:ring-[#4ADE80]',
  contact:
    'h-11 w-11 ring-2 ring-white focus-visible:ring-[#14532D]',
};

/** Horizontal row of colored circular social logo buttons shared by Footer and Contact pages. */
export function SocialLinksRow({
  variant,
  navAriaLabel,
  className = '',
}: SocialLinksRowProps) {
  const channels = getSocialChannels();
  if (channels.length === 0) return null;

  return (
    <nav
      aria-label={navAriaLabel}
      className={`flex flex-row items-center gap-2.5 ${className}`.trim()}
    >
      {channels.map((item) => (
        <a
          key={item.id}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={variant === 'footer' ? item.footerAriaLabel : item.contactAriaLabel}
          title={item.label}
          className={`flex items-center justify-center rounded-full text-white shadow-md transition-transform duration-200 hover:scale-110 focus-visible:outline-none ${variantClasses[variant]} ${item.buttonClass}`}
        >
          {item.icon}
        </a>
      ))}
    </nav>
  );
}

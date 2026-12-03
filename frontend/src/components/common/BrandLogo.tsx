import { companyConfig } from '@/config/companyConfig';
import { siteImages } from '@/data/media';
import { cn } from '@/utils/cn';

interface BrandLogoProps {
  variant?: 'header' | 'footer' | 'card';
  className?: string;
}

export function BrandLogo({ variant = 'header', className }: BrandLogoProps) {
  const altText = `${companyConfig.company.name} — ${companyConfig.company.tagline}`;

  if (variant === 'footer') {
    return (
      <div
        className={cn(
          'inline-flex items-center justify-center rounded-xl bg-white px-5 py-3.5 shadow-sm ring-1 ring-white/15',
          className,
        )}
      >
        <img
          src={siteImages.brandLogo}
          alt={altText}
          width={1024}
          height={873}
          loading="lazy"
          decoding="async"
          className="h-20 w-auto object-contain sm:h-24"
        />
      </div>
    );
  }

  if (variant === 'card') {
    return (
      <div
        className={cn(
          'inline-flex items-center justify-center rounded-xl border border-[#D1E7DD] bg-white px-4 py-3 shadow-sm',
          className,
        )}
      >
        <img
          src={siteImages.brandLogo}
          alt={altText}
          width={1024}
          height={873}
          loading="lazy"
          decoding="async"
          className="h-16 w-auto object-contain sm:h-20"
        />
      </div>
    );
  }

  return (
    <img
      src={siteImages.brandLogo}
      alt={altText}
      width={1024}
      height={873}
      loading="eager"
      decoding="sync"
      className={cn(
        'h-12 w-auto object-contain sm:h-14 lg:h-[60px] xl:h-[64px]',
        className,
      )}
    />
  );
}

import { useState, type ImgHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

interface OptimizedImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  aspectClassName?: string;
  containerClassName?: string;
  priority?: boolean;
}

export function OptimizedImage({
  src,
  alt,
  className,
  aspectClassName,
  containerClassName,
  priority = false,
  ...props
}: OptimizedImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={cn(
        'relative overflow-hidden',
        containerClassName ?? 'bg-[#F0FDF4]',
        aspectClassName,
      )}
    >
      {!loaded && !priority && (
        <div
          className="absolute inset-0 animate-pulse bg-slate-200/70"
          aria-hidden="true"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        onLoad={() => setLoaded(true)}
        className={cn(
          'h-full w-full object-cover transition-opacity duration-300',
          loaded || priority ? 'opacity-100' : 'opacity-0',
          className,
        )}
        {...props}
      />
    </div>
  );
}

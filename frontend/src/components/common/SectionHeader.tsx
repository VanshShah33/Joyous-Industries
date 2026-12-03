import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  action,
  className,
}: SectionHeaderProps) {
  const isCentered = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        isCentered ? 'mx-auto max-w-3xl items-center text-center' : 'items-start text-left',
        action && !isCentered && 'md:flex-row md:items-end md:justify-between',
        className,
      )}
    >
      <div className={cn(isCentered ? 'max-w-3xl' : 'max-w-2xl')}>
        {eyebrow && (
          <div
            className={cn(
              'mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em]',
              isDark ? 'text-[#4ADE80]' : 'text-[#15803D]',
            )}
          >
            <span
              className={cn('inline-block h-0.5 w-6', isDark ? 'bg-[#4ADE80]' : 'bg-[#15803D]')}
              aria-hidden="true"
            />
            <span>{eyebrow}</span>
          </div>
        )}
        <h2
          className={cn(
            'text-3xl font-bold tracking-tight sm:text-4xl',
            isDark ? 'text-white' : 'text-[#0F231A]',
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              'mt-3 text-base leading-relaxed sm:text-lg',
              isDark ? 'text-emerald-100/80' : 'text-[#4A5E53]',
            )}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

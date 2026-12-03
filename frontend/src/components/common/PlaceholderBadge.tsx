import { Info } from 'lucide-react';
import { cn } from '@/utils/cn';

interface PlaceholderBadgeProps {
  label?: string;
  className?: string;
}

export function PlaceholderBadge({
  label = 'Editable Placeholder Content',
  className,
}: PlaceholderBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded border border-[#D1E7DD] bg-[#F0FDF4] px-2.5 py-1 text-[11px] font-medium text-[#4A5E53]',
        className,
      )}
    >
      <Info className="h-3 w-3 text-[#15803D]" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

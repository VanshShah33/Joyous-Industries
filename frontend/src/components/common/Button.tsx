import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-md text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'bg-[#14532D] text-white shadow-sm hover:bg-[#0F4423] active:translate-y-px',
        secondary:
          'bg-[#15803D] text-white shadow-sm hover:bg-[#166534] active:translate-y-px',
        accent:
          'bg-[#16A34A] text-white shadow-sm hover:bg-[#15803D] active:translate-y-px',
        outline:
          'border border-[#D1E7DD] bg-white text-[#0F231A] hover:border-[#15803D] hover:text-[#14532D] hover:bg-[#F0FDF4]',
        outlineLight:
          'border border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20',
        ghost: 'text-[#14532D] hover:bg-[#F0FDF4] hover:text-[#15803D]',
      },
      size: {
        sm: 'h-9 px-3.5 text-xs',
        md: 'h-11 px-5 text-sm',
        lg: 'h-12 px-7 text-base',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  children: ReactNode;
}

export function Button({ className, variant, size, children, ...props }: ButtonProps) {
  return (
    <button className={cn(buttonVariants({ variant, size }), className)} {...props}>
      {children}
    </button>
  );
}

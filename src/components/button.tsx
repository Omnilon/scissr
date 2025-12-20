import type { ButtonHTMLAttributes } from 'react';

import { Slot } from '@radix-ui/react-slot';

import { cn } from '@/lib/utils';

const baseStyles =
  'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none';

const variants = {
  primary:
    'bg-accent text-bg shadow-glow hover:translate-y-[-1px] hover:shadow-[0_0_28px_rgba(154,139,255,0.45)]',
  secondary: 'bg-surface text-text border border-white/10 hover:border-accent/50',
  ghost: 'bg-transparent text-text hover:bg-white/5',
  amber: 'bg-amber text-bg shadow-glow hover:brightness-110',
  outline: 'border border-accent/40 text-text hover:border-accent'
};

const sizes = {
  sm: 'text-xs px-3 py-1.5',
  md: 'text-sm px-5 py-2.5',
  lg: 'text-base px-6 py-3'
};

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  asChild?: boolean;
};

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : 'button';

  return (
    <Comp
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}

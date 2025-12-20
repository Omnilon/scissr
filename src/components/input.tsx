import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';

import { cn } from '@/lib/utils';

const baseStyles =
  'w-full rounded-xl border border-white/10 bg-surface px-4 py-2.5 text-sm text-text placeholder:text-muted/70 focus:border-accent/60 focus:ring-1 focus:ring-accent/60 transition';

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(baseStyles, className)} {...props} />;
}

export function TextArea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(baseStyles, 'min-h-[120px]', className)} {...props} />;
}

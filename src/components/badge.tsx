import { cn } from '@/lib/utils';

export function Badge({
  label,
  variant = 'default'
}: {
  label: string;
  variant?: 'default' | 'accent' | 'warning';
}) {
  const styles = {
    default: 'bg-white/5 text-muted border-white/10',
    accent: 'bg-accent/20 text-text border-accent/40',
    warning: 'bg-amber/20 text-amber border-amber/40'
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide',
        styles[variant]
      )}
    >
      {label}
    </span>
  );
}

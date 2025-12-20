import { cn } from '@/lib/utils';

export function HUDLabel({
  label,
  className
}: {
  label: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted',
        className
      )}
    >
      {label}
    </span>
  );
}

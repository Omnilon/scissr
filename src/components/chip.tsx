import { cn } from '@/lib/utils';

export function Chip({
  label,
  active,
  className,
  onClick
}: {
  label: string;
  active?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'rounded-full border px-3 py-1 text-xs font-medium transition',
        active
          ? 'border-accent/60 bg-accent/20 text-text'
          : 'border-white/10 bg-white/5 text-muted hover:border-accent/40',
        className
      )}
    >
      {label}
    </button>
  );
}

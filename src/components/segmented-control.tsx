import { cn } from '@/lib/utils';

export function SegmentedControl({
  options,
  value,
  onChange
}: {
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex items-center gap-1 rounded-full border border-white/10 bg-surface px-1 py-1">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          className={cn(
            'rounded-full px-3 py-1 text-xs font-medium transition',
            value === option.value
              ? 'bg-accent/25 text-text'
              : 'text-muted hover:text-text'
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

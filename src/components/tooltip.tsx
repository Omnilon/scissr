import { cn } from '@/lib/utils';

export function Tooltip({
  label,
  children,
  className
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={cn('group relative inline-flex', className)}>
      {children}
      <span className="pointer-events-none absolute left-1/2 top-full z-20 mt-2 w-max -translate-x-1/2 rounded-md border border-white/10 bg-surface px-2 py-1 text-[11px] text-muted opacity-0 transition group-hover:opacity-100">
        {label}
      </span>
    </span>
  );
}

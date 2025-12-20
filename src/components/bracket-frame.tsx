import { cn } from '@/lib/utils';

export function BracketFrame({
  children,
  className,
  glow = false
}: {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
}) {
  const cornerClass = cn(
    'pointer-events-none absolute h-4 w-4 border border-accent/50',
    glow && 'shadow-[0_0_18px_rgba(154,139,255,0.35)]'
  );

  return (
    <div className={cn('relative', className)}>
      <span className={cn(cornerClass, 'left-0 top-0 border-b-0 border-r-0')} />
      <span className={cn(cornerClass, 'right-0 top-0 border-b-0 border-l-0')} />
      <span className={cn(cornerClass, 'left-0 bottom-0 border-t-0 border-r-0')} />
      <span className={cn(cornerClass, 'right-0 bottom-0 border-t-0 border-l-0')} />
      {children}
    </div>
  );
}

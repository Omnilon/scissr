import { cn } from '@/lib/utils';

export function Tabs({
  tabs,
  activeId,
  onChange
}: {
  tabs: { id: string; label: string }[];
  activeId: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onChange(tab.id)}
          className={cn(
            'rounded-full px-4 py-1.5 text-xs font-medium transition',
            activeId === tab.id
              ? 'bg-accent/20 text-text'
              : 'text-muted hover:text-text'
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

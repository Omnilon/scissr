'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { appNav } from '@/lib/nav';
import { cn } from '@/lib/utils';

export function AppNav() {
  const pathname = usePathname();

  return (
    <nav className="flex h-full flex-col gap-2 px-4 py-6">
      <div className="mb-6 flex items-center gap-3 px-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-accent/40 bg-accent/20 font-semibold text-text">
          S
        </div>
        <div>
          <div className="text-sm font-semibold">Scisr</div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">SECURE</div>
        </div>
      </div>
      {appNav.map((item) => {
        const active = pathname.startsWith(item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition',
              active
                ? 'bg-accent/20 text-text shadow-[0_0_18px_rgba(154,139,255,0.2)]'
                : 'text-muted hover:bg-white/5 hover:text-text'
            )}
          >
            <Icon className="h-5 w-5" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { adminNav } from '@/lib/nav';
import { cn } from '@/lib/utils';

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className="flex h-full flex-col gap-2 px-4 py-6">
      <div className="mb-6 px-2">
        <div className="text-xs uppercase tracking-[0.3em] text-muted">Admin</div>
        <div className="mt-2 text-sm font-semibold">Scisr Console</div>
      </div>
      {adminNav.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'rounded-xl px-3 py-2 text-sm transition',
              active ? 'bg-accent/20 text-text' : 'text-muted hover:bg-white/5 hover:text-text'
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

'use client';

import { useMemo } from 'react';
import { usePathname } from 'next/navigation';

import { cn } from '@/lib/utils';

const labels: Record<string, string> = {
  app: 'App',
  grid: 'Grid',
  messages: 'Messages',
  explore: 'Explore',
  network: 'Network',
  safety: 'Safety',
  settings: 'Settings',
  me: 'Profile',
  admin: 'Admin',
  reports: 'Reports',
  users: 'Users',
  credits: 'Credits',
  roles: 'Roles',
  audit: 'Audit Logs'
};

export function MiniMap({ className }: { className?: string }) {
  const pathname = usePathname();

  const trail = useMemo(() => {
    const parts = pathname.split('/').filter(Boolean);
    if (!parts.length) return 'Landing';
    return parts.map((part) => labels[part] ?? part).join(' > ');
  }, [pathname]);

  return (
    <div
      className={cn(
        'glass-panel pointer-events-none fixed bottom-6 right-6 z-30 flex items-center gap-3 rounded-full border border-white/10 px-4 py-2 text-xs text-muted shadow-panel',
        className
      )}
    >
      <span className="font-mono tracking-[0.2em] text-accent/70">MAP</span>
      <span className="text-text">{trail}</span>
    </div>
  );
}

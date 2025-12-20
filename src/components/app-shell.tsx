import { ReactNode } from 'react';

import { AppNav } from '@/components/app-nav';
import { HUDLabel } from '@/components/hud-label';
import { cn } from '@/lib/utils';

export function AppShell({
  children,
  rightPanel,
  className
}: {
  children: ReactNode;
  rightPanel: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex h-screen w-full gap-6 px-6 py-6', className)}>
      <aside className="glass-panel hidden w-64 shrink-0 rounded-2xl border border-white/10 lg:block">
        <AppNav />
      </aside>
      <main className="flex min-w-0 flex-1 flex-col gap-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <HUDLabel label="SCISR [SYNC]" />
            <span className="text-xs text-muted">Safe WLW space · 18+ only</span>
          </div>
          <div className="hidden items-center gap-2 text-xs text-muted md:flex">
            <span className="font-mono">HUD</span>
            <span className="h-px w-8 bg-white/20" />
            <span>SECURE CHAT READY</span>
          </div>
        </div>
        <div className="grid flex-1 grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
          <section className="grid-mask min-h-0 rounded-2xl border border-white/10 bg-surface/40 p-6">
            {children}
          </section>
          <aside className="hidden rounded-2xl border border-white/10 bg-surface/70 p-6 xl:block">
            {rightPanel}
          </aside>
        </div>
      </main>
    </div>
  );
}

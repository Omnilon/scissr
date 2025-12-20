import { AdminNav } from '@/components/admin-nav';
import { HUDLabel } from '@/components/hud-label';

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen w-full gap-6 px-6 py-6">
      <aside className="glass-panel hidden w-60 shrink-0 rounded-2xl border border-white/10 lg:block">
        <AdminNav />
      </aside>
      <main className="flex min-w-0 flex-1 flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <HUDLabel label="ADMIN / CONTROL" />
            <div className="mt-2 text-sm text-muted">Moderation and compliance workspace.</div>
          </div>
          <div className="text-xs uppercase tracking-[0.2em] text-muted">RBAC enforced</div>
        </div>
        <section className="grid-mask rounded-2xl border border-white/10 bg-surface/40 p-6">
          {children}
        </section>
      </main>
    </div>
  );
}

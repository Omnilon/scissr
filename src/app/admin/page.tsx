import { BracketFrame } from '@/components/bracket-frame';
import { Sparkline } from '@/components/sparkline';
import { getAdminMetrics } from '@/lib/admin';

export default async function AdminDashboard() {
  const metrics = await getAdminMetrics();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Moderation overview</h2>
        <p className="text-sm text-muted">Live health metrics for Scisr.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <BracketFrame className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="text-xs uppercase tracking-[0.2em] text-muted">New reports</div>
          <div className="mt-3 flex items-center justify-between">
            <div className="text-3xl font-semibold text-text">{metrics.newReports}</div>
            <div className="text-accent">
              <Sparkline values={metrics.reportTrend} />
            </div>
          </div>
        </BracketFrame>
        <BracketFrame className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="text-xs uppercase tracking-[0.2em] text-muted">Active users</div>
          <div className="mt-3 text-3xl font-semibold text-text">{metrics.activeUsers}</div>
          <div className="mt-2 text-xs text-muted">Status: Healthy</div>
        </BracketFrame>
        <BracketFrame className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="text-xs uppercase tracking-[0.2em] text-muted">Flagged profiles</div>
          <div className="mt-3 text-3xl font-semibold text-text">{metrics.flaggedProfiles}</div>
          <div className="mt-2 text-xs text-muted">Review queue prioritized</div>
        </BracketFrame>
      </div>
    </div>
  );
}

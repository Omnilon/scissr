import { BracketFrame } from '@/components/bracket-frame';
import { HUDLabel } from '@/components/hud-label';

export default function SafetyPage() {
  return (
    <div className="space-y-6">
      <HUDLabel label="SAFETY CENTER" />
      <h2 className="text-2xl font-semibold">Safety is the default setting.</h2>
      <p className="text-sm text-muted">
        Scisr is 18+ only. We protect WLW spaces with clear rules, proactive moderation, and
        transparent reporting.
      </p>

      <div className="grid gap-6 lg:grid-cols-2">
        <BracketFrame className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="text-sm font-semibold">Community guidelines</div>
          <ul className="mt-3 space-y-2 text-xs text-muted">
            <li>Respect consent and boundaries at all times.</li>
            <li>No hate, harassment, or fetishization.</li>
            <li>No sharing private or explicit content without consent.</li>
            <li>Report underage profiles immediately.</li>
          </ul>
        </BracketFrame>
        <BracketFrame className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="text-sm font-semibold">Reporting steps</div>
          <ol className="mt-3 space-y-2 text-xs text-muted">
            <li>Open a profile or chat and tap Report.</li>
            <li>Select a reason and add supporting details.</li>
            <li>Our moderators triage within 24 hours.</li>
          </ol>
        </BracketFrame>
      </div>

      <BracketFrame className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <div className="text-sm font-semibold">Privacy tips</div>
        <div className="mt-3 grid gap-3 text-xs text-muted lg:grid-cols-3">
          <div>Share only what feels safe. You control your visibility.</div>
          <div>Use in-app chat for first contact, not external apps.</div>
          <div>Report and block quickly — we’ll take it from there.</div>
        </div>
      </BracketFrame>
    </div>
  );
}

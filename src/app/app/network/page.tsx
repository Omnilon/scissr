import { BracketFrame } from '@/components/bracket-frame';

export default function NetworkPage() {
  return (
    <BracketFrame className="rounded-2xl border border-white/10 bg-white/5 p-6">
      <div className="text-sm font-semibold">Network</div>
      <p className="mt-3 text-xs text-muted">
        Shared circles, professional connections, and safe referrals will live here.
      </p>
    </BracketFrame>
  );
}

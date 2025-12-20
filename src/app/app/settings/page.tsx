import { BracketFrame } from '@/components/bracket-frame';

export default function SettingsPage() {
  return (
    <BracketFrame className="rounded-2xl border border-white/10 bg-white/5 p-6">
      <div className="text-sm font-semibold">Settings</div>
      <p className="mt-3 text-xs text-muted">
        Manage account preferences, notifications, and security controls here.
      </p>
    </BracketFrame>
  );
}

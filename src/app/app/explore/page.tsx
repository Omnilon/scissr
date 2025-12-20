import { BracketFrame } from '@/components/bracket-frame';

export default function ExplorePage() {
  return (
    <BracketFrame className="rounded-2xl border border-white/10 bg-white/5 p-6">
      <div className="text-sm font-semibold">Explore</div>
      <p className="mt-3 text-xs text-muted">
        Curated collections, events, and community highlights will surface here.
      </p>
    </BracketFrame>
  );
}

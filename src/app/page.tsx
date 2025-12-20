import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/button';
import { BracketFrame } from '@/components/bracket-frame';
import { HUDLabel } from '@/components/hud-label';
import { IconSpark } from '@/components/icons';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-bg px-10 py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-16">
        <header className="flex flex-col gap-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Image src="/brand/logo.png" alt="Scisr" width={42} height={42} />
              <div>
                <div className="text-sm font-semibold tracking-[0.12em]">SCISR</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">18+ only</div>
              </div>
            </div>
            <Link href="/login" className="text-xs uppercase tracking-[0.2em] text-muted">
              Enter
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <HUDLabel label="SCISR / WLW" />
              <h1 className="text-5xl font-semibold leading-tight text-balance">
                The calm, protected WLW space built for real connection.
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-muted">
                Scisr is a women-loving-women alternative to grid dating — refined, safe, and designed
                around consent and clarity. A warm tech surface with a protective frame.
              </p>
              <div className="flex items-center gap-4">
                <Button asChild>
                  <Link href="/login">Create account</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/login">Sign in</Link>
                </Button>
              </div>
            </div>

            <BracketFrame className="rounded-2xl border border-white/10 bg-surface/80 p-6 shadow-panel" glow>
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.2em] text-muted">Protection Layer</span>
                <IconSpark className="h-4 w-4 text-accent" />
              </div>
              <div className="mt-6 grid gap-4">
                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="text-sm font-semibold">Verified profiles only</div>
                  <div className="text-xs text-muted">Flags, audits, and human moderation.</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="text-sm font-semibold">Clear discovery</div>
                  <div className="text-xs text-muted">Grid-first scanning, rich profiles, no chaos.</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="text-sm font-semibold">Community-first</div>
                  <div className="text-xs text-muted">Empowering WLW spaces with real safety tools.</div>
                </div>
              </div>
            </BracketFrame>
          </div>
        </header>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {[
            {
              title: 'Grid + Light',
              copy: 'High-contrast hierarchy with grid-perfect alignment.'
            },
            {
              title: 'Human Touch',
              copy: 'Warmth in tone, soft glow in focus and hover.'
            },
            {
              title: 'Retrofuture',
              copy: 'HUD-inspired microcopy without clutter.'
            }
          ].map((item) => (
            <BracketFrame
              key={item.title}
              className="rounded-2xl border border-white/10 bg-surface/70 p-6"
            >
              <div className="text-sm font-semibold">{item.title}</div>
              <div className="mt-2 text-xs text-muted">{item.copy}</div>
            </BracketFrame>
          ))}
        </section>
      </div>
    </div>
  );
}

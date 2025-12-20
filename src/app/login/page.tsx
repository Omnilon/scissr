'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';

import { Button } from '@/components/button';
import { BracketFrame } from '@/components/bracket-frame';
import { HUDLabel } from '@/components/hud-label';
import { Input } from '@/components/input';
import { useToast } from '@/components/toast';

const errorCopy: Record<string, string> = {
  ACCOUNT_RESTRICTED: 'This account is restricted. Contact support if this is unexpected.',
  ACCOUNT_LOCKED: 'Too many attempts. Please wait 15 minutes before trying again.',
  ACCEPT_18_REQUIRED: 'Please confirm you are 18+ to continue.'
};

export default function LoginPage() {
  const router = useRouter();
  const params = useSearchParams();
  const { push } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [accept18, setAccept18] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [adminReveal, setAdminReveal] = useState(false);

  const adminMode = useMemo(() => params.get('admin') === '1', [params]);

  useEffect(() => {
    const stored = window.localStorage.getItem('scisr:sound');
    if (stored) setSoundOn(stored === 'on');
  }, []);

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.ctrlKey && event.altKey && event.key.toLowerCase() === 'a') {
        setAdminReveal(true);
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    const res = await signIn('credentials', {
      redirect: false,
      email,
      password,
      accept18: accept18 ? 'true' : 'false'
    });

    setLoading(false);

    if (!res?.ok) {
      const message = res?.error ? errorCopy[res.error] ?? 'Sign in failed.' : 'Sign in failed.';
      push({ title: 'Unable to sign in', description: message, tone: 'warning' });
      return;
    }

    const sessionRes = await fetch('/api/session');
    if (sessionRes.ok) {
      const session = await sessionRes.json();
      if (session?.user?.role === 'ADMIN' || session?.user?.role === 'MODERATOR') {
        router.push('/admin');
        return;
      }
    }

    router.push('/app');
  }

  function toggleSound() {
    const next = !soundOn;
    setSoundOn(next);
    window.localStorage.setItem('scisr:sound', next ? 'on' : 'off');
  }

  return (
    <div className="min-h-screen bg-bg px-8 py-16">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <HUDLabel label="SCISR / LOGIN" />
          <h1 className="text-4xl font-semibold leading-tight text-balance">
            Safe, professional WLW connections — built with protection in mind.
          </h1>
          <p className="max-w-lg text-sm text-muted">
            Scisr is 18+ only. We’re designing a calmer, clearer alternative to swipe noise — with
            safety tools and trusted moderation baked in.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <BracketFrame className="rounded-2xl border border-white/10 bg-surface/70 p-5">
              <div className="text-xs uppercase tracking-[0.2em] text-muted">Secure</div>
              <div className="mt-3 text-sm text-text">Verified profiles, reporting, and audit logs.</div>
            </BracketFrame>
            <BracketFrame className="rounded-2xl border border-white/10 bg-surface/70 p-5">
              <div className="text-xs uppercase tracking-[0.2em] text-muted">Focused</div>
              <div className="mt-3 text-sm text-text">Grid-first discovery with rich profiles.</div>
            </BracketFrame>
          </div>
          <div className="text-xs text-muted">
            By continuing you agree to our <Link href="/">Terms</Link> and{' '}
            <Link href="/">Privacy Policy</Link>.
          </div>
        </div>

        <BracketFrame className="glass-panel rounded-2xl border border-white/10 p-8 shadow-panel" glow>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">{adminMode ? 'Admin Sign In' : 'Member Sign In'}</div>
              <div className="text-xs text-muted">Use demo credentials from .env</div>
            </div>
            <button
              type="button"
              onClick={toggleSound}
              className="rounded-full border border-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-muted"
              aria-pressed={soundOn}
            >
              Sound {soundOn ? 'On' : 'Off'}
            </button>
          </div>

          <form className="mt-6 space-y-4" onSubmit={onSubmit}>
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-muted">Email</label>
              <Input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                type="email"
                name="email"
                autoComplete="email"
                required
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-muted">Password</label>
              <Input
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                type="password"
                name="password"
                autoComplete="current-password"
                required
              />
            </div>
            <label className="flex items-start gap-3 text-xs text-muted">
              <input
                type="checkbox"
                className="mt-1"
                checked={accept18}
                onChange={(event) => setAccept18(event.target.checked)}
              />
              I confirm that I am 18+ and agree to the Scisr safety policy.
            </label>
            <div className="flex flex-col gap-3">
              <Button type="submit" disabled={loading}>
                {loading ? 'Signing in...' : 'Enter Scisr'}
              </Button>
              <Button type="button" variant="secondary" disabled>
                Continue with email link (soon)
              </Button>
            </div>
          </form>

          {adminReveal && (
            <div className="mt-6 text-xs text-muted">
              Admin access?{' '}
              <Link className="text-accent" href="/login?admin=1">
                Admin Sign In
              </Link>
            </div>
          )}
        </BracketFrame>
      </div>
    </div>
  );
}

'use client';

import { useMemo } from 'react';
import { usePathname } from 'next/navigation';

import { Badge } from '@/components/badge';
import { BracketFrame } from '@/components/bracket-frame';
import { HUDLabel } from '@/components/hud-label';

export function RightPanel() {
  const pathname = usePathname();

  const content = useMemo(() => {
    if (pathname.includes('/messages')) {
      return {
        title: 'Conversation Focus',
        body: 'Keep chats respectful. Use block or report for safety.',
        badges: ['SECURE CHAT', 'SYNC']
      };
    }
    if (pathname.includes('/me')) {
      return {
        title: 'Profile Confidence',
        body: 'Profiles with photos and verified tags are seen 3x more.',
        badges: ['PROFILE', 'VERIFIED']
      };
    }
    if (pathname.includes('/safety')) {
      return {
        title: 'Safety Center',
        body: 'Protect yourself. Control visibility and report concerns quickly.',
        badges: ['GUIDE', 'TRUST']
      };
    }
    return {
      title: 'Discovery Filters',
      body: 'Refine your grid with tags and proximity.',
      badges: ['GRID', 'FILTERS']
    };
  }, [pathname]);

  return (
    <div className="flex h-full flex-col gap-6">
      <HUDLabel label="MINI HUD" />
      <BracketFrame className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="text-sm font-semibold text-text">{content.title}</div>
        <p className="mt-3 text-xs leading-relaxed text-muted">{content.body}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {content.badges.map((badge) => (
            <Badge key={badge} label={badge} variant="accent" />
          ))}
        </div>
      </BracketFrame>
      <div className="rounded-2xl border border-white/10 bg-surface/80 p-4">
        <div className="text-xs uppercase tracking-[0.2em] text-muted">Status</div>
        <div className="mt-4 flex items-center justify-between text-sm">
          <span>Network Sync</span>
          <span className="text-accent">98%</span>
        </div>
        <div className="mt-3 h-2 rounded-full bg-white/10">
          <div className="h-2 w-[80%] rounded-full bg-accent/50" />
        </div>
      </div>
    </div>
  );
}

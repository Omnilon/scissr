import { redirect } from 'next/navigation';

import { AppShell } from '@/components/app-shell';
import { CommandPalette } from '@/components/command-palette';
import { MiniMap } from '@/components/mini-map';
import { RightPanel } from '@/components/right-panel';
import { getServerAuthSession } from '@/lib/session';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerAuthSession();

  if (!session) {
    redirect('/login');
  }

  return (
    <div className="relative">
      <AppShell rightPanel={<RightPanel />}>{children}</AppShell>
      <MiniMap />
      <CommandPalette
        items={[
          { label: 'Grid', href: '/app/grid', keywords: ['profiles', 'discover'] },
          { label: 'Messages', href: '/app/messages', keywords: ['chat', 'dm'] },
          { label: 'Safety', href: '/app/safety', keywords: ['report', 'block'] },
          { label: 'Profile', href: '/app/me', keywords: ['edit', 'me'] },
          ...(session.user.role === 'ADMIN' || session.user.role === 'MODERATOR'
            ? [{ label: 'Admin', href: '/admin', keywords: ['reports', 'moderation'] }]
            : [])
        ]}
      />
    </div>
  );
}

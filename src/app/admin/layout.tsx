import { notFound } from 'next/navigation';

import { AdminShell } from '@/components/admin-shell';
import { CommandPalette } from '@/components/command-palette';
import { MiniMap } from '@/components/mini-map';
import { getServerAuthSession } from '@/lib/session';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerAuthSession();

  if (!session || !['ADMIN', 'MODERATOR'].includes(session.user.role)) {
    notFound();
  }

  return (
    <div className="relative">
      <AdminShell>{children}</AdminShell>
      <MiniMap className="bottom-6" />
      <CommandPalette
        items={[
          { label: 'Dashboard', href: '/admin', keywords: ['overview'] },
          { label: 'Reports', href: '/admin/reports', keywords: ['queue'] },
          { label: 'Users', href: '/admin/users', keywords: ['search'] },
          { label: 'Credits', href: '/admin/credits', keywords: ['ledger'] },
          { label: 'Audit Logs', href: '/admin/audit', keywords: ['events'] }
        ]}
      />
    </div>
  );
}

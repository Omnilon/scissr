import { CreditsPanel } from '@/components/credits-panel';
import { prisma } from '@/lib/db';

export default async function CreditsPage() {
  const [transactions, users] = await Promise.all([
    prisma.creditTransaction.findMany({
      include: { user: true },
      orderBy: { createdAt: 'desc' },
      take: 30
    }),
    prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50
    })
  ]);

  return <CreditsPanel transactions={transactions} users={users} />;
}

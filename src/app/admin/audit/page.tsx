import { AuditLogTable } from '@/components/audit-log-table';
import { prisma } from '@/lib/db';

export default async function AuditPage() {
  const logs = await prisma.auditLog.findMany({
    include: { actor: true },
    orderBy: { createdAt: 'desc' },
    take: 80
  });

  return <AuditLogTable logs={logs} />;
}

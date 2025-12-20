import { ReportQueue } from '@/components/report-queue';
import { prisma } from '@/lib/db';

export default async function ReportsPage() {
  const reports = await prisma.report.findMany({
    include: {
      reporter: true,
      targetUser: true,
      targetMessage: true
    },
    orderBy: { createdAt: 'desc' },
    take: 50
  });

  return <ReportQueue reports={reports} />;
}

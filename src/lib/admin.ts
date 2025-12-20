import { prisma } from '@/lib/db';

function formatDateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

export async function getAdminMetrics() {
  const [newReports, activeUsers, flaggedProfiles] = await Promise.all([
    prisma.report.count({ where: { status: 'NEW' } }),
    prisma.user.count({ where: { status: 'ACTIVE' } }),
    prisma.contentFlag.count({ where: { status: 'OPEN' } })
  ]);

  const start = new Date();
  start.setDate(start.getDate() - 6);
  start.setHours(0, 0, 0, 0);

  const recentReports = await prisma.report.findMany({
    where: { createdAt: { gte: start } },
    select: { createdAt: true }
  });

  const trendMap: Record<string, number> = {};
  for (let i = 0; i < 7; i += 1) {
    const date = new Date(start);
    date.setDate(start.getDate() + i);
    trendMap[formatDateKey(date)] = 0;
  }

  recentReports.forEach((report) => {
    const key = formatDateKey(report.createdAt);
    if (trendMap[key] !== undefined) trendMap[key] += 1;
  });

  const reportTrend = Object.values(trendMap);

  return { newReports, activeUsers, flaggedProfiles, reportTrend };
}

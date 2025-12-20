import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getServerSession } from 'next-auth';

import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';

const actionSchema = z.object({
  action: z.enum(['WARN', 'SUSPEND', 'BAN', 'REQUEST_CHANGES', 'DISMISS']),
  reason: z.string().min(2)
});

export async function POST(request: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id || !['ADMIN', 'MODERATOR'].includes(session.user.role)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const parsed = actionSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  const report = await prisma.report.findUnique({ where: { id: params.id } });

  if (!report) {
    return NextResponse.json({ error: 'Report not found' }, { status: 404 });
  }

  const userStatusUpdate: Record<string, any> = {};
  let reportStatus: 'TRIAGED' | 'RESOLVED' = 'TRIAGED';

  switch (parsed.data.action) {
    case 'WARN':
      userStatusUpdate.status = 'WARNED';
      reportStatus = 'RESOLVED';
      break;
    case 'SUSPEND':
      userStatusUpdate.status = 'SUSPENDED';
      reportStatus = 'RESOLVED';
      break;
    case 'BAN':
      userStatusUpdate.status = 'BANNED';
      reportStatus = 'RESOLVED';
      break;
    case 'REQUEST_CHANGES':
      reportStatus = 'TRIAGED';
      break;
    case 'DISMISS':
      reportStatus = 'RESOLVED';
      break;
    default:
      break;
  }

  await prisma.$transaction([
    prisma.report.update({
      where: { id: report.id },
      data: {
        status: reportStatus,
        resolvedAt: reportStatus === 'RESOLVED' ? new Date() : null
      }
    }),
    ...(Object.keys(userStatusUpdate).length
      ? [
          prisma.user.update({
            where: { id: report.targetUserId },
            data: userStatusUpdate
          })
        ]
      : []),
    prisma.auditLog.create({
      data: {
        actorId: session.user.id,
        action: `REPORT_${parsed.data.action}`,
        targetType: 'Report',
        targetId: report.id,
        metadataJson: JSON.stringify({
          reason: parsed.data.reason,
          targetUserId: report.targetUserId
        })
      }
    })
  ]);

  return NextResponse.json({ ok: true });
}

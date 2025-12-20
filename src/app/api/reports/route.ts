import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getServerSession } from 'next-auth';

import { prisma } from '@/lib/db';
import { authOptions } from '@/lib/auth';

const reportSchema = z.object({
  reason: z.string().min(2),
  notes: z.string().min(2).max(500),
  targetUserId: z.string().min(1),
  targetMessageId: z.string().optional()
});

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const data = reportSchema.safeParse(body);

  if (!data.success) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  const report = await prisma.report.create({
    data: {
      reporterId: session.user.id,
      targetUserId: data.data.targetUserId,
      targetMessageId: data.data.targetMessageId,
      reason: data.data.reason,
      notes: data.data.notes
    }
  });

  await prisma.auditLog.create({
    data: {
      actorId: session.user.id,
      action: 'REPORT_SUBMITTED',
      targetType: 'Report',
      targetId: report.id,
      metadataJson: JSON.stringify({
        reason: data.data.reason,
        targetUserId: data.data.targetUserId
      })
    }
  });

  return NextResponse.json({ ok: true });
}

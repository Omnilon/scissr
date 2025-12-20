import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getServerSession } from 'next-auth';

import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';

const creditSchema = z.object({
  userId: z.string().min(1),
  amount: z.number().min(1),
  reason: z.string().min(2)
});

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const parsed = creditSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  const transaction = await prisma.creditTransaction.create({
    data: {
      userId: parsed.data.userId,
      amount: parsed.data.amount,
      reason: parsed.data.reason,
      actorAdminId: session.user.id
    }
  });

  await prisma.auditLog.create({
    data: {
      actorId: session.user.id,
      action: 'CREDIT_ISSUED',
      targetType: 'CreditTransaction',
      targetId: transaction.id,
      metadataJson: JSON.stringify({
        amount: parsed.data.amount,
        reason: parsed.data.reason
      })
    }
  });

  return NextResponse.json({ ok: true });
}

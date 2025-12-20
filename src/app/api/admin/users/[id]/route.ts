import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getServerSession } from 'next-auth';

import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';

const actionSchema = z.object({
  action: z.enum(['SET_STATUS', 'REDACT_BIO', 'FORCE_RENAME', 'REMOVE_PHOTO', 'TOGGLE_2FA']),
  value: z.string().optional(),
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

  const user = await prisma.user.findUnique({
    where: { id: params.id },
    include: { profile: true }
  });

  if (!user) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 });
  }

  const actions: any[] = [];
  const allowedStatuses = ['ACTIVE', 'WARNED', 'SUSPENDED', 'BANNED'];

  switch (parsed.data.action) {
    case 'SET_STATUS':
      if (!parsed.data.value || !allowedStatuses.includes(parsed.data.value)) {
        return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
      }
      actions.push(
        prisma.user.update({
          where: { id: user.id },
          data: { status: parsed.data.value as any }
        })
      );
      break;
    case 'REDACT_BIO':
      if (user.profile) {
        actions.push(
          prisma.profile.update({
            where: { id: user.profile.id },
            data: { bio: 'Bio removed by moderation.' }
          })
        );
      }
      break;
    case 'FORCE_RENAME':
      if (user.profile && parsed.data.value?.trim()) {
        actions.push(
          prisma.profile.update({
            where: { id: user.profile.id },
            data: { displayName: parsed.data.value }
          })
        );
      } else {
        return NextResponse.json({ error: 'Missing name' }, { status: 400 });
      }
      break;
    case 'REMOVE_PHOTO':
      if (user.profile) {
        actions.push(prisma.photo.deleteMany({ where: { profileId: user.profile.id } }));
      }
      break;
    case 'TOGGLE_2FA':
      actions.push(
        prisma.user.update({
          where: { id: user.id },
          data: { twoFactorRequired: !user.twoFactorRequired }
        })
      );
      break;
    default:
      break;
  }

  await prisma.$transaction([
    ...actions,
    prisma.auditLog.create({
      data: {
        actorId: session.user.id,
        action: `USER_${parsed.data.action}`,
        targetType: 'User',
        targetId: user.id,
        metadataJson: JSON.stringify({
          reason: parsed.data.reason,
          value: parsed.data.value ?? null
        })
      }
    })
  ]);

  return NextResponse.json({ ok: true });
}

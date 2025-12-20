import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getServerSession } from 'next-auth';

import { prisma } from '@/lib/db';
import { authOptions } from '@/lib/auth';

const profileSchema = z.object({
  displayName: z.string().min(2),
  age: z.number().min(18).max(60),
  location: z.string().optional(),
  bio: z.string().min(2).max(800),
  pronouns: z.string().optional(),
  lookingFor: z.enum(['FRIENDSHIP', 'DATING', 'NETWORKING', 'OPEN']),
  showOnlineStatus: z.boolean(),
  showDistance: z.boolean(),
  messagePolicy: z.enum(['EVERYONE', 'SAVED_ONLY']),
  tags: z.array(z.string()).max(12)
});

export async function PATCH(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const result = profileSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  const { tags, ...profileData } = result.data;

  const existingTags = await prisma.tag.findMany({
    where: { name: { in: tags } }
  });

  const existingNames = new Set(existingTags.map((tag) => tag.name));
  const missing = tags.filter((tag) => !existingNames.has(tag));

  if (missing.length) {
    await prisma.tag.createMany({
      data: missing.map((name) => ({ name, category: 'interest' }))
    });
  }

  const allTags = await prisma.tag.findMany({
    where: { name: { in: tags } }
  });

  const profile = await prisma.profile.findUnique({
    where: { userId: session.user.id }
  });

  if (!profile) {
    return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
  }

  await prisma.$transaction([
    prisma.profile.update({
      where: { userId: session.user.id },
      data: profileData
    }),
    prisma.profileTag.deleteMany({ where: { profileId: profile.id } }),
    prisma.profileTag.createMany({
      data: allTags.map((tag) => ({ profileId: profile.id, tagId: tag.id }))
    })
  ]);

  return NextResponse.json({ ok: true });
}

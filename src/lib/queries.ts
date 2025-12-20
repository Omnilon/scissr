import { prisma } from '@/lib/db';

export async function getProfiles() {
  return prisma.profile.findMany({
    include: {
      photos: {
        orderBy: { sortOrder: 'asc' }
      },
      tags: {
        include: { tag: true }
      },
      user: {
        select: {
          id: true,
          status: true,
          lastLoginAt: true
        }
      }
    },
    orderBy: {
      updatedAt: 'desc'
    },
    take: 120
  });
}

export async function getProfileByUserId(userId: string) {
  return prisma.profile.findUnique({
    where: { userId },
    include: {
      photos: {
        orderBy: { sortOrder: 'asc' }
      },
      tags: {
        include: { tag: true }
      }
    }
  });
}

export async function getConversations(userId: string) {
  return prisma.conversation.findMany({
    where: {
      members: {
        some: { userId }
      }
    },
    include: {
      members: {
        include: { user: { include: { profile: { include: { photos: true } } } } }
      },
      messages: {
        orderBy: { createdAt: 'asc' },
        take: 40
      }
    },
    orderBy: { createdAt: 'desc' }
  });
}

export async function getConversationMessages(conversationId: string) {
  return prisma.message.findMany({
    where: { conversationId },
    orderBy: { createdAt: 'asc' }
  });
}

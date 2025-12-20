import { UserSearch } from '@/components/user-search';
import { prisma } from '@/lib/db';

export default async function UsersPage() {
  const users = await prisma.user.findMany({
    include: {
      profile: {
        include: { photos: true }
      }
    },
    orderBy: { createdAt: 'desc' },
    take: 100
  });

  return <UserSearch users={users} />;
}

import { RolesMatrix } from '@/components/roles-matrix';
import { prisma } from '@/lib/db';

export default async function RolesPage() {
  const permissions = await prisma.rolePermission.findMany();

  return <RolesMatrix permissions={permissions} />;
}

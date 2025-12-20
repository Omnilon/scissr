import { permissionsByRole } from '@/lib/rbac';

export function RolesMatrix({ permissions }: { permissions: { role: string; permission: string }[] }) {
  const roles = Object.keys(permissionsByRole) as Array<keyof typeof permissionsByRole>;
  const permSet = new Set(permissions.map((item) => `${item.role}-${item.permission}`));
  const allPermissions = Array.from(
    new Set(Object.values(permissionsByRole).flat())
  );

  return (
    <div className="grid gap-6">
      <div>
        <div className="text-sm font-semibold">Permission matrix</div>
        <div className="text-xs text-muted">Code + DB mapped permissions.</div>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/5">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-white/10 text-xs uppercase tracking-widest text-muted">
            <tr>
              <th className="px-4 py-3">Permission</th>
              {roles.map((role) => (
                <th key={role} className="px-4 py-3">
                  {role}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {allPermissions.map((permission) => (
              <tr key={permission} className="border-b border-white/5">
                <td className="px-4 py-3 text-muted">{permission}</td>
                {roles.map((roleKey) => (
                  <td key={roleKey} className="px-4 py-3 text-muted">
                    {permSet.has(`${roleKey}-${permission}`) ? '●' : '—'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

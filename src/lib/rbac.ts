export type UserRole = 'USER' | 'SUPPORT' | 'MODERATOR' | 'ADMIN';

export const permissions = {
  VIEW_ADMIN_DASH: 'VIEW_ADMIN_DASH',
  MANAGE_REPORTS: 'MANAGE_REPORTS',
  MANAGE_USERS: 'MANAGE_USERS',
  ISSUE_CREDITS: 'ISSUE_CREDITS',
  MANAGE_ROLES: 'MANAGE_ROLES',
  VIEW_AUDIT_LOGS: 'VIEW_AUDIT_LOGS'
} as const;

export type Permission = (typeof permissions)[keyof typeof permissions];

export const permissionsByRole: Record<UserRole, Permission[]> = {
  USER: [],
  SUPPORT: [permissions.VIEW_ADMIN_DASH, permissions.MANAGE_REPORTS],
  MODERATOR: [
    permissions.VIEW_ADMIN_DASH,
    permissions.MANAGE_REPORTS,
    permissions.MANAGE_USERS,
    permissions.VIEW_AUDIT_LOGS
  ],
  ADMIN: [
    permissions.VIEW_ADMIN_DASH,
    permissions.MANAGE_REPORTS,
    permissions.MANAGE_USERS,
    permissions.ISSUE_CREDITS,
    permissions.MANAGE_ROLES,
    permissions.VIEW_AUDIT_LOGS
  ]
};

export function hasPermission(role: UserRole, permission: Permission) {
  return permissionsByRole[role]?.includes(permission) ?? false;
}

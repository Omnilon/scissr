import {
  IconCompass,
  IconGrid,
  IconMessage,
  IconNetwork,
  IconSettings,
  IconShield
} from '@/components/icons';

export const appNav = [
  { label: 'Grid', href: '/app/grid', icon: IconGrid },
  { label: 'Messages', href: '/app/messages', icon: IconMessage },
  { label: 'Explore', href: '/app/explore', icon: IconCompass },
  { label: 'Network', href: '/app/network', icon: IconNetwork },
  { label: 'Safety', href: '/app/safety', icon: IconShield },
  { label: 'Settings', href: '/app/settings', icon: IconSettings }
];

export const adminNav = [
  { label: 'Dashboard', href: '/admin' },
  { label: 'Reports', href: '/admin/reports' },
  { label: 'Users', href: '/admin/users' },
  { label: 'Credits', href: '/admin/credits' },
  { label: 'Roles', href: '/admin/roles' },
  { label: 'Audit Logs', href: '/admin/audit' }
];

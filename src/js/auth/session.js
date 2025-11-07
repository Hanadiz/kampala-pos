import { getCurrentUser } from './index.js';

export function isAuthenticated() {
  return !!getCurrentUser();
}

export function hasPermission(permission) {
  const user = getCurrentUser();
  if (!user) return false;
  const { default: permissions } = await import('../../data/permissions.json', { assert: { type: 'json' } });
  return permissions[user.role]?.[permission] || false;
}
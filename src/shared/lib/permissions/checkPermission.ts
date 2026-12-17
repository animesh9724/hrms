/**
 * Shared Lib: Check Permission
 * 
 * Permission checking utilities.
 */

import type { User } from '../auth/types';

/**
 * Check if user has a specific permission
 */
export function checkPermission(user: User | null, permission: string): boolean {
  if (!user) return false;
  if (!user.permissions || user.permissions.length === 0) return false;
  
  return user.permissions.includes(permission);
}

/**
 * Check if user has any of the specified permissions
 */
export function hasAnyPermission(user: User | null, permissions: string[]): boolean {
  if (!user) return false;
  if (!user.permissions || user.permissions.length === 0) return false;
  
  return permissions.some(permission => user.permissions.includes(permission));
}

/**
 * Check if user has all of the specified permissions
 */
export function hasAllPermissions(user: User | null, permissions: string[]): boolean {
  if (!user) return false;
  if (!user.permissions || user.permissions.length === 0) return false;
  
  return permissions.every(permission => user.permissions.includes(permission));
}

/**
 * Check if user has permission with wildcard support
 */
export function checkPermissionWithWildcard(user: User | null, permission: string): boolean {
  if (!user) return false;
  if (!user.permissions || user.permissions.length === 0) return false;
  
  // Direct match
  if (user.permissions.includes(permission)) return true;
  
  // Check for wildcard permissions
  const parts = permission.split('.');
  for (let i = parts.length - 1; i >= 0; i--) {
    const wildcardPermission = [...parts.slice(0, i), '*'].join('.');
    if (user.permissions.includes(wildcardPermission)) return true;
  }
  
  // Check for full wildcard
  if (user.permissions.includes('*')) return true;
  
  return false;
}

/**
 * Get user's permissions
 */
export function getUserPermissions(user: User | null): string[] {
  if (!user) return [];
  return user.permissions || [];
}

/**
 * Check if user can perform action on resource
 */
export function canPerformAction(
  user: User | null,
  action: 'create' | 'read' | 'update' | 'delete',
  resource: string
): boolean {
  const permission = `${resource}.${action}`;
  return checkPermissionWithWildcard(user, permission);
}

/**
 * Check multiple permissions and return results
 */
export function checkMultiplePermissions(
  user: User | null,
  permissions: string[]
): Record<string, boolean> {
  const results: Record<string, boolean> = {};
  
  permissions.forEach(permission => {
    results[permission] = checkPermission(user, permission);
  });
  
  return results;
}

/**
 * Filter items based on permission
 */
export function filterByPermission<T extends { requiredPermission?: string }>(
  user: User | null,
  items: T[]
): T[] {
  return items.filter(item => {
    if (!item.requiredPermission) return true;
    return checkPermission(user, item.requiredPermission);
  });
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated(user: User | null): boolean {
  return user !== null;
}

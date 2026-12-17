/**
 * Shared Lib: Has Role
 * 
 * Role checking utilities with role hierarchy support.
 */

import type { User } from '../auth/types';

/**
 * Role hierarchy - higher roles inherit permissions from lower roles
 */
const ROLE_HIERARCHY: Record<string, string[]> = {
  super_admin: ['super_admin', 'admin', 'manager', 'employee'],
  admin: ['admin', 'manager', 'employee'],
  manager: ['manager', 'employee'],
  employee: ['employee'],
};

/**
 * Check if user has a specific role
 */
export function hasRole(user: User | null, role: string): boolean {
  if (!user) return false;
  if (!user.role) return false;
  
  return user.role === role;
}

/**
 * Check if user has any of the specified roles
 */
export function hasAnyRole(user: User | null, roles: string[]): boolean {
  if (!user) return false;
  if (!user.role) return false;
  
  return roles.includes(user.role);
}

/**
 * Check if user has all of the specified roles (typically not applicable)
 */
export function hasAllRoles(user: User | null, roles: string[]): boolean {
  if (!user) return false;
  if (!user.role) return false;
  
  // A user typically has one role, so this checks if that role is in the list
  return roles.length === 1 && roles.includes(user.role);
}

/**
 * Check if user has role with hierarchy support
 */
export function hasRoleOrAbove(user: User | null, role: string): boolean {
  if (!user) return false;
  if (!user.role) return false;
  
  const userRoles = ROLE_HIERARCHY[user.role] || [user.role];
  return userRoles.includes(role);
}

/**
 * Get user's role
 */
export function getUserRole(user: User | null): string | null {
  if (!user) return null;
  return user.role || null;
}

/**
 * Check if user is admin
 */
export function isAdmin(user: User | null): boolean {
  return hasRoleOrAbove(user, 'admin');
}

/**
 * Check if user is manager
 */
export function isManager(user: User | null): boolean {
  return hasRoleOrAbove(user, 'manager');
}

/**
 * Check if user is employee
 */
export function isEmployee(user: User | null): boolean {
  return hasRole(user, 'employee');
}

/**
 * Check if user is super admin
 */
export function isSuperAdmin(user: User | null): boolean {
  return hasRole(user, 'super_admin');
}

/**
 * Get all roles in hierarchy for user's role
 */
export function getRoleHierarchy(user: User | null): string[] {
  if (!user) return [];
  if (!user.role) return [];
  
  return ROLE_HIERARCHY[user.role] || [user.role];
}

/**
 * Check if user can manage another user based on role hierarchy
 */
export function canManageUser(manager: User | null, employee: User | null): boolean {
  if (!manager || !employee) return false;
  if (!manager.role || !employee.role) return false;
  
  const managerRoles = ROLE_HIERARCHY[manager.role] || [manager.role];
  return managerRoles.includes(employee.role) && manager.role !== employee.role;
}

/**
 * Compare role levels (returns positive if role1 > role2, negative if role1 < role2, 0 if equal)
 */
export function compareRoles(role1: string, role2: string): number {
  const levels: Record<string, number> = {
    super_admin: 4,
    admin: 3,
    manager: 2,
    employee: 1,
  };
  
  const level1 = levels[role1] || 0;
  const level2 = levels[role2] || 0;
  
  return level1 - level2;
}

/**
 * Check if role is valid
 */
export function isValidRole(role: string): boolean {
  return Object.keys(ROLE_HIERARCHY).includes(role);
}

/**
 * Get all available roles
 */
export function getAllRoles(): string[] {
  return Object.keys(ROLE_HIERARCHY);
}

/**
 * Get roles that user can assign to others
 */
export function getAssignableRoles(user: User | null): string[] {
  if (!user || !user.role) return [];
  
  const userRoles = ROLE_HIERARCHY[user.role] || [];
  // Can assign all roles below their own
  return userRoles.filter(role => role !== user.role);
}

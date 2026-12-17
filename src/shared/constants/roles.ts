/**
 * Shared Constants: Roles
 * 
 * Role-related constants.
 */

import type { Role, RoleInfo } from '../types/role';

/**
 * Available roles
 */
export const ROLES: Record<Role, Role> = {
  super_admin: 'super_admin',
  admin: 'admin',
  manager: 'manager',
  employee: 'employee',
} as const;

/**
 * Role information
 */
export const ROLE_INFO: Record<Role, RoleInfo> = {
  super_admin: {
    id: 'super_admin',
    name: 'Super Admin',
    description: 'Full system access with all permissions',
    level: 4,
    permissions: ['*'],
    color: '#ef4444',
    icon: '👑',
  },
  admin: {
    id: 'admin',
    name: 'Administrator',
    description: 'Administrative access to manage system',
    level: 3,
    permissions: [], // Loaded from permission matrix
    color: '#f59e0b',
    icon: '⚡',
  },
  manager: {
    id: 'manager',
    name: 'Manager',
    description: 'Manage team and approve requests',
    level: 2,
    permissions: [], // Loaded from permission matrix
    color: '#3b82f6',
    icon: '👔',
  },
  employee: {
    id: 'employee',
    name: 'Employee',
    description: 'Standard employee access',
    level: 1,
    permissions: [], // Loaded from permission matrix
    color: '#10b981',
    icon: '👤',
  },
} as const;

/**
 * Role display names
 */
export const ROLE_NAMES: Record<Role, string> = {
  super_admin: 'Super Admin',
  admin: 'Administrator',
  manager: 'Manager',
  employee: 'Employee',
} as const;

/**
 * Role levels (for hierarchy comparison)
 */
export const ROLE_LEVELS: Record<Role, number> = {
  super_admin: 4,
  admin: 3,
  manager: 2,
  employee: 1,
} as const;

/**
 * Role colors (for UI)
 */
export const ROLE_COLORS: Record<Role, string> = {
  super_admin: 'red',
  admin: 'orange',
  manager: 'blue',
  employee: 'green',
} as const;

/**
 * Role badges (for UI display)
 */
export const ROLE_BADGES: Record<Role, { label: string; variant: string }> = {
  super_admin: { label: 'Super Admin', variant: 'destructive' },
  admin: { label: 'Admin', variant: 'warning' },
  manager: { label: 'Manager', variant: 'info' },
  employee: { label: 'Employee', variant: 'success' },
} as const;

/**
 * Default role for new users
 */
export const DEFAULT_ROLE: Role = 'employee';

/**
 * Roles that can manage other users
 */
export const MANAGER_ROLES: Role[] = ['super_admin', 'admin', 'manager'];

/**
 * Roles that have administrative access
 */
export const ADMIN_ROLES: Role[] = ['super_admin', 'admin'];

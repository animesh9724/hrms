/**
 * Shared Types: Role
 * 
 * Role and permission types.
 */

/**
 * Available roles in the system
 */
export type Role = 'super_admin' | 'admin' | 'manager' | 'employee';

/**
 * Role with metadata
 */
export interface RoleInfo {
  id: Role;
  name: string;
  description: string;
  level: number;
  permissions: string[];
  color?: string;
  icon?: string;
}

/**
 * Permission type
 */
export type Permission = string;

/**
 * Permission with metadata
 */
export interface PermissionInfo {
  id: string;
  name: string;
  description: string;
  resource: string;
  action: string;
  category: string;
}

/**
 * Role assignment
 */
export interface RoleAssignment {
  userId: string;
  role: Role;
  assignedBy: string;
  assignedAt: string;
  expiresAt?: string;
}

/**
 * Permission check result
 */
export interface PermissionCheckResult {
  allowed: boolean;
  reason?: string;
  requiredPermissions?: string[];
  userPermissions?: string[];
}

/**
 * Role hierarchy
 */
export interface RoleHierarchy {
  role: Role;
  inherits: Role[];
  level: number;
}

/**
 * User with role
 */
export interface UserWithRole {
  id: string;
  role: Role;
  permissions: Permission[];
}

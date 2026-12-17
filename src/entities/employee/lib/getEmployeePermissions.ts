/**
 * Employee Entity - Business Logic
 * Get employee permissions based on role
 */

import type { Employee } from '../model/types';
import { ROLE_PERMISSIONS } from '../model/constants';
import { isSupervisor } from './isSupervisor';
import { isAdmin } from './isAdmin';
import { isHR } from './isHR';

/**
 * Get all permissions for an employee based on their roles
 */
export const getEmployeePermissions = (
  employee: Employee | null | undefined
): string[] => {
  if (!employee) return [];

  // Combine permissions from all roles
  const allPermissions = new Set<string>();

  employee.roles.forEach((role) => {
    const rolePermissions = ROLE_PERMISSIONS[role] || [];
    rolePermissions.forEach((permission) => allPermissions.add(permission));
  });

  return Array.from(allPermissions);
};

/**
 * Check if employee has a specific permission
 */
export const hasPermission = (
  employee: Employee | null | undefined,
  permission: string
): boolean => {
  const permissions = getEmployeePermissions(employee);
  return permissions.includes(permission);
};

/**
 * Check if employee has any of the specified permissions
 */
export const hasAnyPermission = (
  employee: Employee | null | undefined,
  permissions: string[]
): boolean => {
  const employeePermissions = getEmployeePermissions(employee);
  return permissions.some((permission) =>
    employeePermissions.includes(permission)
  );
};

/**
 * Check if employee has all of the specified permissions
 */
export const hasAllPermissions = (
  employee: Employee | null | undefined,
  permissions: string[]
): boolean => {
  const employeePermissions = getEmployeePermissions(employee);
  return permissions.every((permission) =>
    employeePermissions.includes(permission)
  );
};

/**
 * Get employee's highest role level
 */
export const getHighestRoleLevel = (
  employee: Employee | null | undefined
): 'HR' | 'ADMIN' | 'SUPERVISOR' | 'EMPLOYEE' | null => {
  if (!employee) return null;

  if (isHR(employee)) return 'HR';
  if (isAdmin(employee)) return 'ADMIN';
  if (isSupervisor(employee)) return 'SUPERVISOR';
  return 'EMPLOYEE';
};

/**
 * Check if employee can access a specific feature
 */
export const canAccessFeature = (
  employee: Employee | null | undefined,
  feature: string
): boolean => {
  if (!employee) return false;

  const featurePermissionMap: Record<string, string[]> = {
    leave_management: ['view_own_leave', 'apply_leave'],
    leave_approval: ['approve_leave', 'reject_leave'],
    wfh_management: ['view_own_wfh', 'apply_wfh'],
    wfh_approval: ['approve_wfh', 'reject_wfh'],
    timesheet_management: ['view_own_timesheet', 'submit_timesheet'],
    timesheet_review: ['review_timesheet', 'approve_timesheet'],
    project_management: ['create_project', 'manage_project'],
    project_progress: ['update_project_progress'],
    org_reports: ['view_org_reports', 'export_org_reports'],
    org_events: ['create_org_event', 'manage_holidays'],
  };

  const requiredPermissions = featurePermissionMap[feature];
  if (!requiredPermissions) return false;

  return hasAnyPermission(employee, requiredPermissions);
};

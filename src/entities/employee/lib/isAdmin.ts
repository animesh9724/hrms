/**
 * Employee Entity - Business Logic
 * Check if employee is an admin
 */

import type { Employee } from '../model/types';
import { EmployeeRole } from '../model/types';

/**
 * Check if employee has admin role
 */
export const isAdmin = (employee: Employee | null | undefined): boolean => {
  if (!employee) return false;
  return employee.roles.includes(EmployeeRole.ADMIN);
};

/**
 * Check if employee can manage organization unit
 */
export const canManageOrgUnit = (
  employee: Employee | null | undefined
): boolean => {
  return isAdmin(employee);
};

/**
 * Check if employee can create projects
 */
export const canCreateProject = (
  employee: Employee | null | undefined
): boolean => {
  return isAdmin(employee);
};

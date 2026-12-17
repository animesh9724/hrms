/**
 * Employee Entity - Business Logic
 * Check if employee is HR
 */

import type { Employee } from '../model/types';
import { EmployeeRole } from '../model/types';

/**
 * Check if employee has HR role
 */
export const isHR = (employee: Employee | null | undefined): boolean => {
  if (!employee) return false;
  return employee.roles.includes(EmployeeRole.HR);
};

/**
 * Check if employee can manage organization-level events
 */
export const canManageOrgEvents = (
  employee: Employee | null | undefined
): boolean => {
  return isHR(employee);
};

/**
 * Check if employee can view organization-level reports
 */
export const canViewOrgReports = (
  employee: Employee | null | undefined
): boolean => {
  return isHR(employee);
};

/**
 * Check if employee can manage holidays
 */
export const canManageHolidays = (
  employee: Employee | null | undefined
): boolean => {
  return isHR(employee);
};

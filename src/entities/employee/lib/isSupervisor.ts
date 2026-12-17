/**
 * Employee Entity - Business Logic
 * Check if employee is a supervisor
 */

import type { Employee } from '../model/types';
import { EmployeeRole } from '../model/types';

/**
 * Check if employee has supervisor role
 */
export const isSupervisor = (employee: Employee | null | undefined): boolean => {
  if (!employee) return false;
  return employee.roles.includes(EmployeeRole.SUPERVISOR);
};

/**
 * Check if employee can supervise another employee
 */
export const canSupervise = (
  supervisor: Employee,
  employee: Employee
): boolean => {
  if (!isSupervisor(supervisor)) return false;

  // Check if supervisor is in employee's reporting hierarchy
  return employee.supervisorId === supervisor.id;
};

/**
 * Check if employee has any direct reports
 */
export const hasDirectReports = (employee: Employee | null | undefined): boolean => {
  if (!employee) return false;
  return isSupervisor(employee);
};

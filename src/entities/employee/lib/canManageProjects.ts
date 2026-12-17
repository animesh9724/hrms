/**
 * Employee Entity - Business Logic
 * Check if employee can manage projects
 */

import type { Employee } from '../model/types';
import { isAdmin } from './isAdmin';
import { isSupervisor } from './isSupervisor';

interface ProjectOwnership {
  ownerIds?: string[];
  owners?: Array<{ id: string }>;
  supervisorId?: string;
}

const ownsProject = (employee: Employee, project: ProjectOwnership): boolean =>
  project.ownerIds?.includes(employee.id) ||
  project.owners?.some((owner) => owner.id === employee.id) ||
  project.supervisorId === employee.id ||
  false;

/**
 * Check if employee can create projects
 */
export const canCreateProjects = (
  employee: Employee | null | undefined
): boolean => {
  if (!employee) return false;
  return isAdmin(employee);
};

/**
 * Check if employee can edit a specific project
 */
export const canEditProject = (
  employee: Employee | null | undefined,
  project: ProjectOwnership
): boolean => {
  if (!employee) return false;

  // Admins can edit any project
  if (isAdmin(employee)) {
    return true;
  }

  return ownsProject(employee, project);
};

/**
 * Check if employee can assign team members to projects
 */
export const canAssignProjectMembers = (
  employee: Employee | null | undefined,
  project: ProjectOwnership
): boolean => {
  if (!employee) return false;

  // Admins can assign members to any project
  if (isAdmin(employee)) {
    return true;
  }

  return ownsProject(employee, project);
};

/**
 * Check if employee can update project progress
 */
export const canUpdateProjectProgress = (
  employee: Employee | null | undefined,
  project: ProjectOwnership
): boolean => {
  if (!employee) return false;

  return ownsProject(employee, project);
};

/**
 * Check if employee has any project management permission
 */
export const hasProjectManagementPermission = (
  employee: Employee | null | undefined
): boolean => {
  if (!employee) return false;
  return isAdmin(employee) || isSupervisor(employee);
};

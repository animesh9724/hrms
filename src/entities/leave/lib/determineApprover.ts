/**
 * Leave Entity - Business Logic
 * Determine who should approve the leave request
 */

import type { Employee } from '@/entities/employee';
import { ApproverType } from '../model/types';

export interface Project {
  id: string;
  name: string;
  supervisorId: string;
  status: 'ACTIVE' | 'COMPLETED' | 'ON_HOLD' | 'CANCELLED';
  members: Array<{
    employeeId: string;
    role: string;
  }>;
}

export interface DetermineApproverParams {
  employee: Employee;
  projects: Project[];
}

export interface ApproverResult {
  approverId: string;
  approverType: ApproverType;
}

/**
 * Determines who should approve the leave request
 * Priority:
 * 1. If employee is assigned to an active project -> Project Supervisor
 * 2. Otherwise -> Direct Supervisor (Org Hierarchy)
 */
export const determineApprover = ({
  employee,
  projects,
}: DetermineApproverParams): ApproverResult => {
  // Check if employee is assigned to any active project
  const activeProject = projects.find(
    (project) =>
      project.status === 'ACTIVE' &&
      project.members.some((member) => member.employeeId === employee.id)
  );

  // If employee is on an active project, project supervisor approves
  if (activeProject?.supervisorId) {
    return {
      approverId: activeProject.supervisorId,
      approverType: ApproverType.PROJECT_SUPERVISOR,
    };
  }

  // Fallback to organizational supervisor
  if (!employee.supervisorId) {
    throw new Error('No supervisor found for employee. Cannot determine approver.');
  }

  return {
    approverId: employee.supervisorId,
    approverType: ApproverType.SUPERVISOR,
  };
};

/**
 * Get all possible approvers for an employee
 */
export const getPossibleApprovers = (
  employee: Employee,
  projects: Project[]
): string[] => {
  const approvers = new Set<string>();

  // Add organizational supervisor
  if (employee.supervisorId) {
    approvers.add(employee.supervisorId);
  }

  // Add project supervisors
  projects.forEach((project) => {
    if (
      project.status === 'ACTIVE' &&
      project.members.some((member) => member.employeeId === employee.id) &&
      project.supervisorId
    ) {
      approvers.add(project.supervisorId);
    }
  });

  return Array.from(approvers);
};

/**
 * Check if a specific person can approve the leave
 */
export const canApproveLeaveRequest = (
  approverId: string,
  employee: Employee,
  projects: Project[]
): boolean => {
  const possibleApprovers = getPossibleApprovers(employee, projects);
  return possibleApprovers.includes(approverId);
};

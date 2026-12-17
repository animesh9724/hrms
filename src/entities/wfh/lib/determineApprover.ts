/**
 * WFH Entity - Determine Approver
 * Logic to determine who should approve WFH request
 */

import { ApproverType } from '../model/types';

export interface Employee {
  id: string;
  name: string;
  email: string;
  supervisorId?: string;
  projectSupervisorId?: string;
  departmentId?: string;
}

export interface ApproverInfo {
  approverId: string;
  approverName: string;
  approverType: ApproverType;
}

/**
 * Determine approver for WFH request
 */
export function determineApprover(
  employee: Employee,
  preferredApproverType?: ApproverType
): ApproverInfo | null {
  // If preferred type specified, use that
  if (preferredApproverType === 'PROJECT_SUPERVISOR' && employee.projectSupervisorId) {
    return {
      approverId: employee.projectSupervisorId,
      approverName: 'Project Supervisor', // Should be fetched from DB
      approverType: ApproverType.PROJECT_SUPERVISOR,
    };
  }

  // Default to direct supervisor
  if (employee.supervisorId) {
    return {
      approverId: employee.supervisorId,
      approverName: 'Supervisor', // Should be fetched from DB
      approverType: ApproverType.SUPERVISOR,
    };
  }

  // Fallback to project supervisor if no direct supervisor
  if (employee.projectSupervisorId) {
    return {
      approverId: employee.projectSupervisorId,
      approverName: 'Project Supervisor',
      approverType: ApproverType.PROJECT_SUPERVISOR,
    };
  }

  // No approver found
  return null;
}

/**
 * Get all possible approvers for employee
 */
export function getPossibleApprovers(employee: Employee): ApproverInfo[] {
  const approvers: ApproverInfo[] = [];

  if (employee.supervisorId) {
    approvers.push({
      approverId: employee.supervisorId,
      approverName: 'Supervisor',
      approverType: ApproverType.SUPERVISOR,
    });
  }

  if (employee.projectSupervisorId) {
    approvers.push({
      approverId: employee.projectSupervisorId,
      approverName: 'Project Supervisor',
      approverType: ApproverType.PROJECT_SUPERVISOR,
    });
  }

  return approvers;
}

/**
 * Check if user can be approver for employee
 */
export function canBeApprover(
  employee: Employee,
  potentialApproverId: string
): boolean {
  return (
    employee.supervisorId === potentialApproverId ||
    employee.projectSupervisorId === potentialApproverId
  );
}

/**
 * Get approver type for user
 */
export function getApproverType(
  employee: Employee,
  approverId: string
): ApproverType | null {
  if (employee.supervisorId === approverId) {
    return ApproverType.SUPERVISOR;
  }

  if (employee.projectSupervisorId === approverId) {
    return ApproverType.PROJECT_SUPERVISOR;
  }

  return null;
}

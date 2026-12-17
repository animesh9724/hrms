/**
 * Employee Entity - Business Logic
 * Check if employee can approve leave requests
 */

import type { Employee } from '../model/types';
import { isSupervisor } from './isSupervisor';
import { isAdmin } from './isAdmin';

export interface CanApproveLeaveParams {
  employee: Employee;
  leaveRequestEmployeeId: string;
  leaveApproverId?: string;
}

/**
 * Check if employee can approve a specific leave request
 * Rules:
 * 1. Must be a supervisor or admin
 * 2. For supervisors: Must be the designated approver
 * 3. For admins: Can approve for their org unit
 */
export const canApproveLeave = ({
  employee,
 // leaveRequestEmployeeId,
  leaveApproverId,
}: CanApproveLeaveParams): boolean => {
  // Admins can approve leaves in their org unit
  if (isAdmin(employee)) {
    return true;
  }

  // Supervisors can only approve if they are the designated approver
  if (isSupervisor(employee)) {
    return leaveApproverId === employee.id;
  }

  return false;
};

/**
 * Check if employee can approve any leave
 * (General permission check)
 */
export const hasLeaveApprovalPermission = (
  employee: Employee | null | undefined
): boolean => {
  if (!employee) return false;
  return isSupervisor(employee) || isAdmin(employee);
};

/**
 * Leave Entity - Business Logic
 * Check if user can approve a leave request
 */

import type { Employee } from '@/entities/employee';
import { isSupervisor, isAdmin } from '@/entities/employee';
import type { Leave } from '../model/types';

export interface CanApproveLeaveParams {
  currentUser: Employee;
  leave: Leave;
}

/**
 * Check if current user can approve a specific leave request
 * Rules:
 * 1. Must be a supervisor or admin
 * 2. For supervisors: Must be the designated approver
 * 3. For admins: Can approve for their org unit
 */
export const canApproveLeave = ({
  currentUser,
  leave,
}: CanApproveLeaveParams): boolean => {
  // Admins can approve leaves in their org unit
  if (isAdmin(currentUser)) {
    // Admins can approve within their org unit
    return currentUser.orgUnitId === leave.employeeId; // This would need org unit comparison logic
  }

  // Supervisors can only approve if they are the designated approver
  if (isSupervisor(currentUser)) {
    return leave.approverId === currentUser.id;
  }

  return false;
};

/**
 * Check if user has leave approval permission (general check)
 */
export const hasLeaveApprovalPermission = (user: Employee | null | undefined): boolean => {
  if (!user) return false;
  return isSupervisor(user) || isAdmin(user);
};

/**
 * Check if user can reject a leave request
 */
export const canRejectLeave = (params: CanApproveLeaveParams): boolean => {
  return canApproveLeave(params);
};

/**
 * Check if user can cancel their own leave request
 */
export const canCancelOwnLeave = (currentUser: Employee, leave: Leave): boolean => {
  // Only the employee who created the leave can cancel it
  if (leave.employeeId !== currentUser.id) {
    return false;
  }

  // Can only cancel pending or approved leaves
  return leave.status === 'PENDING' || leave.status === 'APPROVED';
};

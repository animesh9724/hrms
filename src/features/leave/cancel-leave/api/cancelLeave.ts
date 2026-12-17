/**
 * Feature: Cancel Leave - Cancel Leave API
 * API functions for canceling leave requests
 */

import { cancelLeave } from '@/entities/leave';

interface CancelLeaveParams {
  leaveId: string;
  employeeId: string;
}

/**
 * Cancel a leave request
 */
export const cancelLeaveRequest = async ({
  leaveId,
  employeeId,
}: CancelLeaveParams): Promise<void> => {
  // Call entity API
  await cancelLeave(leaveId, employeeId);
};

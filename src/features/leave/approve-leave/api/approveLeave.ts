/**
 * Feature: Approve Leave - Approve Leave API
 * API functions for approving leave requests
 */

import { approveLeave, type ApproveLeaveDTO } from '@/entities/leave';

/**
 * Approve a leave request
 */
export const approveLeaveRequest = async (data: ApproveLeaveDTO): Promise<void> => {
  // Feature-specific preprocessing
  const processedData: ApproveLeaveDTO = {
    ...data,
    approvalComments: data.approvalComments?.trim() || undefined,
  };

  // Call entity API
  await approveLeave(processedData);
};

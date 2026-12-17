/**
 * Feature: Approve Leave - Reject Leave API
 * API functions for rejecting leave requests
 */

import { rejectLeave, type RejectLeaveDTO } from '@/entities/leave';

/**
 * Reject a leave request
 */
export const rejectLeaveRequest = async (data: RejectLeaveDTO): Promise<void> => {
  // Validation
  if (!data.rejectionReason || data.rejectionReason.trim().length < 10) {
    throw new Error('Rejection reason must be at least 10 characters');
  }

  // Feature-specific preprocessing
  const processedData: RejectLeaveDTO = {
    ...data,
    rejectionReason: data.rejectionReason.trim(),
  };

  // Call entity API
  await rejectLeave(processedData);
};

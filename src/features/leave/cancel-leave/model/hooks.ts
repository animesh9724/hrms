/**
 * Feature: Cancel Leave - Business Logic Hooks
 * Hooks for canceling leave requests
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { cancelLeaveRequest } from '../api/cancelLeave';
import { LeaveStatus } from '@/entities/leave';
import type { Leave } from '@/entities/leave';

/**
 * Hook for canceling leave requests
 */
export const useCancelLeave = () => {
  const queryClient = useQueryClient();

  const cancelMutation = useMutation({
    mutationFn: cancelLeaveRequest,
    onSuccess: () => {
      // Invalidate relevant queries
      queryClient.invalidateQueries({ queryKey: ['leaves'] });
      queryClient.invalidateQueries({ queryKey: ['employeeLeaves'] });
      queryClient.invalidateQueries({ queryKey: ['pendingLeaves'] });
    },
  });

  const handleCancel = async (leaveId: string, employeeId: string) => {
    await cancelMutation.mutateAsync({ leaveId, employeeId });
  };

  return {
    handleCancel,
    isCanceling: cancelMutation.isPending,
    cancelError: cancelMutation.error,
    isSuccess: cancelMutation.isSuccess,
  };
};

/**
 * Hook to check if a leave can be canceled
 */
export const useCanCancelLeave = (leave: Leave) => {
  // Can only cancel PENDING or APPROVED leaves
  const isCancelable =
    leave.status === LeaveStatus.PENDING ||
    leave.status === LeaveStatus.APPROVED;

  // Cannot cancel if leave has already started
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const startDate = new Date(leave.startDate);
  startDate.setHours(0, 0, 0, 0);
  const hasNotStarted = startDate > today;

  return isCancelable && hasNotStarted;
};

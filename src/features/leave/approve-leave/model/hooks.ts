/**
 * Feature: Approve Leave - Business Logic Hooks
 * Hooks for leave approval and rejection workflows
 */


import { useApproveLeaveStore } from './store';
import { canApproveLeave } from '@/entities/leave';
import { useEmployeeStore } from '@/shared/store/employee-store';

/**
 * Hook for approving leave requests
 */
export const useApproveLeave = () => {
  const { closeModals, setSubmitting, setError } = useApproveLeaveStore();
  const { currentEmployee } = useEmployeeStore();

  // Dummy approve handler for client-only/demo use
  const handleApprove = async (leaveId: string, comments?: string) => {
    setSubmitting(true);
    setError(null);
    setTimeout(() => {
      if (!currentEmployee) {
        setError('You must be logged in to approve leaves');
        setSubmitting(false);
        return;
      }
      // Simulate success
      closeModals();
      setSubmitting(false);
      alert(`Leave ${leaveId} approved!`);
    }, 500);
  };

  return {
    handleApprove,
    isApproving: false,
  };
};

/**
 * Hook for rejecting leave requests
 */
export const useRejectLeave = () => {
  const { closeModals, setSubmitting, setError } = useApproveLeaveStore();
  const { currentEmployee } = useEmployeeStore();

  // Dummy reject handler for client-only/demo use
  const handleReject = async (leaveId: string, reason: string) => {
    setSubmitting(true);
    setError(null);
    setTimeout(() => {
      if (!currentEmployee) {
        setError('You must be logged in to reject leaves');
        setSubmitting(false);
        return;
      }
      if (!reason || reason.trim().length < 10) {
        setError('Please provide a detailed reason for rejection (minimum 10 characters)');
        setSubmitting(false);
        return;
      }
      // Simulate success
      closeModals();
      setSubmitting(false);
      alert(`Leave ${leaveId} rejected!`);
    }, 500);
  };

  return {
    handleReject,
    isRejecting: false,
  };
};

/**
 * Hook to check if current user can approve a specific leave
 */
export const useCanApproveLeave = (leaveId: string, employeeId: string) => {
  const { currentEmployee } = useEmployeeStore();

  if (!currentEmployee) {
    return false;
  }

  return canApproveLeave(currentEmployee, employeeId);
};

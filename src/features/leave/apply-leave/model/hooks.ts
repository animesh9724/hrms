/**
 * Feature: Apply Leave - Hooks
 * Business logic for leave application
 */

import { useCallback } from 'react';
import { useApplyLeaveStore } from './store';
import {
  calculateLeaveDays,
  validateLeaveBalance,
  determineApprover,
  type CreateLeaveDTO,
  type LeaveType,
} from '@/entities/leave';
import { useCreateLeaveMutation, useLeaveBalanceQuery } from '@/shared/api/leave/queries';
import { useEmployeeProjectsQuery, useEmployeeQuery } from '@/shared/api/employee/queries';

export const useApplyLeave = (employeeId: string) => {
  const {
    formData,
    isSubmitting,
    error,
    setFormData,
    setSubmitting,
    setError,
    closeModal,
    reset,
  } = useApplyLeaveStore();

  const createLeaveMutation = useCreateLeaveMutation();
  const { data: leaveBalance } = useLeaveBalanceQuery(employeeId);
  const { data: employee } = useEmployeeQuery(employeeId);
  const { data: projects } = useEmployeeProjectsQuery(employeeId);

  const validateLeaveRequest = useCallback(
    (data: CreateLeaveDTO): { isValid: boolean; error?: string } => {
      // Validate dates
      if (new Date(data.endDate) < new Date(data.startDate)) {
        return { isValid: false, error: 'End date must be after start date' };
      }

      // Calculate days
      const totalDays = calculateLeaveDays({
        startDate: data.startDate,
        endDate: data.endDate,
      });

      // Validate balance
      if (leaveBalance) {
        const balanceValidation = validateLeaveBalance({
          leaveType: data.leaveType,
          requestedDays: totalDays,
          leaveBalance,
        });

        if (!balanceValidation.isValid) {
          return { isValid: false, error: balanceValidation.message };
        }
      }

      return { isValid: true };
    },
    [leaveBalance]
  );

  const handleApplyLeave = useCallback(
    async (data: CreateLeaveDTO) => {
      setSubmitting(true);
      setError(null);

      try {
        // Validate request
        const validation = validateLeaveRequest(data);
        if (!validation.isValid) {
          throw new Error(validation.error);
        }

        // Determine approver
        if (employee && projects) {
          const { approverId, approverType } = determineApprover({
            employee,
            projects,
          });

          // Add approver info to request (if needed by backend)
          console.log('Approver:', approverId, approverType);
        }

        // Submit leave request
        await createLeaveMutation.mutateAsync(data);

        // Success - close modal and reset
        closeModal();
        reset();
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to apply for leave';
        setError(errorMessage);
      } finally {
        setSubmitting(false);
      }
    },
    [
      employee,
      projects,
      validateLeaveRequest,
      createLeaveMutation,
      setSubmitting,
      setError,
      closeModal,
      reset,
    ]
  );

  const calculateDays = useCallback((startDate: string, endDate: string) => {
    return calculateLeaveDays({ startDate, endDate });
  }, []);

  return {
    formData,
    isSubmitting,
    error,
    leaveBalance,
    setFormData,
    handleApplyLeave,
    calculateDays,
    validateLeaveRequest,
  };
};

/**
 * Hook to check if employee can apply for specific leave type
 */
export const useCanApplyLeave = (employeeId: string, leaveType: LeaveType) => {
  const { data: leaveBalance } = useLeaveBalanceQuery(employeeId);

  if (!leaveBalance) return { canApply: false, reason: 'Loading balance...' };

  const balance = validateLeaveBalance({
    leaveType,
    requestedDays: 1, // Check for at least 1 day
    leaveBalance,
  });

  return {
    canApply: balance.isValid,
    availableBalance: balance.availableBalance,
    reason: balance.message,
  };
};

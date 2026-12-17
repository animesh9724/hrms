/**
 * Leave Entity - Store Selectors
 * Computed selectors for leave state
 */

import type { LeaveStore } from './leave-store';
import { LeaveStatus, LeaveType } from './types';

// Basic selectors
export const selectLeaves = (state: LeaveStore) => state.leaves;
export const selectSelectedLeave = (state: LeaveStore) => state.selectedLeave;
export const selectLeaveBalance = (state: LeaveStore) => state.leaveBalance;
export const selectLeaveStats = (state: LeaveStore) => state.leaveStats;
export const selectFilters = (state: LeaveStore) => state.filters;
export const selectIsLoading = (state: LeaveStore) => state.isLoading;
export const selectError = (state: LeaveStore) => state.error;

// Computed selectors
export const selectPendingLeaves = (state: LeaveStore) =>
  state.leaves.filter((leave: any) => leave.status === LeaveStatus.PENDING);

export const selectApprovedLeaves = (state: LeaveStore) =>
  state.leaves.filter((leave: any) => leave.status === LeaveStatus.APPROVED);

export const selectRejectedLeaves = (state: LeaveStore) =>
  state.leaves.filter((leave: any) => leave.status === LeaveStatus.REJECTED);

export const selectCancelledLeaves = (state: LeaveStore) =>
  state.leaves.filter((leave: any) => leave.status === LeaveStatus.CANCELLED);

export const selectLeavesByType = (leaveType: LeaveType) => (state: LeaveStore) =>
  state.leaves.filter((leave: any) => leave.leaveType === leaveType);

export const selectLeavesByEmployee = (employeeId: string) => (state: LeaveStore) =>
  state.leaves.filter((leave: any) => leave.employeeId === employeeId);

export const selectLeavesByApprover = (approverId: string) => (state: LeaveStore) =>
  state.leaves.filter((leave: any) => leave.approverId === approverId);

export const selectUpcomingLeaves = (state: LeaveStore) => {
  const today = new Date();
  return state.leaves.filter(
    (leave: any) =>
      leave.status === LeaveStatus.APPROVED &&
      new Date(leave.startDate) > today
  );
};

export const selectActiveLeaves = (state: LeaveStore) => {
  const today = new Date();
  return state.leaves.filter(
    (leave: any) =>
      leave.status === LeaveStatus.APPROVED &&
      new Date(leave.startDate) <= today &&
      new Date(leave.endDate) >= today
  );
};

export const selectPastLeaves = (state: LeaveStore) => {
  const today = new Date();
  return state.leaves.filter(
    (leave: any) => new Date(leave.endDate) < today
  );
};

export const selectTotalPendingCount = (state: LeaveStore) =>
  state.leaves.filter((leave: any) => leave.status === LeaveStatus.PENDING).length;

export const selectTotalApprovedDays = (state: LeaveStore) =>
  state.leaves
    .filter((leave: any) => leave.status === LeaveStatus.APPROVED)
    .reduce((total: number, leave: any) => total + leave.totalDays, 0);

export const selectAvailableBalance = (leaveType: LeaveType) => (state: LeaveStore) => {
  if (!state.leaveBalance) return 0;
  
  switch (leaveType) {
    case LeaveType.SICK:
      return state.leaveBalance.sick;
    case LeaveType.CASUAL:
      return state.leaveBalance.casual;
    case LeaveType.ANNUAL:
      return state.leaveBalance.annual;
    case LeaveType.MATERNITY:
      return state.leaveBalance.maternity;
    case LeaveType.PATERNITY:
      return state.leaveBalance.paternity;
    case LeaveType.COMPENSATORY:
      return state.leaveBalance.compensatory;
    default:
      return 0;
  }
};

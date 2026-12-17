/**
 * Leave Entity - Public API
 * Export all leave entity modules
 */

// Types
export type {
  Leave,
  LeaveBalance,
  LeaveStats,
  LeaveFilters,
  LeaveWithEmployee,
  CreateLeaveDTO,
  UpdateLeaveDTO,
  ApproveLeaveDTO,
  RejectLeaveDTO,
  CancelLeaveDTO,
} from './model/types';

export { LeaveType, LeaveStatus, ApproverType } from './model/types';

// Constants
export {
  LEAVE_TYPES,
  LEAVE_STATUS,
  APPROVER_TYPES,
  LEAVE_TYPE_LABELS,
  LEAVE_STATUS_LABELS,
  LEAVE_TYPE_COLORS,
  LEAVE_STATUS_COLORS,
  MAX_LEAVE_DAYS,
  MIN_ADVANCE_NOTICE_DAYS,
  MAX_CONSECUTIVE_DAYS,
  REQUIRES_MEDICAL_CERTIFICATE,
  CANCELLABLE_LEAVE_TYPES,
  CANCELLATION_DEADLINE_DAYS,
  VALID_STATUS_TRANSITIONS,
  LEAVE_CONSTRAINTS,
} from './model/constants';

// Schemas
export {
  leaveSchema,
  createLeaveSchema,
  updateLeaveSchema,
  approveLeaveSchema,
  rejectLeaveSchema,
  cancelLeaveSchema,
  leaveFiltersSchema,
  type LeaveFiltersInput,
} from './model/schema';

// Selectors
export {
  selectLeaves,
  selectSelectedLeave,
  selectLeaveBalance,
  selectLeaveStats,
  selectFilters,
  selectIsLoading,
  selectError,
  selectPendingLeaves,
  selectApprovedLeaves,
  selectRejectedLeaves,
  selectCancelledLeaves,
  selectLeavesByType,
  selectLeavesByEmployee,
  selectLeavesByApprover,
  selectUpcomingLeaves,
  selectActiveLeaves,
  selectPastLeaves,
  selectTotalPendingCount,
  selectTotalApprovedDays,
  selectAvailableBalance,
} from './model/selectors';

// API
export { getLeaves, type GetLeavesResponse } from './api/getLeaves';
export { getLeaveById } from './api/getLeaveById';
export { createLeave } from './api/createLeave';
export { updateLeave } from './api/updateLeave';
export { deleteLeave } from './api/deleteLeave';
export { approveLeave } from './api/approveLeave';
export { rejectLeave } from './api/rejectLeave';
export { cancelLeave } from './api/cancelLeave';
export { getLeaveStats, type GetLeaveStatsParams } from './api/getLeaveStats';
export { getLeaveBalance } from './api/getLeaveBalance';

// Business Logic
export {
  calculateLeaveDays,
  calculateBusinessDays,
  isValidLeaveDuration,
  includesWeekend,
  type CalculateLeaveDaysParams,
} from './lib/calculateLeaveDays';

export {
  validateLeaveBalance,
  isWithinMaxDays,
  calculateRemainingBalance,
  type ValidateLeaveBalanceParams,
  type ValidateLeaveBalanceResult,
} from './lib/validateLeaveBalance';

export {
  determineApprover,
  getPossibleApprovers,
  canApproveLeaveRequest,
  type DetermineApproverParams,
  type ApproverResult,
  type Project,
} from './lib/determineApprover';

export {
  canApproveLeave,
  hasLeaveApprovalPermission,
  canRejectLeave,
  canCancelOwnLeave,
  type CanApproveLeaveParams,
} from './lib/canApproveLeave';

export {
  formatLeaveDate,
  formatLeaveDateRange,
  formatLeaveRelativeTime,
  formatLeaveStatusTime,
  formatLeaveDuration,
  getLeavePeriod,
  isUpcomingLeave,
  isActiveLeave,
  isPastLeave,
} from './lib/formatLeaveDate';

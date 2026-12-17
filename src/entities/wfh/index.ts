/**
 * WFH Entity - Public API
 * Barrel export for WFH entity
 */

// Types
export type {
  Wfh,
  WfhBalance,
  WfhStats,
  WfhFilters,
  WfhSummary,
  WfhCalendarEntry,
  WfhApprovalRequest,
  WfhCancellationRequest,
  CreateWfhDto,
  UpdateWfhDto,
} from './model/types';

export { WfhType, WfhStatus, WfhShift, ApproverType } from './model/types';

// Constants
export {
  WFH_TYPE_LABELS,
  WFH_STATUS_LABELS,
  WFH_SHIFT_LABELS,
  WFH_STATUS_COLORS,
  WFH_TYPE_COLORS,
  DEFAULT_WFH_BALANCE,
  WFH_RULES,
  WFH_VALIDATION_MESSAGES,
  WFH_NOTIFICATION_TEMPLATES,
  WFH_SORT_OPTIONS,
  WFH_REPORT_TYPES,
} from './model/constants';

// Schema
export {
  createWfhSchema,
  updateWfhSchema,
  approveWfhSchema,
  rejectWfhSchema,
  cancelWfhSchema,
  wfhFiltersSchema,
  type CreateWfhInput,
  type UpdateWfhInput,
  type ApproveWfhInput,
  type RejectWfhInput,
  type CancelWfhInput,
  type WfhFiltersInput,
} from './model/schema';

// Selectors
export {
  selectWfhByStatus,
  selectPendingWfhs,
  selectApprovedWfhs,
  selectUpcomingWfhs,
  selectWfhByEmployee,
  selectWfhPendingApproval,
  selectWfhByDateRange,
  selectActiveWfhs,
  selectTotalWfhDays,
  selectWfhStats,
  hasOverlappingWfh,
  sortWfhs,
  groupWfhByMonth,
  getEmployeeWfhSummary,
} from './model/selectors';

// API
export {
  getWfhs,
  getWfhById,
  getWfhBalance,
  getWfhStats,
  createWfh,
  updateWfh,
  approveWfh,
  rejectWfh,
  cancelWfh,
  deleteWfh,
} from './api';

// Lib
export {
  calculateWfhDays,
  calculateWfhDaysExcludingHolidays,
  getWorkingDaysCount,
  exceedsMaxConsecutiveDays,
  meetsAdvanceNotice,
} from './lib/calculateWfhDays';

export {
  formatWfhDateRange,
  formatWfhDateRelative,
  formatWfhDateDistance,
  formatWfhDate,
  formatWfhDuration,
  getWfhDateStatus,
  formatWfhPeriod,
} from './lib/formatWfhDate';

export {
  validateWfhBalance,
  calculateRemainingBalance,
  getWfhBalanceUtilization,
  isWfhBalanceLow,
  getWfhBalanceStatus,
  calculateProjectedBalance,
  canRequestWfh,
  getWfhBalanceSummary,
  calculateYearlyWfhBalance,
} from './lib/validateWfhBalance';

export {
  canApproveWfh,
  canCancelWfh,
  canEditWfh,
  canDeleteWfh,
  canViewWfh,
} from './lib/canApproveWfh';

export {
  determineApprover,
  getPossibleApprovers,
  canBeApprover,
  getApproverType,
  type Employee,
  type ApproverInfo,
} from './lib/determineApprover';

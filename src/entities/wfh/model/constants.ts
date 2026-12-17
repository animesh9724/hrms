/**
 * WFH Entity - Constants
 * Constant values for WFH management
 */

import { WfhShift, WfhStatus, WfhType } from './types';

export const WFH_TYPE_LABELS: Record<WfhType, string> = {
  [WfhType.FULL_DAY]: 'Full Day',
  [WfhType.HALF_DAY]: 'Half Day',
  [WfhType.MULTIPLE_DAYS]: 'Multiple Days',
};

export const WFH_STATUS_LABELS: Record<WfhStatus, string> = {
  [WfhStatus.PENDING]: 'Pending',
  [WfhStatus.APPROVED]: 'Approved',
  [WfhStatus.REJECTED]: 'Rejected',
  [WfhStatus.CANCELLED]: 'Cancelled',
};

export const WFH_SHIFT_LABELS: Record<WfhShift, string> = {
  [WfhShift.FIRST_HALF]: 'First Half (Morning)',
  [WfhShift.SECOND_HALF]: 'Second Half (Afternoon)',
  [WfhShift.FULL_DAY]: 'Full Day',
};

export const WFH_STATUS_COLORS: Record<
  WfhStatus,
  'warning' | 'success' | 'error' | 'default'
> = {
  [WfhStatus.PENDING]: 'warning',
  [WfhStatus.APPROVED]: 'success',
  [WfhStatus.REJECTED]: 'error',
  [WfhStatus.CANCELLED]: 'default',
};

export const WFH_TYPE_COLORS: Record<
  WfhType,
  'primary' | 'secondary' | 'default'
> = {
  [WfhType.FULL_DAY]: 'primary',
  [WfhType.HALF_DAY]: 'secondary',
  [WfhType.MULTIPLE_DAYS]: 'default',
};

// Default WFH balance configuration
export const DEFAULT_WFH_BALANCE = {
  TOTAL_ALLOWED_PER_YEAR: 24, // 24 days per year
  MIN_ADVANCE_NOTICE_DAYS: 1, // 1 day advance notice
  MAX_CONSECUTIVE_DAYS: 10, // Max 10 consecutive WFH days
  REQUIRES_APPROVAL: true,
};

// WFH business rules
export const WFH_RULES = {
  MIN_REASON_LENGTH: 10,
  MAX_REASON_LENGTH: 500,
  MIN_WORK_PLAN_LENGTH: 20,
  MAX_WORK_PLAN_LENGTH: 1000,
  ALLOW_WEEKEND_WFH: false,
  ALLOW_HOLIDAY_WFH: false,
  ALLOW_HALF_DAY_WFH: true,
  CANCEL_BEFORE_DAYS: 1, // Can cancel up to 1 day before
  MAX_CONSECUTIVE_DAYS: 20, // Max 20 consecutive WFH days
  MIN_ADVANCE_NOTICE_DAYS: 0, // 1 day advance notice
};

// WFH validation messages
export const WFH_VALIDATION_MESSAGES = {
  INVALID_DATE_RANGE: 'End date must be after start date',
  INSUFFICIENT_BALANCE: 'Insufficient WFH balance',
  OVERLAPPING_WFH: 'Overlapping WFH request exists',
  PAST_DATE: 'Cannot request WFH for past dates',
  WEEKEND_NOT_ALLOWED: 'WFH on weekends is not allowed',
  HOLIDAY_NOT_ALLOWED: 'WFH on holidays is not allowed',
  INSUFFICIENT_NOTICE: 'Insufficient advance notice',
  EXCEEDS_CONSECUTIVE_LIMIT: 'Exceeds maximum consecutive WFH days',
  REASON_TOO_SHORT: `Reason must be at least ${WFH_RULES.MIN_REASON_LENGTH} characters`,
  WORK_PLAN_TOO_SHORT: `Work plan must be at least ${WFH_RULES.MIN_WORK_PLAN_LENGTH} characters`,
  INVALID_SHIFT: 'Invalid shift selection for WFH type',
  CANNOT_CANCEL: 'Cannot cancel WFH request',
  ALREADY_APPROVED: 'WFH request is already approved',
  ALREADY_REJECTED: 'WFH request is already rejected',
  NOT_AUTHORIZED: 'Not authorized to approve this WFH request',
};

// WFH notification templates
export const WFH_NOTIFICATION_TEMPLATES = {
  WFH_SUBMITTED: 'WFH request submitted successfully',
  WFH_APPROVED: 'Your WFH request has been approved',
  WFH_REJECTED: 'Your WFH request has been rejected',
  WFH_CANCELLED: 'WFH request cancelled successfully',
  APPROVAL_PENDING: 'WFH approval request pending',
};

// WFH sort options
export const WFH_SORT_OPTIONS = [
  { label: 'Latest First', value: 'createdAt_desc' },
  { label: 'Oldest First', value: 'createdAt_asc' },
  { label: 'Start Date (Newest)', value: 'startDate_desc' },
  { label: 'Start Date (Oldest)', value: 'startDate_asc' },
  { label: 'Status', value: 'status_asc' },
] as const;

// WFH report types
export const WFH_REPORT_TYPES = {
  EMPLOYEE_SUMMARY: 'employee_summary',
  DEPARTMENT_SUMMARY: 'department_summary',
  MONTHLY_REPORT: 'monthly_report',
  YEARLY_REPORT: 'yearly_report',
  APPROVAL_REPORT: 'approval_report',
} as const;

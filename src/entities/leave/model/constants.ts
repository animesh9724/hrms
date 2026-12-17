/**
 * Leave Entity - Constants
 * Leave types, statuses, and configuration
 */

import { LeaveType, LeaveStatus } from './types';

export const LEAVE_TYPES = {
  SICK: 'SICK',
  CASUAL: 'CASUAL',
  ANNUAL: 'ANNUAL',
  MATERNITY: 'MATERNITY',
  PATERNITY: 'PATERNITY',
  UNPAID: 'UNPAID',
  COMPENSATORY: 'COMPENSATORY',
} as const;

export const LEAVE_STATUS = {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  CANCELLED: 'CANCELLED',
} as const;

export const APPROVER_TYPES = {
  SUPERVISOR: 'SUPERVISOR',
  PROJECT_SUPERVISOR: 'PROJECT_SUPERVISOR',
} as const;

// Leave type labels
export const LEAVE_TYPE_LABELS: Record<LeaveType, string> = {
  [LeaveType.SICK]: 'Sick Leave',
  [LeaveType.CASUAL]: 'Casual Leave',
  [LeaveType.ANNUAL]: 'Annual Leave',
  [LeaveType.MATERNITY]: 'Maternity Leave',
  [LeaveType.PATERNITY]: 'Paternity Leave',
  [LeaveType.UNPAID]: 'Unpaid Leave',
  [LeaveType.COMPENSATORY]: 'Compensatory Leave',
};

// Leave status labels
export const LEAVE_STATUS_LABELS: Record<LeaveStatus, string> = {
  [LeaveStatus.PENDING]: 'Pending',
  [LeaveStatus.APPROVED]: 'Approved',
  [LeaveStatus.REJECTED]: 'Rejected',
  [LeaveStatus.CANCELLED]: 'Cancelled',
};

// Leave type colors for UI
export const LEAVE_TYPE_COLORS: Record<LeaveType, string> = {
  [LeaveType.SICK]: 'red',
  [LeaveType.CASUAL]: 'blue',
  [LeaveType.ANNUAL]: 'green',
  [LeaveType.MATERNITY]: 'pink',
  [LeaveType.PATERNITY]: 'purple',
  [LeaveType.UNPAID]: 'gray',
  [LeaveType.COMPENSATORY]: 'orange',
};

// Leave status colors for UI
export const LEAVE_STATUS_COLORS: Record<LeaveStatus, string> = {
  [LeaveStatus.PENDING]: 'yellow',
  [LeaveStatus.APPROVED]: 'green',
  [LeaveStatus.REJECTED]: 'red',
  [LeaveStatus.CANCELLED]: 'gray',
};

// Maximum leave days per type (annual allocation)
export const MAX_LEAVE_DAYS: Record<LeaveType, number> = {
  [LeaveType.SICK]: 10,
  [LeaveType.CASUAL]: 12,
  [LeaveType.ANNUAL]: 20,
  [LeaveType.MATERNITY]: 90,
  [LeaveType.PATERNITY]: 15,
  [LeaveType.UNPAID]: 365, // No limit
  [LeaveType.COMPENSATORY]: 30,
};

// Minimum advance notice days
export const MIN_ADVANCE_NOTICE_DAYS: Record<LeaveType, number> = {
  [LeaveType.SICK]: 0, // Can be applied same day
  [LeaveType.CASUAL]: 1,
  [LeaveType.ANNUAL]: 7,
  [LeaveType.MATERNITY]: 30,
  [LeaveType.PATERNITY]: 7,
  [LeaveType.UNPAID]: 7,
  [LeaveType.COMPENSATORY]: 3,
};

// Maximum consecutive days allowed
export const MAX_CONSECUTIVE_DAYS: Record<LeaveType, number> = {
  [LeaveType.SICK]: 5,
  [LeaveType.CASUAL]: 3,
  [LeaveType.ANNUAL]: 15,
  [LeaveType.MATERNITY]: 90,
  [LeaveType.PATERNITY]: 15,
  [LeaveType.UNPAID]: 30,
  [LeaveType.COMPENSATORY]: 5,
};

// Leave types that require medical certificate
export const REQUIRES_MEDICAL_CERTIFICATE: LeaveType[] = [
  LeaveType.SICK,
  LeaveType.MATERNITY,
];

// Leave types that can be cancelled
export const CANCELLABLE_LEAVE_TYPES: LeaveType[] = [
  LeaveType.SICK,
  LeaveType.CASUAL,
  LeaveType.ANNUAL,
  LeaveType.COMPENSATORY,
];

// Number of days before leave starts to allow cancellation
export const CANCELLATION_DEADLINE_DAYS = 1;

// Leave status transitions
export const VALID_STATUS_TRANSITIONS: Record<
  LeaveStatus,
  LeaveStatus[]
> = {
  [LeaveStatus.PENDING]: [
    LeaveStatus.APPROVED,
    LeaveStatus.REJECTED,
    LeaveStatus.CANCELLED,
  ],
  [LeaveStatus.APPROVED]: [LeaveStatus.CANCELLED],
  [LeaveStatus.REJECTED]: [],
  [LeaveStatus.CANCELLED]: [],
};

// Leave application constraints
export const LEAVE_CONSTRAINTS = {
  MIN_LEAVE_DAYS: 0.5, // Half day minimum
  MAX_LEAVE_DAYS_PER_REQUEST: 30,
  MAX_PENDING_REQUESTS: 5,
  MIN_GAP_BETWEEN_LEAVES: 2, // Days between leave requests
} as const;

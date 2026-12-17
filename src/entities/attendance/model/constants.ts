/**
 * Attendance Entity - Constants
 */

import {
  BreakCategory,
  CoreHoursStatus,
  FlexBalanceType,
  FlexTimePolicy,
} from './types';

// ==================== Time Constants ====================

/**
 * Default flex time policy
 */
export const DEFAULT_FLEX_POLICY: Omit<
  FlexTimePolicy,
  'id' | 'orgUnitId' | 'isActive'
> = {
  coreHoursStart: '10:00',
  coreHoursEnd: '16:00',
  weeklyRequiredHours: 40,
  minDailyHours: 0,
  maxDailyHours: 12,
  maxCreditHours: 10,
  maxDebitHours: -10,
  autoDeductLunchBreak: false,
  lunchBreakDuration: 60,
};

/**
 * Time display formats
 */
export const TIME_DISPLAY_FORMATS = {
  TIME_24H: 'HH:mm',
  TIME_12H: 'hh:mm a',
  DATE_SHORT: 'yyyy-MM-dd',
  DATE_DISPLAY: 'yyyy-MMM-dd ddd',
  DATETIME: 'yyyy-MM-dd HH:mm:ss',
  MONTH_YEAR: 'MMMM yyyy',
} as const;

/**
 * Working time thresholds (in hours)
 */
export const WORKING_TIME_THRESHOLDS = {
  FULL_DAY: 8,
  HALF_DAY: 4,
  MINIMAL: 2,
} as const;

/**
 * Core hours duration (minutes)
 */
export const CORE_HOURS_DURATION_MINUTES = 360; // 6 hours (10 AM - 4 PM)

// ==================== Break Constants ====================

/**
 * Break type prefixes from Excel
 */
export const BREAK_TYPE_PREFIXES = {
  PERSONAL_BREAK: 'PB',
  LUNCH: 'LB',
  COFFEE: 'CB',
  OTHER: 'OB',
} as const;

/**
 * Break category mapping
 */
export const BREAK_CATEGORIES: Record<string, BreakCategory> = {
  PB: BreakCategory.PERSONAL,
  LB: BreakCategory.LUNCH,
  CB: BreakCategory.COFFEE,
  OB: BreakCategory.OTHER,
};

/**
 * Break duration limits (minutes)
 */
export const BREAK_DURATION_LIMITS = {
  MIN_BREAK: 5,
  MAX_SINGLE_BREAK: 120,
  MAX_DAILY_BREAKS: 180,
  TYPICAL_LUNCH: 60,
} as const;

// ==================== Validation Rules ====================

/**
 * Time validation rules
 */
export const TIME_VALIDATION_RULES = {
  MAX_HOURS_PER_DAY: 24,
  MIN_SHIFT_DURATION_HOURS: 1,
  MAX_SHIFT_DURATION_HOURS: 16,
  MIN_BREAK_MINUTES: 5,
  MAX_BREAK_MINUTES: 120,
} as const;

/**
 * Anomaly detection thresholds
 */
export const ANOMALY_THRESHOLDS = {
  MISSING_TIME_IN: true,
  MISSING_TIME_OUT: true,
  EXCESSIVE_HOURS: 12,
  INSUFFICIENT_HOURS: 2,
  EXCESSIVE_BREAK: 120,
  INCOMPLETE_BREAK: true,
  CORE_HOURS_BELOW: 0.8, // 80% compliance
} as const;

// ==================== Status Display ====================

/**
 * Core hours status labels
 */
export const CORE_HOURS_STATUS_LABELS: Record<CoreHoursStatus, string> = {
  [CoreHoursStatus.COMPLIANT]: 'Compliant',
  [CoreHoursStatus.PARTIAL]: 'Partially Compliant',
  [CoreHoursStatus.NON_COMPLIANT]: 'Non-Compliant',
  [CoreHoursStatus.EXCUSED]: 'Excused',
  [CoreHoursStatus.NOT_APPLICABLE]: 'N/A',
};

/**
 * Core hours status colors
 */
export const CORE_HOURS_STATUS_COLORS: Record<CoreHoursStatus, string> = {
  [CoreHoursStatus.COMPLIANT]: 'success',
  [CoreHoursStatus.PARTIAL]: 'warning',
  [CoreHoursStatus.NON_COMPLIANT]: 'destructive',
  [CoreHoursStatus.EXCUSED]: 'secondary',
  [CoreHoursStatus.NOT_APPLICABLE]: 'secondary',
};

/**
 * Flex balance type labels
 */
export const FLEX_BALANCE_LABELS: Record<FlexBalanceType, string> = {
  [FlexBalanceType.CREDIT]: 'Credit',
  [FlexBalanceType.DEBIT]: 'Debit',
  [FlexBalanceType.NEUTRAL]: 'Neutral',
};

/**
 * Flex balance type colors
 */
export const FLEX_BALANCE_COLORS: Record<FlexBalanceType, string> = {
  [FlexBalanceType.CREDIT]: 'success',
  [FlexBalanceType.DEBIT]: 'destructive',
  [FlexBalanceType.NEUTRAL]: 'secondary',
};

// ==================== Excel Column Mapping ====================

/**
 * Excel column headers (matching timecard format)
 */
export const EXCEL_COLUMNS = {
  DATE: 'Date',
  DAILY_DEBIT_CREDIT: 'Daily Debit/ Credit',
  CTO_BALANCE: 'CTO Balance',
  TIME_IN: 'Time in',
  BREAK_1_OUT: 'Break 1 Out',
  BREAK_1_IN: 'Break 1 In',
  BREAK_2_OUT: 'Break 2 Out',
  BREAK_2_IN: 'Break 2 In',
  BREAK_3_OUT: 'Break 3 Out',
  BREAK_3_IN: 'Break 3 In',
  TIME_OUT: 'Time out',
  ABSENCE_MORNING: 'Absence (Morning)',
  ABSENCE_AFTERNOON: 'Absence (Afternoon)',
  CORRECTED_BY: 'Corrected by',
  REMARKS: 'Remarks',
  CHANGE_APPROVAL_STATUS: 'Change Approval Status',
  SYSTEM_MESSAGE: 'System Message',
} as const;

/**
 * Default column order for export
 */
export const EXCEL_COLUMN_ORDER = [
  'DATE',
  'DAILY_DEBIT_CREDIT',
  'CTO_BALANCE',
  'TIME_IN',
  'BREAK_1_OUT',
  'BREAK_1_IN',
  'BREAK_2_OUT',
  'BREAK_2_IN',
  'BREAK_3_OUT',
  'BREAK_3_IN',
  'TIME_OUT',
  'ABSENCE_MORNING',
  'ABSENCE_AFTERNOON',
  'CORRECTED_BY',
  'REMARKS',
  'CHANGE_APPROVAL_STATUS',
  'SYSTEM_MESSAGE',
] as const;

// ==================== API Constants ====================

/**
 * API endpoints
 */
export const ATTENDANCE_API_ENDPOINTS = {
  TIMECARD: '/api/attendance/timecard',
  SYNC: '/api/attendance/sync',
  PUNCHES: '/api/attendance/punches',
  POLICY: '/api/attendance/policy',
} as const;

/**
 * Query keys for React Query
 */
export const ATTENDANCE_QUERY_KEYS = {
  TIMECARD: 'attendance-timecard',
  SYNC_STATUS: 'attendance-sync-status',
  POLICY: 'attendance-policy',
  PUNCHES: 'attendance-punches',
} as const;

/**
 * Attendance Entity - Public API
 * Central export point for all attendance entity functionality
 */

// ==================== Types ====================
export type {
  AttendanceRecord,
  MonthlyTimecard,
  BreakPeriod,
  AttendancePunch,
  AttendanceSyncStatus,
  FlexTimePolicy,
  SyncAttendanceRequest,
  TimecardQuery,
  AttendanceFilters,
} from './model/types';

export {
  DayType,
  AttendanceStatus,
  FlexBalanceType,
  BreakCategory,
  CoreHoursStatus,
  DataSource,
} from './model/types';

// ==================== Constants ====================
export {
  DEFAULT_FLEX_POLICY,
  TIME_DISPLAY_FORMATS,
  WORKING_TIME_THRESHOLDS,
  CORE_HOURS_DURATION_MINUTES,
  BREAK_TYPE_PREFIXES,
  BREAK_CATEGORIES,
  BREAK_DURATION_LIMITS,
  TIME_VALIDATION_RULES,
  ANOMALY_THRESHOLDS,
  CORE_HOURS_STATUS_LABELS,
  CORE_HOURS_STATUS_COLORS,
  FLEX_BALANCE_LABELS,
  FLEX_BALANCE_COLORS,
  EXCEL_COLUMNS,
  EXCEL_COLUMN_ORDER,
  ATTENDANCE_API_ENDPOINTS,
  ATTENDANCE_QUERY_KEYS,
} from './model/constants';

// ==================== Schemas ====================
export {
  timeStringSchema,
  dateStringSchema,
  breakPeriodSchema,
  attendanceRecordSchema,
  monthlyTimecardSchema,
  syncAttendanceRequestSchema,
  timecardQuerySchema,
  attendanceFiltersSchema,
} from './model/schema';

export type {
  AttendanceRecordInput,
  MonthlyTimecardInput,
  SyncAttendanceRequestInput,
  TimecardQueryInput,
  AttendanceFiltersInput,
} from './model/schema';

// ==================== API ====================
export {
  getMonthlyTimecard,
  getBulkTimecards,
  syncExternalAttendance,
  getSyncStatus,
  getRawPunches,
  getFlexTimePolicy,
  updateFlexTimePolicy,
} from './api/index';

// ==================== Library Functions ====================

// Parse functions
export {
  parseTimeString,
  extractBreakType,
  getBreakCategory,
  timeToMinutes,
  minutesToTime,
  calculateDuration,
  parseDateDisplay,
} from './lib/parsePunchData';

// Working time calculations
export {
  calculateGrossWorkingMinutes,
  calculateTotalBreakMinutes,
  calculateNetWorkingMinutes,
  minutesToHours,
  calculateWorkingTime,
} from './lib/calculateWorkingTime';

// Flex balance calculations
export {
  calculateDailyDebitCredit,
  getBalanceType,
  calculateFlexBalance,
} from './lib/calculateFlexBalance';

// CTO calculations
export {
  calculateCumulativeCTO,
  getClosingCTOBalance,
  calculateMonthlyDebitCredit,
} from './lib/calculateCumulativeCTO';

// Core hours validation
export {
  calculateCoreHoursPresence,
  calculateCoreHoursCompliance,
  getCoreHoursStatus,
  validateCoreHours,
} from './lib/validateCoreHours';

// Formatting functions
export {
  formatDuration,
  formatHours,
  formatTime,
  formatBalance,
  formatBreakPeriod,
  formatDateDisplay,
  formatPercentage,
} from './lib/formatAttendanceTime';

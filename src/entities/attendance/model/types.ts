/**
 * Attendance Entity - Type Definitions
 * Based on Excel timecard format: daily records with flex balance tracking
 */

// ==================== Enums ====================

/**
 * Day type classification
 */
export enum DayType {
  WORKING_DAY = 'WORKING_DAY',
  WEEKEND = 'WEEKEND',
  HOLIDAY = 'HOLIDAY',
  LEAVE = 'LEAVE',
  WFH = 'WFH',
}

/**
 * Attendance status (auto-determined)
 */
export enum AttendanceStatus {
  PRESENT = 'PRESENT',
  ABSENT = 'ABSENT',
  PARTIAL = 'PARTIAL',
  WEEKEND = 'WEEKEND',
  HOLIDAY = 'HOLIDAY',
  LEAVE = 'LEAVE',
  WFH = 'WFH',
  INCOMPLETE = 'INCOMPLETE',
}

/**
 * Flex balance type
 */
export enum FlexBalanceType {
  CREDIT = 'CREDIT',
  DEBIT = 'DEBIT',
  NEUTRAL = 'NEUTRAL',
}

/**
 * Break category
 */
export enum BreakCategory {
  LUNCH = 'LUNCH',
  COFFEE = 'COFFEE',
  PERSONAL = 'PERSONAL',
  OTHER = 'OTHER',
}

/**
 * Core hours compliance status
 */
export enum CoreHoursStatus {
  COMPLIANT = 'COMPLIANT',
  PARTIAL = 'PARTIAL',
  NON_COMPLIANT = 'NON_COMPLIANT',
  EXCUSED = 'EXCUSED',
  NOT_APPLICABLE = 'NOT_APPLICABLE',
}

/**
 * Data source
 */
export enum DataSource {
  PHYSICAL_DEVICE = 'PHYSICAL_DEVICE',
  MANUAL_ENTRY = 'MANUAL_ENTRY',
  API_IMPORT = 'API_IMPORT',
  BULK_UPLOAD = 'BULK_UPLOAD',
}

// ==================== Core Types ====================

/**
 * Break period within a day
 */
export interface BreakPeriod {
  id: string;
  breakNumber: number;
  timeOut: string | null;
  timeIn: string | null;
  durationMinutes: number | null;
  breakType: string;
  category: BreakCategory;
  isComplete: boolean;
}

/**
 * Single day attendance record (maps to one Excel row)
 */
export interface AttendanceRecord {
  // Identity
  id: string;
  employeeId: string;
  date: string;
  dateDisplay: string;
  dayOfWeek: string;
  
  // Day classification
  dayType: DayType;
  isWeekend: boolean;
  isHoliday: boolean;
  isWorkingDay: boolean;
  
  // Time punches (raw from Excel)
  timeIn: string | null;
  timeOut: string | null;
  
  // Breaks (up to 3)
  breaks: BreakPeriod[];
  break1Out: string | null;
  break1In: string | null;
  break1Type: string | null;
  break2Out: string | null;
  break2In: string | null;
  break2Type: string | null;
  break3Out: string | null;
  break3In: string | null;
  break3Type: string | null;
  
  // Time calculations
  grossWorkingMinutes: number | null;
  totalBreakMinutes: number;
  netWorkingMinutes: number | null;
  netWorkingHours: number | null;
  
  // Flex balance
  requiredHoursForDay: number;
  dailyDebitCredit: number | null;
  ctoBalance: number | null;
  balanceType: FlexBalanceType | null;
  
  // Absence tracking
  hasAbsence: boolean;
  absenceMorning: boolean;
  absenceAfternoon: boolean;
  
  // Core hours
  coreHoursStatus: CoreHoursStatus;
  coreHoursMinutesPresent: number | null;
  coreHoursCompliancePercent: number | null;
  
  // Status
  status: AttendanceStatus;
  isComplete: boolean;
  isIncomplete: boolean;
  
  // Corrections & approvals
  isCorrected: boolean;
  correctedBy: string | null;
  correctedAt: string | null;
  remarks: string | null;
  systemMessage: string | null;
  changeApprovalStatus: string | null;
  
  // Metadata
  dataSource: DataSource;
  createdAt: string;
  updatedAt: string;
}

/**
 * Monthly timecard (Excel format)
 */
export interface MonthlyTimecard {
  // Identity
  id: string;
  employeeId: string;
  employeeName: string;
  employeeCode: string;
  
  // Period
  month: number;
  year: number;
  monthName: string;
  startDate: string;
  endDate: string;
  
  // All daily records
  records: AttendanceRecord[];
  
  // Counts
  totalDays: number;
  workingDays: number;
  weekends: number;
  holidays: number;
  daysPresent: number;
  daysAbsent: number;
  daysPartial: number;
  
  // Time totals
  totalNetWorkingHours: number;
  totalRequiredHours: number;
  totalBreakHours: number;
  
  // Flex balance
  openingCTOBalance: number;
  closingCTOBalance: number;
  monthlyDebitCredit: number;
  balanceType: FlexBalanceType;
  
  // Core hours compliance
  coreHoursCompliantDays: number;
  coreHoursComplianceRate: number;
  
  // Statistics
  averageDailyHours: number;
  attendanceRate: number;
  
  // Metadata
  generatedAt: string;
  lastSyncedAt: string | null;
}

/**
 * Attendance punch (raw from physical device)
 */
export interface AttendancePunch {
  id: string;
  employeeId: string;
  timestamp: string;
  deviceId: string;
  deviceLocation: string;
  isManualEntry: boolean;
  createdAt: string;
}

/**
 * Sync status
 */
export interface AttendanceSyncStatus {
  lastSyncedAt: string;
  recordsSynced: number;
  recordsFailed: number;
  syncErrors: Array<{
    employeeId: string;
    date: string;
    error: string;
  }>;
  nextScheduledSync: string | null;
}

/**
 * Flex time policy
 */
export interface FlexTimePolicy {
  id: string;
  orgUnitId: string;
  coreHoursStart: string;
  coreHoursEnd: string;
  weeklyRequiredHours: number;
  minDailyHours: number;
  maxDailyHours: number;
  maxCreditHours: number;
  maxDebitHours: number;
  autoDeductLunchBreak: boolean;
  lunchBreakDuration: number;
  isActive: boolean;
}

// ==================== DTOs ====================

/**
 * Sync request
 */
export interface SyncAttendanceRequest {
  employeeId: string;
  startDate: string;
  endDate: string;
}

/**
 * Timecard query
 */
export interface TimecardQuery {
  employeeId: string;
  month: number;
  year: number;
}

/**
 * Attendance filters
 */
export interface AttendanceFilters {
  employeeId?: string;
  startDate?: string;
  endDate?: string;
  status?: AttendanceStatus[];
  dayType?: DayType[];
  hasAnomalies?: boolean;
}

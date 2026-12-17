/**
 * Attendance Entity - Validation Schemas
 */

import { z } from 'zod';
import {
  AttendanceStatus,
  BreakCategory,
  CoreHoursStatus,
  DataSource,
  DayType,
  FlexBalanceType,
} from './types';
//import { TIME_VALIDATION_RULES } from './constants';

// ==================== Primitives ====================

/**
 * Time string validation (HH:mm format)
 */
export const timeStringSchema = z
  .string()
  .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, 'Invalid time format (HH:mm)')
  .nullable();

/**
 * Date string validation (YYYY-MM-DD format)
 */
export const dateStringSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format (YYYY-MM-DD)');

// ==================== Break Period ====================

export const breakPeriodSchema = z.object({
  id: z.string(),
  breakNumber: z.number().int().min(1).max(3),
  timeOut: timeStringSchema,
  timeIn: timeStringSchema,
  durationMinutes: z.number().int().min(0).nullable(),
  breakType: z.string(),
  category: z.nativeEnum(BreakCategory),
  isComplete: z.boolean(),
});

// ==================== Attendance Record ====================

export const attendanceRecordSchema = z.object({
  // Identity
  id: z.string(),
  employeeId: z.string(),
  date: dateStringSchema,
  dateDisplay: z.string(),
  dayOfWeek: z.string(),

  // Day classification
  dayType: z.nativeEnum(DayType),
  isWeekend: z.boolean(),
  isHoliday: z.boolean(),
  isWorkingDay: z.boolean(),

  // Time punches
  timeIn: timeStringSchema,
  timeOut: timeStringSchema,

  // Breaks
  breaks: z.array(breakPeriodSchema),
  break1Out: timeStringSchema,
  break1In: timeStringSchema,
  break1Type: z.string().nullable(),
  break2Out: timeStringSchema,
  break2In: timeStringSchema,
  break2Type: z.string().nullable(),
  break3Out: timeStringSchema,
  break3In: timeStringSchema,
  break3Type: z.string().nullable(),

  // Time calculations
  grossWorkingMinutes: z.number().int().min(0).nullable(),
  totalBreakMinutes: z.number().int().min(0),
  netWorkingMinutes: z.number().int().min(0).nullable(),
  netWorkingHours: z.number().min(0).nullable(),

  // Flex balance
  requiredHoursForDay: z.number().min(0),
  dailyDebitCredit: z.number().nullable(),
  ctoBalance: z.number().nullable(),
  balanceType: z.nativeEnum(FlexBalanceType).nullable(),

  // Absence
  hasAbsence: z.boolean(),
  absenceMorning: z.boolean(),
  absenceAfternoon: z.boolean(),

  // Core hours
  coreHoursStatus: z.nativeEnum(CoreHoursStatus),
  coreHoursMinutesPresent: z.number().int().min(0).nullable(),
  coreHoursCompliancePercent: z.number().min(0).max(100).nullable(),

  // Status
  status: z.nativeEnum(AttendanceStatus),
  isComplete: z.boolean(),
  isIncomplete: z.boolean(),

  // Corrections
  isCorrected: z.boolean(),
  correctedBy: z.string().nullable(),
  correctedAt: z.string().nullable(),
  remarks: z.string().nullable(),
  systemMessage: z.string().nullable(),
  changeApprovalStatus: z.string().nullable(),

  // Metadata
  dataSource: z.nativeEnum(DataSource),
  createdAt: z.string(),
  updatedAt: z.string(),
});

// ==================== Monthly Timecard ====================

export const monthlyTimecardSchema = z.object({
  // Identity
  id: z.string(),
  employeeId: z.string(),
  employeeName: z.string(),
  employeeCode: z.string(),

  // Period
  month: z.number().int().min(1).max(12),
  year: z.number().int().min(2020).max(2100),
  monthName: z.string(),
  startDate: dateStringSchema,
  endDate: dateStringSchema,

  // Records
  records: z.array(attendanceRecordSchema),

  // Counts
  totalDays: z.number().int().min(28).max(31),
  workingDays: z.number().int().min(0),
  weekends: z.number().int().min(0),
  holidays: z.number().int().min(0),
  daysPresent: z.number().int().min(0),
  daysAbsent: z.number().int().min(0),
  daysPartial: z.number().int().min(0),

  // Time totals
  totalNetWorkingHours: z.number().min(0),
  totalRequiredHours: z.number().min(0),
  totalBreakHours: z.number().min(0),

  // Flex balance
  openingCTOBalance: z.number(),
  closingCTOBalance: z.number(),
  monthlyDebitCredit: z.number(),
  balanceType: z.nativeEnum(FlexBalanceType),

  // Core hours
  coreHoursCompliantDays: z.number().int().min(0),
  coreHoursComplianceRate: z.number().min(0).max(100),

  // Statistics
  averageDailyHours: z.number().min(0),
  attendanceRate: z.number().min(0).max(100),

  // Metadata
  generatedAt: z.string(),
  lastSyncedAt: z.string().nullable(),
});

// ==================== Request Schemas ====================

export const syncAttendanceRequestSchema = z.object({
  employeeId: z.string().min(1),
  startDate: dateStringSchema,
  endDate: dateStringSchema,
});

export const timecardQuerySchema = z.object({
  employeeId: z.string().min(1),
  month: z.number().int().min(1).max(12),
  year: z.number().int().min(2020).max(2100),
});

export const attendanceFiltersSchema = z.object({
  employeeId: z.string().optional(),
  startDate: dateStringSchema.optional(),
  endDate: dateStringSchema.optional(),
  status: z.array(z.nativeEnum(AttendanceStatus)).optional(),
  dayType: z.array(z.nativeEnum(DayType)).optional(),
  hasAnomalies: z.boolean().optional(),
});

// ==================== Type Exports ====================

export type AttendanceRecordInput = z.infer<typeof attendanceRecordSchema>;
export type MonthlyTimecardInput = z.infer<typeof monthlyTimecardSchema>;
export type SyncAttendanceRequestInput = z.infer<
  typeof syncAttendanceRequestSchema
>;
export type TimecardQueryInput = z.infer<typeof timecardQuerySchema>;
export type AttendanceFiltersInput = z.infer<typeof attendanceFiltersSchema>;

/**
 * Calculate working time (gross and net hours)
 * Core business logic for time calculations
 */

import { calculateDuration } from './parsePunchData';

/**
 * Calculate gross working minutes (time in to time out)
 */
export function calculateGrossWorkingMinutes(
  timeIn: string | null,
  timeOut: string | null
): number | null {
  return calculateDuration(timeIn, timeOut);
}

/**
 * Calculate total break minutes
 */
export function calculateTotalBreakMinutes(
  breaks: Array<{
    timeOut: string | null;
    timeIn: string | null;
  }>
): number {
  let total = 0;

  for (const breakPeriod of breaks) {
    const duration = calculateDuration(breakPeriod.timeOut, breakPeriod.timeIn);
    if (duration !== null) {
      total += duration;
    }
  }

  return total;
}

/**
 * Calculate net working minutes (gross - breaks)
 */
export function calculateNetWorkingMinutes(
  grossMinutes: number | null,
  breakMinutes: number
): number | null {
  if (grossMinutes === null) {
    return null;
  }

  const net = grossMinutes - breakMinutes;
  return Math.max(0, net);
}

/**
 * Convert minutes to hours (rounded to 2 decimals)
 */
export function minutesToHours(minutes: number | null): number | null {
  if (minutes === null) {
    return null;
  }

  return Math.round((minutes / 60) * 100) / 100;
}

/**
 * Calculate all working time metrics
 */
export function calculateWorkingTime(
  timeIn: string | null,
  timeOut: string | null,
  breaks: Array<{
    timeOut: string | null;
    timeIn: string | null;
  }>
): {
  grossWorkingMinutes: number | null;
  totalBreakMinutes: number;
  netWorkingMinutes: number | null;
  netWorkingHours: number | null;
} {
  const grossWorkingMinutes = calculateGrossWorkingMinutes(timeIn, timeOut);
  const totalBreakMinutes = calculateTotalBreakMinutes(breaks);
  const netWorkingMinutes = calculateNetWorkingMinutes(
    grossWorkingMinutes,
    totalBreakMinutes
  );
  const netWorkingHours = minutesToHours(netWorkingMinutes);

  return {
    grossWorkingMinutes,
    totalBreakMinutes,
    netWorkingMinutes,
    netWorkingHours,
  };
}

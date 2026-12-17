/**
 * Shared Lib: Calculate Date Difference
 * 
 * Date calculation and difference utilities.
 */

import {
  differenceInDays,
  differenceInHours,
  differenceInMinutes,
  differenceInSeconds,
  differenceInWeeks,
  differenceInMonths,
  differenceInYears,
  differenceInBusinessDays,
  addDays,
  addWeeks,
  addMonths,
  addYears,
  subDays,
  subWeeks,
  subMonths,
  subYears,
  startOfDay,
  endOfDay,
} from 'date-fns';

/**
 * Calculate difference between two dates in days
 */
export function daysBetween(startDate: Date | string, endDate: Date | string): number {
  const start = typeof startDate === 'string' ? new Date(startDate) : startDate;
  const end = typeof endDate === 'string' ? new Date(endDate) : endDate;
  return differenceInDays(end, start);
}

/**
 * Calculate difference between two dates in hours
 */
export function hoursBetween(startDate: Date | string, endDate: Date | string): number {
  const start = typeof startDate === 'string' ? new Date(startDate) : startDate;
  const end = typeof endDate === 'string' ? new Date(endDate) : endDate;
  return differenceInHours(end, start);
}

/**
 * Calculate difference between two dates in minutes
 */
export function minutesBetween(startDate: Date | string, endDate: Date | string): number {
  const start = typeof startDate === 'string' ? new Date(startDate) : startDate;
  const end = typeof endDate === 'string' ? new Date(endDate) : endDate;
  return differenceInMinutes(end, start);
}

/**
 * Calculate difference between two dates in seconds
 */
export function secondsBetween(startDate: Date | string, endDate: Date | string): number {
  const start = typeof startDate === 'string' ? new Date(startDate) : startDate;
  const end = typeof endDate === 'string' ? new Date(endDate) : endDate;
  return differenceInSeconds(end, start);
}

/**
 * Calculate difference between two dates in weeks
 */
export function weeksBetween(startDate: Date | string, endDate: Date | string): number {
  const start = typeof startDate === 'string' ? new Date(startDate) : startDate;
  const end = typeof endDate === 'string' ? new Date(endDate) : endDate;
  return differenceInWeeks(end, start);
}

/**
 * Calculate difference between two dates in months
 */
export function monthsBetween(startDate: Date | string, endDate: Date | string): number {
  const start = typeof startDate === 'string' ? new Date(startDate) : startDate;
  const end = typeof endDate === 'string' ? new Date(endDate) : endDate;
  return differenceInMonths(end, start);
}

/**
 * Calculate difference between two dates in years
 */
export function yearsBetween(startDate: Date | string, endDate: Date | string): number {
  const start = typeof startDate === 'string' ? new Date(startDate) : startDate;
  const end = typeof endDate === 'string' ? new Date(endDate) : endDate;
  return differenceInYears(end, start);
}

/**
 * Calculate business days between two dates
 */
export function businessDaysBetween(startDate: Date | string, endDate: Date | string): number {
  const start = typeof startDate === 'string' ? new Date(startDate) : startDate;
  const end = typeof endDate === 'string' ? new Date(endDate) : endDate;
  return differenceInBusinessDays(end, start);
}

/**
 * Add days to date
 */
export function addDaysToDate(date: Date | string, days: number): Date {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return addDays(dateObj, days);
}

/**
 * Add weeks to date
 */
export function addWeeksToDate(date: Date | string, weeks: number): Date {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return addWeeks(dateObj, weeks);
}

/**
 * Add months to date
 */
export function addMonthsToDate(date: Date | string, months: number): Date {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return addMonths(dateObj, months);
}

/**
 * Add years to date
 */
export function addYearsToDate(date: Date | string, years: number): Date {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return addYears(dateObj, years);
}

/**
 * Subtract days from date
 */
export function subtractDaysFromDate(date: Date | string, days: number): Date {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return subDays(dateObj, days);
}

/**
 * Subtract weeks from date
 */
export function subtractWeeksFromDate(date: Date | string, weeks: number): Date {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return subWeeks(dateObj, weeks);
}

/**
 * Subtract months from date
 */
export function subtractMonthsFromDate(date: Date | string, months: number): Date {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return subMonths(dateObj, months);
}

/**
 * Subtract years from date
 */
export function subtractYearsFromDate(date: Date | string, years: number): Date {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return subYears(dateObj, years);
}

/**
 * Calculate age from birth date
 */
export function calculateAge(birthDate: Date | string): number {
  const birth = typeof birthDate === 'string' ? new Date(birthDate) : birthDate;
  return yearsBetween(birth, new Date());
}

/**
 * Get start of day
 */
export function getStartOfDay(date: Date | string): Date {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return startOfDay(dateObj);
}

/**
 * Get end of day
 */
export function getEndOfDay(date: Date | string): Date {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return endOfDay(dateObj);
}

/**
 * Format duration in human-readable format
 */
export function formatDuration(startDate: Date | string, endDate: Date | string): string {
  const days = Math.abs(daysBetween(startDate, endDate));
  
  if (days === 0) {
    const hours = Math.abs(hoursBetween(startDate, endDate));
    if (hours === 0) {
      const minutes = Math.abs(minutesBetween(startDate, endDate));
      return `${minutes} minute${minutes !== 1 ? 's' : ''}`;
    }
    return `${hours} hour${hours !== 1 ? 's' : ''}`;
  }
  
  if (days < 7) {
    return `${days} day${days !== 1 ? 's' : ''}`;
  }
  
  const weeks = Math.floor(days / 7);
  if (weeks < 4) {
    return `${weeks} week${weeks !== 1 ? 's' : ''}`;
  }
  
  const months = Math.floor(days / 30);
  if (months < 12) {
    return `${months} month${months !== 1 ? 's' : ''}`;
  }
  
  const years = Math.floor(days / 365);
  return `${years} year${years !== 1 ? 's' : ''}`;
}

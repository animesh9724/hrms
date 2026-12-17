/**
 * Leave Entity - Business Logic
 * Calculate leave days excluding weekends and holidays
 */

import { eachDayOfInterval, isWeekend } from 'date-fns';

export interface CalculateLeaveDaysParams {
  startDate: string | Date;
  endDate: string | Date;
  excludeWeekends?: boolean;
  holidays?: Date[];
}

/**
 * Calculate total leave days between start and end date
 * Excludes weekends and holidays if specified
 */
export const calculateLeaveDays = ({
  startDate,
  endDate,
  excludeWeekends = true,
  holidays = [],
}: CalculateLeaveDaysParams): number => {
  const start = typeof startDate === 'string' ? new Date(startDate) : startDate;
  const end = typeof endDate === 'string' ? new Date(endDate) : endDate;

  // Get all days in the range
  const allDays = eachDayOfInterval({ start, end });

  // Filter out weekends if needed
  const workingDays = excludeWeekends
    ? allDays.filter((day) => !isWeekend(day))
    : allDays;

  // Filter out holidays
  const holidayStrings = holidays.map((h) => h.toISOString().split('T')[0]);
  const leaveDays = workingDays.filter(
    (day) => !holidayStrings.includes(day.toISOString().split('T')[0])
  );

  return leaveDays.length;
};

/**
 * Calculate business days between two dates
 */
export const calculateBusinessDays = (
  startDate: string | Date,
  endDate: string | Date
): number => {
  return calculateLeaveDays({
    startDate,
    endDate,
    excludeWeekends: true,
    holidays: [],
  });
};

/**
 * Check if leave duration is valid (at least 0.5 days)
 */
export const isValidLeaveDuration = (days: number): boolean => {
  return days >= 0.5;
};

/**
 * Check if leave period includes weekends
 */
export const includesWeekend = (startDate: string | Date, endDate: string | Date): boolean => {
  const start = typeof startDate === 'string' ? new Date(startDate) : startDate;
  const end = typeof endDate === 'string' ? new Date(endDate) : endDate;
  
  const allDays = eachDayOfInterval({ start, end });
  return allDays.some((day) => isWeekend(day));
};

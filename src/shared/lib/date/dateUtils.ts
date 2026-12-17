/**
 * Shared: Date Utilities
 * Common date manipulation and formatting functions
 */

import {
  format,
  parseISO,
  differenceInDays,
  differenceInHours,
  differenceInMinutes,
  addDays,
  subDays,
  startOfDay,
  endOfDay,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  startOfYear,
  endOfYear,
  isWeekend,
  isSameDay,
  isBefore,
  isAfter,
  isWithinInterval,
} from 'date-fns';

/**
 * Format date to readable string
 * @example formatDate('2024-01-15') => 'Jan 15, 2024'
 */
export function formatDate(date: string | Date, formatStr = 'MMM dd, yyyy'): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, formatStr);
}

/**
 * Format date with time
 * @example formatDateTime('2024-01-15T10:30:00') => 'Jan 15, 2024 10:30 AM'
 */
export function formatDateTime(date: string | Date): string {
  return formatDate(date, 'MMM dd, yyyy hh:mm a');
}

/**
 * Format time only
 * @example formatTime('2024-01-15T10:30:00') => '10:30 AM'
 */
export function formatTime(date: string | Date): string {
  return formatDate(date, 'hh:mm a');
}

/**
 * Calculate business days between two dates (excluding weekends)
 */
export function calculateBusinessDays(startDate: Date, endDate: Date): number {
  let count = 0;
  let currentDate = new Date(startDate);

  while (currentDate <= endDate) {
    if (!isWeekend(currentDate)) {
      count++;
    }
    currentDate = addDays(currentDate, 1);
  }

  return count;
}

/**
 * Check if date is in the past
 */
export function isPast(date: string | Date): boolean {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return isBefore(dateObj, new Date());
}

/**
 * Check if date is in the future
 */
export function isFuture(date: string | Date): boolean {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return isAfter(dateObj, new Date());
}

/**
 * Check if date is today
 */
export function isToday(date: string | Date): boolean {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return isSameDay(dateObj, new Date());
}

/**
 * Get relative time (e.g., "2 days ago")
 */
export function getRelativeTime(date: string | Date): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  const now = new Date();
  const days = differenceInDays(now, dateObj);
  const hours = differenceInHours(now, dateObj);
  const minutes = differenceInMinutes(now, dateObj);

  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
  if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} week${Math.floor(days / 7) > 1 ? 's' : ''} ago`;
  if (days < 365) return `${Math.floor(days / 30)} month${Math.floor(days / 30) > 1 ? 's' : ''} ago`;
  return `${Math.floor(days / 365)} year${Math.floor(days / 365) > 1 ? 's' : ''} ago`;
}

/**
 * Get date range for common periods
 */
export function getDateRange(period: 'today' | 'week' | 'month' | 'year'): { start: Date; end: Date } {
  const now = new Date();

  switch (period) {
    case 'today':
      return { start: startOfDay(now), end: endOfDay(now) };
    case 'week':
      return { start: startOfWeek(now), end: endOfWeek(now) };
    case 'month':
      return { start: startOfMonth(now), end: endOfMonth(now) };
    case 'year':
      return { start: startOfYear(now), end: endOfYear(now) };
    default:
      return { start: now, end: now };
  }
}

/**
 * Check if date is within range
 */
export function isDateInRange(date: Date, startDate: Date, endDate: Date): boolean {
  return isWithinInterval(date, { start: startDate, end: endDate });
}

/**
 * Add working days (excluding weekends)
 */
export function addWorkingDays(date: Date, days: number): Date {
  let currentDate = new Date(date);
  let addedDays = 0;

  while (addedDays < days) {
    currentDate = addDays(currentDate, 1);
    if (!isWeekend(currentDate)) {
      addedDays++;
    }
  }

  return currentDate;
}

/**
 * Subtract working days (excluding weekends)
 */
export function subtractWorkingDays(date: Date, days: number): Date {
  let currentDate = new Date(date);
  let subtractedDays = 0;

  while (subtractedDays < days) {
    currentDate = subDays(currentDate, 1);
    if (!isWeekend(currentDate)) {
      subtractedDays++;
    }
  }

  return currentDate;
}

/**
 * Get days array between two dates
 */
export function getDaysInRange(startDate: Date, endDate: Date): Date[] {
  const days: Date[] = [];
  let currentDate = new Date(startDate);

  while (currentDate <= endDate) {
    days.push(new Date(currentDate));
    currentDate = addDays(currentDate, 1);
  }

  return days;
}

/**
 * Parse date string to Date object safely
 */
export function parseDate(dateString: string): Date | null {
  try {
    return parseISO(dateString);
  } catch {
    return null;
  }
}

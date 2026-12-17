/**
 * Shared Lib: Format Date
 * 
 * Date formatting utilities.
 */

import { format } from 'date-fns';
import { DATE_FORMATS, TIME_FORMATS } from './dateConstants';

/**
 * Format date to string
 */
export function formatDate(date: Date | string | number, formatStr: string = DATE_FORMATS.SHORT): string {
  try {
    const dateObj = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date;
    return format(dateObj, formatStr);
  } catch (error) {
    console.error('Error formatting date:', error);
    return '';
  }
}

/**
 * Format date to full format (e.g., "January 1, 2024")
 */
export function formatDateFull(date: Date | string | number): string {
  return formatDate(date, DATE_FORMATS.FULL);
}

/**
 * Format date to long format (e.g., "Jan 1, 2024")
 */
export function formatDateLong(date: Date | string | number): string {
  return formatDate(date, DATE_FORMATS.LONG);
}

/**
 * Format date to short format (e.g., "01/01/2024")
 */
export function formatDateShort(date: Date | string | number): string {
  return formatDate(date, DATE_FORMATS.SHORT);
}

/**
 * Format date to ISO format (e.g., "2024-01-01")
 */
export function formatDateISO(date: Date | string | number): string {
  return formatDate(date, DATE_FORMATS.ISO);
}

/**
 * Format time to string
 */
export function formatTime(date: Date | string | number, formatStr: string = TIME_FORMATS.HOUR_24): string {
  return formatDate(date, formatStr);
}

/**
 * Format date and time
 */
export function formatDateTime(date: Date | string | number, formatStr: string = DATE_FORMATS.DATETIME): string {
  return formatDate(date, formatStr);
}

/**
 * Format time in 12-hour format
 */
export function formatTime12Hour(date: Date | string | number): string {
  return formatDate(date, TIME_FORMATS.HOUR_12);
}

/**
 * Format time in 24-hour format
 */
export function formatTime24Hour(date: Date | string | number): string {
  return formatDate(date, TIME_FORMATS.HOUR_24);
}

/**
 * Format date for API requests
 */
export function formatDateForAPI(date: Date | string | number): string {
  return formatDate(date, DATE_FORMATS.API_DATE);
}

/**
 * Format datetime for API requests
 */
export function formatDateTimeForAPI(date: Date | string | number): string {
  return formatDate(date, DATE_FORMATS.API_DATETIME);
}

/**
 * Format month and year (e.g., "January 2024")
 */
export function formatMonthYear(date: Date | string | number): string {
  return formatDate(date, 'MMMM yyyy');
}

/**
 * Format year only
 */
export function formatYear(date: Date | string | number): string {
  return formatDate(date, 'yyyy');
}

/**
 * Format month only
 */
export function formatMonth(date: Date | string | number): string {
  return formatDate(date, 'MMMM');
}

/**
 * Format day only
 */
export function formatDay(date: Date | string | number): string {
  return formatDate(date, 'dd');
}

/**
 * Format day of week (e.g., "Monday")
 */
export function formatDayOfWeek(date: Date | string | number): string {
  return formatDate(date, 'EEEE');
}

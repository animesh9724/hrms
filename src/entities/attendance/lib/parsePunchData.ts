/**
 * Parse punch data from Excel format
 * Handles: "09:58", "PB - 13:04", null values
 */

//import { BREAK_TYPE_PREFIXES, BREAK_CATEGORIES } from '../model/constants';
import { BREAK_CATEGORIES } from '../model/constants';
import { BreakCategory } from '../model/types';

/**
 * Parse time string (HH:mm format)
 * @example "09:58" -> "09:58"
 * @example "PB - 13:04" -> "13:04"
 * @example "" -> null
 */
export function parseTimeString(value: string | null | undefined): string | null {
  if (!value || value.trim() === '') {
    return null;
  }

  const trimmed = value.trim();

  // Check for break type prefix (e.g., "PB - 13:04")
  const prefixMatch = trimmed.match(/^([A-Z]{2})\s*-\s*(.+)$/);
  if (prefixMatch) {
    return prefixMatch[2]?.trim() ?? '';
  }

  // Validate HH:mm format
  const timeMatch = trimmed.match(/^([01]\d|2[0-3]):([0-5]\d)$/);
  if (timeMatch) {
    return trimmed;
  }

  // Invalid format
  return null;
}

/**
 * Extract break type from punch string
 * @example "PB - 13:04" -> "PB"
 * @example "13:04" -> null
 */
export function extractBreakType(value: string | null | undefined): string | null {
  if (!value || value.trim() === '') {
    return null;
  }

  const trimmed = value.trim();
  const prefixMatch = trimmed.match(/^([A-Z]{2})\s*-\s*/);

  return prefixMatch ? prefixMatch[1] ?? '' : null;
}

/**
 * Get break category from type code
 * @example "PB" -> BreakCategory.PERSONAL
 * @example "LB" -> BreakCategory.LUNCH
 */
export function getBreakCategory(breakType: string | null): BreakCategory {
  if (!breakType) {
    return BreakCategory.OTHER;
  }

  return BREAK_CATEGORIES[breakType] || BreakCategory.OTHER;
}

/**
 * Convert time string to minutes since midnight
 * @example "09:58" -> 598
 * @example "13:04" -> 784
 */
export function timeToMinutes(time: string | null): number | null {
  if (!time) {
    return null;
  }

  const match = time.match(/^(\d{2}):(\d{2})$/);
  if (!match) {
    return null;
  }

  const hours = parseInt(match[1] ?? '', 10);
  const minutes = parseInt(match[2] ?? '', 10);

  return hours * 60 + minutes;
}

/**
 * Convert minutes to time string (HH:mm)
 * @example 598 -> "09:58"
 * @example 784 -> "13:04"
 */
export function minutesToTime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
}

/**
 * Calculate duration between two time strings (in minutes)
 * Handles overnight shifts
 * @example ("09:58", "18:22") -> 504
 * @example ("23:00", "01:00") -> 120 (overnight)
 */
export function calculateDuration(
  startTime: string | null,
  endTime: string | null
): number | null {
  if (!startTime || !endTime) {
    return null;
  }

  const startMinutes = timeToMinutes(startTime);
  const endMinutes = timeToMinutes(endTime);

  if (startMinutes === null || endMinutes === null) {
    return null;
  }

  let duration = endMinutes - startMinutes;

  // Handle overnight shift
  if (duration < 0) {
    duration += 24 * 60;
  }

  return duration;
}

/**
 * Parse date display format from Excel
 * @example "2025-December-01Mon" -> { date: "2025-12-01", dayOfWeek: "Mon" }
 */
export function parseDateDisplay(
  dateDisplay: string
): { date: string; dayOfWeek: string } | null {
  // Format: YYYY-MonthName-DDDayOfWeek
  const match = dateDisplay.match(/^(\d{4})-([A-Za-z]+)-(\d{2})([A-Za-z]{3})$/);

  if (!match) {
    return null;
  }

  const [, year, monthName, day, dayOfWeek] = match;

  // Convert month name to number
  const monthMap: Record<string, string> = {
    January: '01',
    February: '02',
    March: '03',
    April: '04',
    May: '05',
    June: '06',
    July: '07',
    August: '08',
    September: '09',
    October: '10',
    November: '11',
    December: '12',
  };

  const month = monthMap[monthName ?? ''] ?? '';
  if (!month) {
    return null;
  }

  return {
    date: `${year}-${month}-${day}`,
    dayOfWeek: dayOfWeek ?? '',
  };
}

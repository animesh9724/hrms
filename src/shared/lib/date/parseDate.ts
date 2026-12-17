/**
 * Shared Lib: Parse Date
 * 
 * Date parsing utilities.
 */

import { parse, parseISO, isValid } from 'date-fns';

/**
 * Parse date string to Date object
 */
export function parseDate(dateString: string, formatStr?: string): Date | null {
  try {
    if (!dateString) return null;

    // Try to parse as ISO date first
    if (!formatStr) {
      const isoDate = parseISO(dateString);
      if (isValid(isoDate)) {
        return isoDate;
      }
    }

    // Try to parse with provided format
    if (formatStr) {
      const parsedDate = parse(dateString, formatStr, new Date());
      if (isValid(parsedDate)) {
        return parsedDate;
      }
    }

    // Fallback to native Date constructor
    const nativeDate = new Date(dateString);
    if (isValid(nativeDate)) {
      return nativeDate;
    }

    return null;
  } catch (error) {
    console.error('Error parsing date:', error);
    return null;
  }
}

/**
 * Parse ISO date string
 */
export function parseDateISO(dateString: string): Date | null {
  try {
    const date = parseISO(dateString);
    return isValid(date) ? date : null;
  } catch {
    return null;
  }
}

/**
 * Parse date from common formats
 */
export function parseDateFlexible(dateString: string): Date | null {
  const formats = [
    'yyyy-MM-dd',
    'MM/dd/yyyy',
    'dd/MM/yyyy',
    'yyyy/MM/dd',
    'MMM dd, yyyy',
    'MMMM dd, yyyy',
    "yyyy-MM-dd'T'HH:mm:ss",
    "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'",
  ];

  for (const format of formats) {
    const date = parseDate(dateString, format);
    if (date) return date;
  }

  // Try native parsing as last resort
  const nativeDate = new Date(dateString);
  return isValid(nativeDate) ? nativeDate : null;
}

/**
 * Parse time string to Date object
 */
export function parseTime(timeString: string): Date | null {
  try {
    const timeFormats = ['HH:mm', 'hh:mm a', 'HH:mm:ss', 'hh:mm:ss a'];
    
    for (const format of timeFormats) {
      const date = parse(timeString, format, new Date());
      if (isValid(date)) {
        return date;
      }
    }

    return null;
  } catch {
    return null;
  }
}

/**
 * Parse datetime string
 */
export function parseDateTime(datetimeString: string): Date | null {
  try {
    const datetimeFormats = [
      "yyyy-MM-dd'T'HH:mm:ss",
      "yyyy-MM-dd'T'HH:mm:ss.SSS",
      "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'",
      'yyyy-MM-dd HH:mm:ss',
      'MM/dd/yyyy HH:mm:ss',
      'MMM dd, yyyy HH:mm',
    ];

    for (const format of datetimeFormats) {
      const date = parse(datetimeString, format, new Date());
      if (isValid(date)) {
        return date;
      }
    }

    return parseISO(datetimeString);
  } catch {
    return null;
  }
}

/**
 * Safely parse date with fallback
 */
export function safeParse(dateString: string | null | undefined, fallback?: Date): Date {
  if (!dateString) return fallback || new Date();
  const parsed = parseDateFlexible(dateString);
  return parsed || fallback || new Date();
}

/**
 * Check if string is a valid date
 */
export function isValidDateString(dateString: string): boolean {
  const date = parseDateFlexible(dateString);
  return date !== null;
}

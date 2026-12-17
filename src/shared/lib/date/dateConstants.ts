/**
 * Shared Lib: Date Constants
 * 
 * Common date-related constants.
 */

export const DATE_FORMATS = {
  // Display formats
  FULL: 'MMMM dd, yyyy',
  LONG: 'MMM dd, yyyy',
  SHORT: 'MM/dd/yyyy',
  ISO: 'yyyy-MM-dd',
  TIME: 'HH:mm',
  DATETIME: 'MMM dd, yyyy HH:mm',
  FULL_DATETIME: 'MMMM dd, yyyy HH:mm:ss',
  
  // API formats
  API_DATE: 'yyyy-MM-dd',
  API_DATETIME: "yyyy-MM-dd'T'HH:mm:ss",
  API_DATETIME_TZ: "yyyy-MM-dd'T'HH:mm:ssXXX",
} as const;

export const TIME_FORMATS = {
  HOUR_12: 'hh:mm a',
  HOUR_24: 'HH:mm',
  FULL_12: 'hh:mm:ss a',
  FULL_24: 'HH:mm:ss',
} as const;

export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

export const MONTH_NAMES_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

export const DAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

export const DAY_NAMES_SHORT = [
  'Sun',
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
] as const;

export const MILLISECONDS = {
  SECOND: 1000,
  MINUTE: 60 * 1000,
  HOUR: 60 * 60 * 1000,
  DAY: 24 * 60 * 60 * 1000,
  WEEK: 7 * 24 * 60 * 60 * 1000,
} as const;

export const WORKING_DAYS = {
  START: 1, // Monday
  END: 5,   // Friday
} as const;

export const WEEKEND_DAYS = [0, 6] as const; // Sunday, Saturday

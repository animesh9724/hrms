/**
 * Format attendance time and duration for display
 * Converts time data to user-friendly formats
 */

// import { minutesToTime } from './parsePunchData';

/**
 * Format duration in minutes to "X hrs Y mins"
 */
export function formatDuration(minutes: number | null): string {
  if (minutes === null || minutes === 0) {
    return '-';
  }

  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  if (hours === 0) {
    return `${mins} min${mins !== 1 ? 's' : ''}`;
  }

  if (mins === 0) {
    return `${hours} hr${hours !== 1 ? 's' : ''}`;
  }

  return `${hours} hr${hours !== 1 ? 's' : ''} ${mins} min${mins !== 1 ? 's' : ''}`;
}

/**
 * Format hours to "X.XX hrs"
 */
export function formatHours(hours: number | null): string {
  if (hours === null) {
    return '-';
  }

  return `${hours.toFixed(2)} hrs`;
}

/**
 * Format time string for display
 */
export function formatTime(time: string | null): string {
  if (!time) {
    return '-';
  }

  return time;
}

/**
 * Format balance with sign
 */
export function formatBalance(balance: number | null): string {
  if (balance === null) {
    return '-';
  }

  const sign = balance >= 0 ? '+' : '';
  return `${sign}${balance.toFixed(2)} hrs`;
}

/**
 * Format break period for display
 */
export function formatBreakPeriod(
  timeOut: string | null,
  timeIn: string | null,
  durationMinutes: number | null
): string {
  if (!timeOut || !timeIn) {
    return '-';
  }

  return `${timeOut} - ${timeIn} (${formatDuration(durationMinutes)})`;
}

/**
 * Format date display (Excel format)
 */
export function formatDateDisplay(
  date: Date,
  includeDay: boolean = true
): string {
  const year = date.getFullYear();
  const monthNames = [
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
  ];
  const month = monthNames[date.getMonth()];
  const day = date.getDate().toString().padStart(2, '0');

  if (!includeDay) {
    return `${year}-${month}-${day}`;
  }

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dayOfWeek = dayNames[date.getDay()];

  return `${year}-${month}-${day}${dayOfWeek}`;
}

/**
 * Format percentage
 */
export function formatPercentage(value: number | null): string {
  if (value === null) {
    return '-';
  }

  return `${value.toFixed(1)}%`;
}

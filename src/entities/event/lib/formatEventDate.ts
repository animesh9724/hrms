/**
 * Event Entity - Date/Time Formatting
 * Format event dates and times for display
 */

import type { Event, EventListItem } from '../model/types';

/**
 * Format event date (e.g., "Jan 15, 2025")
 */
export function formatEventDate(date: string): string {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Format event time (e.g., "2:30 PM")
 */
export function formatEventTime(time: string | null): string {
  if (!time) {
    return '';
  }

  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours ?? '', 10);
  const min = minutes;
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;

  return `${hour12}:${min} ${ampm}`;
}

/**
 * Format event date range
 */
export function formatEventDateRange(
  startDate: string,
  endDate: string,
  isAllDay: boolean = false
): string {
  const start = new Date(startDate);
  const end = new Date(endDate);
  console.log(isAllDay);

  const isSameDay = startDate === endDate;

  if (isSameDay) {
    return formatEventDate(startDate);
  }

  const startFormatted = start.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  const endFormatted = end.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return `${startFormatted} - ${endFormatted}`;
}

/**
 * Format event time range
 */
export function formatEventTimeRange(
  startTime: string | null,
  endTime: string | null
): string {
  if (!startTime && !endTime) {
    return 'All Day';
  }

  if (startTime && !endTime) {
    return `${formatEventTime(startTime)} onwards`;
  }

  if (!startTime && endTime) {
    return `Until ${formatEventTime(endTime)}`;
  }

  return `${formatEventTime(startTime)} - ${formatEventTime(endTime)}`;
}

/**
 * Format event full date/time display
 */
export function formatEventDateTime(event: Event | EventListItem): string {
  const dateRange = formatEventDateRange(
    event.startDate,
    event.endDate,
    event.isAllDay
  );

  if (event.isAllDay) {
    return `${dateRange} (All Day)`;
  }

  const timeRange = formatEventTimeRange(event.startTime, event.endTime);

  return `${dateRange} • ${timeRange}`;
}

/**
 * Format relative time (e.g., "in 3 days", "tomorrow", "today")
 */
export function formatRelativeTime(date: string): string {
  const now = new Date();
  const eventDate = new Date(date);

  const diffTime = eventDate.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return 'Today';
  } else if (diffDays === 1) {
    return 'Tomorrow';
  } else if (diffDays === -1) {
    return 'Yesterday';
  } else if (diffDays > 1 && diffDays <= 7) {
    return `In ${diffDays} days`;
  } else if (diffDays < -1 && diffDays >= -7) {
    return `${Math.abs(diffDays)} days ago`;
  } else {
    return formatEventDate(date);
  }
}

/**
 * Get day of week
 */
export function getDayOfWeek(date: string): string {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { weekday: 'long' });
}

/**
 * Format event duration
 */
export function formatEventDuration(startDate: string, endDate: string): string {
  const start = new Date(startDate);
  const end = new Date(endDate);

  const diffTime = end.getTime() - start.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

  if (diffDays === 1) {
    return '1 day';
  }

  return `${diffDays} days`;
}

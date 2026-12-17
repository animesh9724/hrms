/**
 * WFH Entity - Format WFH Date
 * Utilities for formatting WFH dates
 */

import { format, formatDistance, formatRelative, isToday, isTomorrow, isYesterday } from 'date-fns';

/**
 * Format WFH date range
 */
export function formatWfhDateRange(startDate: string, endDate: string): string {
  const start = new Date(startDate);
  const end = new Date(endDate);

  // Same day
  if (start.toDateString() === end.toDateString()) {
    return format(start, 'MMM dd, yyyy');
  }

  // Same month
  if (start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear()) {
    return `${format(start, 'MMM dd')} - ${format(end, 'dd, yyyy')}`;
  }

  // Same year
  if (start.getFullYear() === end.getFullYear()) {
    return `${format(start, 'MMM dd')} - ${format(end, 'MMM dd, yyyy')}`;
  }

  // Different years
  return `${format(start, 'MMM dd, yyyy')} - ${format(end, 'MMM dd, yyyy')}`;
}

/**
 * Format WFH date in relative format
 */
export function formatWfhDateRelative(date: string): string {
  const d = new Date(date);

  if (isToday(d)) {
    return 'Today';
  }

  if (isTomorrow(d)) {
    return 'Tomorrow';
  }

  if (isYesterday(d)) {
    return 'Yesterday';
  }

  return formatRelative(d, new Date());
}

/**
 * Format WFH date distance (e.g., "2 days ago", "in 3 days")
 */
export function formatWfhDateDistance(date: string): string {
  return formatDistance(new Date(date), new Date(), { addSuffix: true });
}

/**
 * Format WFH date for display
 */
export function formatWfhDate(date: string, formatStr = 'MMM dd, yyyy'): string {
  return format(new Date(date), formatStr);
}

/**
 * Format WFH duration text
 */
export function formatWfhDuration(totalDays: number): string {
  if (totalDays === 0.5) {
    return 'Half Day';
  }

  if (totalDays === 1) {
    return '1 Day';
  }

  return `${totalDays} Days`;
}

/**
 * Get WFH date status (upcoming, active, completed)
 */
export function getWfhDateStatus(
  startDate: string,
  endDate: string
): 'upcoming' | 'active' | 'completed' {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const start = new Date(startDate);
  start.setHours(0, 0, 0, 0);

  const end = new Date(endDate);
  end.setHours(0, 0, 0, 0);

  if (start > today) {
    return 'upcoming';
  }

  if (end < today) {
    return 'completed';
  }

  return 'active';
}

/**
 * Format WFH time period
 */
export function formatWfhPeriod(startDate: string, endDate: string): string {
  const start = new Date(startDate);
  const status = getWfhDateStatus(startDate, endDate);

  const dateRange = formatWfhDateRange(startDate, endDate);

  if (status === 'active') {
    return `${dateRange} (Active)`;
  }

  if (status === 'upcoming') {
    const daysUntil = Math.ceil(
      (start.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
    );
    return `${dateRange} (in ${daysUntil} ${daysUntil === 1 ? 'day' : 'days'})`;
  }

  return dateRange;
}

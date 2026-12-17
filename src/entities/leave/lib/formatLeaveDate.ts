/**
 * Leave Entity - Business Logic
 * Date formatting utilities for leaves
 */

import { format, formatDistance, formatRelative, parseISO } from 'date-fns';

/**
 * Format leave date for display (e.g., "Dec 15, 2025")
 */
export const formatLeaveDate = (date: string | Date): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, 'MMM dd, yyyy');
};

/**
 * Format leave date range (e.g., "Dec 15 - Dec 20, 2025")
 */
export const formatLeaveDateRange = (startDate: string | Date, endDate: string | Date): string => {
  const start = typeof startDate === 'string' ? parseISO(startDate) : startDate;
  const end = typeof endDate === 'string' ? parseISO(endDate) : endDate;

  const startFormatted = format(start, 'MMM dd');
  const endFormatted = format(end, 'MMM dd, yyyy');

  // If same day
  if (format(start, 'yyyy-MM-dd') === format(end, 'yyyy-MM-dd')) {
    return format(start, 'MMM dd, yyyy');
  }

  return `${startFormatted} - ${endFormatted}`;
};

/**
 * Format relative time (e.g., "2 days ago", "in 3 days")
 */
export const formatLeaveRelativeTime = (date: string | Date): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return formatDistance(dateObj, new Date(), { addSuffix: true });
};

/**
 * Format leave status timestamp (e.g., "yesterday at 3:15 PM")
 */
export const formatLeaveStatusTime = (date: string | Date): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return formatRelative(dateObj, new Date());
};

/**
 * Format leave duration (e.g., "5 days", "1 day", "0.5 days")
 */
export const formatLeaveDuration = (days: number): string => {
  if (days === 1) return '1 day';
  if (days < 1) return `${days} day`;
  return `${days} days`;
};

/**
 * Get leave period month and year
 */
export const getLeavePeriod = (date: string | Date): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, 'MMMM yyyy');
};

/**
 * Check if leave is upcoming (starts in the future)
 */
export const isUpcomingLeave = (startDate: string | Date): boolean => {
  const start = typeof startDate === 'string' ? parseISO(startDate) : startDate;
  return start > new Date();
};

/**
 * Check if leave is currently active
 */
export const isActiveLeave = (startDate: string | Date, endDate: string | Date): boolean => {
  const start = typeof startDate === 'string' ? parseISO(startDate) : startDate;
  const end = typeof endDate === 'string' ? parseISO(endDate) : endDate;
  const now = new Date();
  return start <= now && end >= now;
};

/**
 * Check if leave is past
 */
export const isPastLeave = (endDate: string | Date): boolean => {
  const end = typeof endDate === 'string' ? parseISO(endDate) : endDate;
  return end < new Date();
};

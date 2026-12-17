/**
 * Event Entity - Date/Time Utilities
 * Check if event is upcoming, today, this week, etc.
 */

import type { Event, EventListItem } from '../model/types';
import { EventStatus } from '../model/types';

/**
 * Check if event is upcoming (starts in the future)
 */
export function isEventUpcoming(event: Event | EventListItem): boolean {
  if (event.status === EventStatus.CANCELLED) {
    return false;
  }

  const now = new Date();
  const eventStart = new Date(event.startDate);
  
  return eventStart > now;
}

/**
 * Check if event is happening today
 */
export function isEventToday(event: Event | EventListItem): boolean {
  const now = new Date();
  const eventStart = new Date(event.startDate);
  const eventEnd = new Date(event.endDate);

  const todayStart = new Date(now.setHours(0, 0, 0, 0));
  const todayEnd = new Date(now.setHours(23, 59, 59, 999));

  return eventStart <= todayEnd && eventEnd >= todayStart;
}

/**
 * Check if event is happening this week
 */
export function isEventThisWeek(event: Event | EventListItem): boolean {
  const now = new Date();
  const eventStart = new Date(event.startDate);

  // Get start of week (Sunday)
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - now.getDay());
  weekStart.setHours(0, 0, 0, 0);

  // Get end of week (Saturday)
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);
  weekEnd.setHours(23, 59, 59, 999);

  return eventStart >= weekStart && eventStart <= weekEnd;
}

/**
 * Check if event is ongoing (currently happening)
 */
export function isEventOngoing(event: Event | EventListItem): boolean {
  if (event.status === EventStatus.CANCELLED) {
    return false;
  }

  const now = new Date();
  const eventStart = new Date(event.startDate);
  const eventEnd = new Date(event.endDate);

  return now >= eventStart && now <= eventEnd;
}

/**
 * Check if event is past (already ended)
 */
export function isEventPast(event: Event | EventListItem): boolean {
  const now = new Date();
  const eventEnd = new Date(event.endDate);

  return eventEnd < now;
}

/**
 * Get event time status
 */
export function getEventTimeStatus(
  event: Event | EventListItem
): 'upcoming' | 'ongoing' | 'past' | 'cancelled' {
  if (event.status === EventStatus.CANCELLED) {
    return 'cancelled';
  }

  if (isEventOngoing(event)) {
    return 'ongoing';
  }

  if (isEventPast(event)) {
    return 'past';
  }

  return 'upcoming';
}

/**
 * Calculate days until event
 */
export function daysUntilEvent(event: Event | EventListItem): number | null {
  if (!isEventUpcoming(event)) {
    return null;
  }

  const now = new Date();
  const eventStart = new Date(event.startDate);

  const diffTime = eventStart.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return diffDays;
}

/**
 * Calculate event duration in days
 */
export function calculateEventDuration(
  startDate: string,
  endDate: string
): number {
  const start = new Date(startDate);
  const end = new Date(endDate);

  const diffTime = end.getTime() - start.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // +1 to include both days

  return diffDays;
}

/**
 * Sort events by start date (ascending)
 */
export function sortEventsByDate(
  events: (Event | EventListItem)[]
): (Event | EventListItem)[] {
  return [...events].sort((a, b) => {
    const dateA = new Date(a.startDate);
    const dateB = new Date(b.startDate);
    return dateA.getTime() - dateB.getTime();
  });
}

/**
 * Group events by date
 */
export function groupEventsByDate(
  events: (Event | EventListItem)[]
): Map<string, (Event | EventListItem)[]> {
  const grouped = new Map<string, (Event | EventListItem)[]>();

  for (const event of events) {
    const dateKey = event.startDate; // YYYY-MM-DD

    if (!grouped.has(dateKey)) {
      grouped.set(dateKey, []);
    }

    grouped.get(dateKey)!.push(event);
  }

  return grouped;
}

/**
 * Widget: Event Summary Card - Hook
 */

'use client';

import { useEventStatistics } from '@/shared/api/event/queries';
import type { EventType } from '@/entities/event';

export interface UseEventSummaryCardProps {
  employeeId: string;
}

export function useEventSummaryCard({ employeeId }: UseEventSummaryCardProps) {
  const {
    data: statistics,
    isLoading,
    error,
  } = useEventStatistics(employeeId);

  // Calculate totals
  const totalEvents = statistics?.totalEvents || 0;
  const upcomingEvents = statistics?.upcomingEvents || 0;
  const completedEvents = statistics?.completedEvents || 0;
  const cancelledEvents = statistics?.cancelledEvents || 0;

  // Get event breakdown by type
  const eventsByType = statistics?.eventsByType || {};

  // Get top event types (sorted by count)
  const topEventTypes = Object.entries(eventsByType)
    .map(([type, count]) => ({
      type: type as EventType,
      count: count as number,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  return {
    totalEvents,
    upcomingEvents,
    completedEvents,
    cancelledEvents,
    eventsByType,
    topEventTypes,
    isLoading,
    error,
  };
}

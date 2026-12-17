/**
 * Widget: Today's Events Banner - Hook
 */

'use client';

import { useMemo } from 'react';
import { isEventToday } from '@/entities/event';
import { useUpcomingEvents } from '@/shared/api/event/queries';

export interface UseTodaysEventsBannerProps {
  employeeId: string;
  limit?: number;
}

export function useTodaysEventsBanner({
  employeeId,
  limit = 10,
}: UseTodaysEventsBannerProps) {
  const {
    data: upcomingEvents = [],
    isLoading,
    error,
  } = useUpcomingEvents(employeeId, limit);

  // Filter events happening today
  const todaysEvents = useMemo(() => {
    return upcomingEvents.filter((event) => isEventToday(event.startDate));
  }, [upcomingEvents]);

  return {
    todaysEvents,
    hasEvents: todaysEvents.length > 0,
    eventCount: todaysEvents.length,
    isLoading,
    error,
  };
}

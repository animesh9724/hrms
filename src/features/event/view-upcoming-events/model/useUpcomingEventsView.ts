/**
 * Feature: View Upcoming Events - Model Layer
 */

'use client';

import { useState } from 'react';
import { sortEventsByDate } from '@/entities/event';
import { useUpcomingEvents } from '@/shared/api/event/queries';
import type { EventType, EventScope } from '@/entities/event';

export interface UseUpcomingEventsViewOptions {
  employeeId: string;
  limit?: number;
}

export function useUpcomingEventsView({
  employeeId,
  limit = 10,
}: UseUpcomingEventsViewOptions) {
  const [typeFilter, setTypeFilter] = useState<EventType | 'all'>('all');
  const [scopeFilter, setScopeFilter] = useState<EventScope | 'all'>('all');

  const query = useUpcomingEvents(employeeId, limit);

  // Client-side filtering
  const filteredEvents = query.data
    ? query.data.filter((event) => {
        if (typeFilter !== 'all' && event.type !== typeFilter) {
          return false;
        }
        if (scopeFilter !== 'all' && event.scope !== scopeFilter) {
          return false;
        }
        return true;
      })
    : [];

  const sortedEvents = sortEventsByDate(filteredEvents);

  return {
    events: sortedEvents,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    typeFilter,
    setTypeFilter,
    scopeFilter,
    setScopeFilter,
    refetch: query.refetch,
  };
}

/**
 * Widget: Upcoming Events Widget - Model Layer
 */

'use client';

import { useUpcomingEvents } from '@/shared/api/event/queries';

export interface UseUpcomingEventsWidgetOptions {
  employeeId: string;
  limit?: number;
}

export function useUpcomingEventsWidget({
  employeeId,
  limit = 5,
}: UseUpcomingEventsWidgetOptions) {
  const query = useUpcomingEvents(employeeId, limit);

  return {
    events: query.data || [],
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
  };
}

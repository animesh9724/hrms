/**
 * Feature: View Events Calendar - Hook
 */

'use client';

import { useState, useMemo } from 'react';
import { groupEventsByDate } from '@/entities/event';
import { useEventsCalendar } from '@/shared/api/event/queries';
import type { EventScope, EventType } from '@/entities/event';

export interface UseEventsCalendarProps {
  employeeId: string;
  initialMonth?: number;
  initialYear?: number;
}

export function useEventsCalendarView({
  employeeId,
  initialMonth = new Date().getMonth() + 1,
  initialYear = new Date().getFullYear(),
}: UseEventsCalendarProps) {
  const [month, setMonth] = useState(initialMonth);
  const [year, setYear] = useState(initialYear);
  const [selectedScopes, setSelectedScopes] = useState<EventScope[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<EventType[]>([]);

  // Fetch events for the current month
  const {
    data: events = [],
    isLoading,
    error,
  } = useEventsCalendar(month, year, employeeId);

  // Filter events by scope and type
  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const scopeMatch =
        selectedScopes.length === 0 || selectedScopes.includes(event.scope);
      const typeMatch =
        selectedTypes.length === 0 || selectedTypes.includes(event.type);
      return scopeMatch && typeMatch;
    });
  }, [events, selectedScopes, selectedTypes]);

  // Group events by date
  const eventsByDate = useMemo(() => {
    return groupEventsByDate(filteredEvents);
  }, [filteredEvents]);

  // Navigation functions
  const goToNextMonth = () => {
    if (month === 12) {
      setMonth(1);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  };

  const goToPreviousMonth = () => {
    if (month === 1) {
      setMonth(12);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  };

  const goToToday = () => {
    const today = new Date();
    setMonth(today.getMonth() + 1);
    setYear(today.getFullYear());
  };

  const goToMonth = (newMonth: number, newYear: number) => {
    setMonth(newMonth);
    setYear(newYear);
  };

  // Filter functions
  const toggleScope = (scope: EventScope) => {
    setSelectedScopes((prev) =>
      prev.includes(scope)
        ? prev.filter((s) => s !== scope)
        : [...prev, scope]
    );
  };

  const toggleType = (type: EventType) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const clearFilters = () => {
    setSelectedScopes([]);
    setSelectedTypes([]);
  };

  return {
    month,
    year,
    events: filteredEvents,
    eventsByDate,
    isLoading,
    error,
    selectedScopes,
    selectedTypes,
    goToNextMonth,
    goToPreviousMonth,
    goToToday,
    goToMonth,
    toggleScope,
    toggleType,
    clearFilters,
  };
}

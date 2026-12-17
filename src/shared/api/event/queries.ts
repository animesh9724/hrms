/**
 * Event query hooks
 * React Query hooks extracted from entities layer.
 */

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getEvents,
  getEventById,
  getUpcomingEvents,
  getEventsCalendar,
  getEventStatistics,
  createEvent,
  updateEvent,
  cancelEvent,
  deleteEvent,
} from '@/entities/event';
import type {
  CreateEventRequest,
  UpdateEventRequest,
  CancelEventRequest,
  EventFilters,
} from '@/entities/event';
import { EVENT_QUERY_KEYS } from '@/entities/event/model/constants';

export function useEvents(filters?: EventFilters) {
  const filterKey = JSON.stringify(filters || {});
  return useQuery({
    queryKey: EVENT_QUERY_KEYS.LIST(filterKey),
    queryFn: () => getEvents(filters),
    staleTime: 2 * 60 * 1000,
  });
}

export function useEventById(id: string) {
  return useQuery({
    queryKey: EVENT_QUERY_KEYS.DETAIL(id),
    queryFn: () => getEventById(id),
    staleTime: 5 * 60 * 1000,
  });
}

export function useUpcomingEvents(employeeId: string, limit?: number) {
  return useQuery({
    queryKey: [...EVENT_QUERY_KEYS.UPCOMING, employeeId, limit],
    queryFn: () => getUpcomingEvents(employeeId, limit),
    staleTime: 2 * 60 * 1000,
  });
}

export function useEventsCalendar(month: number, year: number, employeeId: string) {
  return useQuery({
    queryKey: [...EVENT_QUERY_KEYS.CALENDAR(month, year), employeeId],
    queryFn: () => getEventsCalendar(month, year, employeeId),
    staleTime: 5 * 60 * 1000,
  });
}

export function useEventStatistics(employeeId: string) {
  return useQuery({
    queryKey: [...EVENT_QUERY_KEYS.STATISTICS, employeeId],
    queryFn: () => getEventStatistics(employeeId),
    staleTime: 5 * 60 * 1000,
  });
}

export function useCreateEvent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateEventRequest) => createEvent(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: EVENT_QUERY_KEYS.LISTS });
      queryClient.invalidateQueries({ queryKey: EVENT_QUERY_KEYS.UPCOMING });
      queryClient.invalidateQueries({ queryKey: EVENT_QUERY_KEYS.STATISTICS });
    },
  });
}

export function useUpdateEvent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateEventRequest }) =>
      updateEvent(id, data),
    onSuccess: (updatedEvent) => {
      queryClient.invalidateQueries({ queryKey: EVENT_QUERY_KEYS.LISTS });
      queryClient.invalidateQueries({ queryKey: EVENT_QUERY_KEYS.UPCOMING });
      queryClient.setQueryData(EVENT_QUERY_KEYS.DETAIL(updatedEvent.id), updatedEvent);
    },
  });
}

export function useCancelEvent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: CancelEventRequest }) =>
      cancelEvent(id, data),
    onSuccess: (cancelledEvent) => {
      queryClient.invalidateQueries({ queryKey: EVENT_QUERY_KEYS.LISTS });
      queryClient.invalidateQueries({ queryKey: EVENT_QUERY_KEYS.UPCOMING });
      queryClient.invalidateQueries({ queryKey: EVENT_QUERY_KEYS.STATISTICS });
      queryClient.setQueryData(EVENT_QUERY_KEYS.DETAIL(cancelledEvent.id), cancelledEvent);
    },
  });
}

export function useDeleteEvent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteEvent(id),
    onSuccess: (_data, id) => {
      queryClient.invalidateQueries({ queryKey: EVENT_QUERY_KEYS.LISTS });
      queryClient.invalidateQueries({ queryKey: EVENT_QUERY_KEYS.UPCOMING });
      queryClient.invalidateQueries({ queryKey: EVENT_QUERY_KEYS.STATISTICS });
      queryClient.removeQueries({ queryKey: EVENT_QUERY_KEYS.DETAIL(id) });
    },
  });
}

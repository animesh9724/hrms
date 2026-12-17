/**
 * Event Entity - API Layer
 * HTTP calls only - no business logic
 */

 import { apiClient } from '@/shared/lib/api/client';
import type {
  Event,
  EventListItem,
  EventStatistics,
  CreateEventRequest,
  UpdateEventRequest,
  CancelEventRequest,
  EventFilters,
} from '../model/types';
import { EVENT_API_ENDPOINTS } from '../model/constants';

// ==================== Events API ====================

/**
 * Get events with filters
 * Backend automatically filters by employee visibility
 */
export async function getEvents(
  filters?: EventFilters
): Promise<EventListItem[]> {
  const params = new URLSearchParams();

  if (filters?.scope) {
    filters.scope.forEach((s) => params.append('scope', s));
  }
  if (filters?.type) {
    filters.type.forEach((t) => params.append('type', t));
  }
  if (filters?.status) {
    filters.status.forEach((s) => params.append('status', s));
  }
  if (filters?.startDate) {
    params.append('startDate', filters.startDate);
  }
  if (filters?.endDate) {
    params.append('endDate', filters.endDate);
  }
  if (filters?.orgUnitId) {
    params.append('orgUnitId', filters.orgUnitId);
  }
  if (filters?.createdBy) {
    params.append('createdBy', filters.createdBy);
  }
  if (filters?.search) {
    params.append('search', filters.search);
  }

  const url = params.toString()
    ? `${EVENT_API_ENDPOINTS.EVENTS}?${params}`
    : EVENT_API_ENDPOINTS.EVENTS;

  const response = await apiClient.get<EventListItem[]>(url);
  return response.data;
}

/**
 * Get event by ID
 */
export async function getEventById(id: string): Promise<Event> {
  const response = await apiClient.get<Event>(
    EVENT_API_ENDPOINTS.EVENT_BY_ID(id)
  );
  return response.data;
}

/**
 * Get upcoming events (next 7-30 days)
 */
export async function getUpcomingEvents(
  employeeId: string,
  limit?: number
): Promise<EventListItem[]> {
  const params = new URLSearchParams({
    employeeId,
  });

  if (limit) {
    params.append('limit', limit.toString());
  }

  const response = await apiClient.get<EventListItem[]>(
    `${EVENT_API_ENDPOINTS.UPCOMING}?${params}`
  );
  return response.data;
}

/**
 * Get events for calendar view
 */
export async function getEventsCalendar(
  month: number,
  year: number,
  employeeId: string
): Promise<EventListItem[]> {
  const params = new URLSearchParams({
    month: month.toString(),
    year: year.toString(),
    employeeId,
  });

  const response = await apiClient.get<EventListItem[]>(
    `${EVENT_API_ENDPOINTS.CALENDAR}?${params}`
  );
  return response.data;
}

/**
 * Get event statistics
 */
export async function getEventStatistics(
  employeeId: string
): Promise<EventStatistics> {
  const params = new URLSearchParams({ employeeId });

  const response = await apiClient.get<EventStatistics>(
    `${EVENT_API_ENDPOINTS.STATISTICS}?${params}`
  );
  return response.data;
}

// ==================== Mutation APIs ====================

/**
 * Create event
 */
export async function createEvent(
  data: CreateEventRequest
): Promise<Event> {
  const response = await apiClient.post<Event>(
    EVENT_API_ENDPOINTS.EVENTS,
    data
  );
  return response.data;
}

/**
 * Update event
 */
export async function updateEvent(
  id: string,
  data: UpdateEventRequest
): Promise<Event> {
  const response = await apiClient.put<Event>(
    EVENT_API_ENDPOINTS.EVENT_BY_ID(id),
    data
  );
  return response.data;
}

/**
 * Cancel event
 */
export async function cancelEvent(
  id: string,
  data: CancelEventRequest
): Promise<Event> {
  const response = await apiClient.post<Event>(
    EVENT_API_ENDPOINTS.CANCEL(id),
    data
  );
  return response.data;
}

/**
 * Delete event (permanent removal)
 */
export async function deleteEvent(id: string): Promise<void> {
  await apiClient.delete(EVENT_API_ENDPOINTS.EVENT_BY_ID(id));
}

/**
 * Event Entity - Public API
 * Central export point for all event entity functionality
 */

// ==================== Types ====================
export type {
  Event,
  EventListItem,
  EventStatistics,
  CreateEventRequest,
  UpdateEventRequest,
  CancelEventRequest,
  EventFilters,
  EventVisibilityContext,
  EventPermissions,
  EventResource,
  EventExternalLink,
  EventParticipant,
} from './model/types';

export {
  EventScope,
  EventType,
  EventStatus,
  EventCreatorRole,
  EventResourceType,
  EventExternalLinkType,
} from './model/types';

// ==================== Constants ====================
export {
  EVENT_SCOPE_LABELS,
  EVENT_TYPE_LABELS,
  EVENT_STATUS_LABELS,
  EVENT_CREATOR_ROLE_LABELS,
  EVENT_SCOPE_COLORS,
  EVENT_TYPE_COLORS,
  EVENT_STATUS_COLORS,
  EVENT_TYPE_ICONS,
  DEFAULT_TIMEZONE,
  DEFAULT_EVENT_DURATION_HOURS,
  UPCOMING_EVENTS_LIMIT,
  EVENTS_PER_PAGE,
  EVENT_TITLE_MIN_LENGTH,
  EVENT_TITLE_MAX_LENGTH,
  EVENT_DESCRIPTION_MAX_LENGTH,
  CANCELLATION_REASON_MIN_LENGTH,
  CANCELLATION_REASON_MAX_LENGTH,
  MAX_EVENT_DURATION_DAYS,
  EVENT_API_ENDPOINTS,
  EVENT_QUERY_KEYS,
  ORG_LEVEL_CREATOR_ROLES,
  ORG_UNIT_LEVEL_CREATOR_ROLES,
  EDIT_ANY_EVENT_ROLES,
  DELETE_ANY_EVENT_ROLES,
} from './model/constants';

// ==================== Schemas ====================
export {
  dateStringSchema,
  timeStringSchema,
  urlSchema,
  eventSchema,
  createEventRequestSchema,
  updateEventRequestSchema,
  cancelEventRequestSchema,
  eventFiltersSchema,
} from './model/schema';

export type {
  EventInput,
  CreateEventRequestInput,
  UpdateEventRequestInput,
  CancelEventRequestInput,
  EventFiltersInput,
} from './model/schema';

// ==================== API ====================
export {
  getEvents,
  getEventById,
  getUpcomingEvents,
  getEventsCalendar,
  getEventStatistics,
  createEvent,
  updateEvent,
  cancelEvent,
  deleteEvent,
} from './api/index';

// ==================== Library Functions ====================

// Visibility filtering
export {
  isEventVisible,
  filterEventsByVisibility,
  filterEventsByScope,
  getVisibleScopes,
} from './lib/filterEventsByVisibility';

// Permission validation
export {
  canCreateOrgLevelEvent,
  canCreateOrgUnitEvent,
  canCreateEvent,
  canUpdateEvent,
  canCancelEvent,
  canDeleteEvent,
  getEventPermissions,
  hasAdminPrivileges,
} from './lib/validateEventPermissions';

// Date/time utilities
export {
  isEventUpcoming,
  isEventToday,
  isEventThisWeek,
  isEventOngoing,
  isEventPast,
  getEventTimeStatus,
  daysUntilEvent,
  calculateEventDuration,
  sortEventsByDate,
  groupEventsByDate,
} from './lib/eventDateUtils';

// Formatting
export {
  formatEventDate,
  formatEventTime,
  formatEventDateRange,
  formatEventTimeRange,
  formatEventDateTime,
  formatRelativeTime,
  getDayOfWeek,
  formatEventDuration,
} from './lib/formatEventDate';

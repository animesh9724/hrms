/**
 * Event Entity - Constants
 */

import {
  EventScope,
  EventType,
  EventStatus,
  EventCreatorRole,
} from './types';

// ==================== Display Labels ====================

/**
 * Event scope labels
 */
export const EVENT_SCOPE_LABELS: Record<EventScope, string> = {
  [EventScope.ORGANIZATION]: 'Entire Organization',
  [EventScope.ORG_UNIT]: 'Organizational Unit',
  [EventScope.DEPARTMENT]: 'Department',
  [EventScope.TEAM]: 'Team',
};

/**
 * Event type labels
 */
export const EVENT_TYPE_LABELS: Record<EventType, string> = {
  [EventType.MEETING]: 'Meeting',
  [EventType.TRAINING]: 'Training',
  [EventType.COMPANY_HOLIDAY]: 'Company Holiday',
  [EventType.TEAM_BUILDING]: 'Team Building',
  [EventType.ANNOUNCEMENT]: 'Announcement',
  [EventType.CELEBRATION]: 'Celebration',
  [EventType.CONFERENCE]: 'Conference',
  [EventType.WORKSHOP]: 'Workshop',
  [EventType.TOWN_HALL]: 'Town Hall',
  [EventType.OTHER]: 'Other',
};

/**
 * Event status labels
 */
export const EVENT_STATUS_LABELS: Record<EventStatus, string> = {
  [EventStatus.SCHEDULED]: 'Scheduled',
  [EventStatus.ONGOING]: 'Ongoing',
  [EventStatus.COMPLETED]: 'Completed',
  [EventStatus.CANCELLED]: 'Cancelled',
  [EventStatus.POSTPONED]: 'Postponed',
};

/**
 * Creator role labels
 */
export const EVENT_CREATOR_ROLE_LABELS: Record<EventCreatorRole, string> = {
  [EventCreatorRole.HR]: 'HR',
  [EventCreatorRole.ADMIN]: 'Admin',
  [EventCreatorRole.MANAGER]: 'Manager',
};

// ==================== Colors ====================

/**
 * Event scope colors
 */
export const EVENT_SCOPE_COLORS: Record<EventScope, string> = {
  [EventScope.ORGANIZATION]: 'blue',
  [EventScope.ORG_UNIT]: 'purple',
  [EventScope.DEPARTMENT]: 'indigo',
  [EventScope.TEAM]: 'cyan',
};

/**
 * Event type colors
 */
export const EVENT_TYPE_COLORS: Record<EventType, string> = {
  [EventType.MEETING]: 'blue',
  [EventType.TRAINING]: 'green',
  [EventType.COMPANY_HOLIDAY]: 'red',
  [EventType.TEAM_BUILDING]: 'orange',
  [EventType.ANNOUNCEMENT]: 'purple',
  [EventType.CELEBRATION]: 'pink',
  [EventType.CONFERENCE]: 'indigo',
  [EventType.WORKSHOP]: 'teal',
  [EventType.TOWN_HALL]: 'cyan',
  [EventType.OTHER]: 'gray',
};

/**
 * Event status colors
 */
export const EVENT_STATUS_COLORS: Record<EventStatus, string> = {
  [EventStatus.SCHEDULED]: 'blue',
  [EventStatus.ONGOING]: 'green',
  [EventStatus.COMPLETED]: 'gray',
  [EventStatus.CANCELLED]: 'red',
  [EventStatus.POSTPONED]: 'yellow',
};

// ==================== Icons ====================

/**
 * Event type icons (lucide-react)
 */
export const EVENT_TYPE_ICONS: Record<EventType, string> = {
  [EventType.MEETING]: 'Users',
  [EventType.TRAINING]: 'GraduationCap',
  [EventType.COMPANY_HOLIDAY]: 'Calendar',
  [EventType.TEAM_BUILDING]: 'PartyPopper',
  [EventType.ANNOUNCEMENT]: 'Megaphone',
  [EventType.CELEBRATION]: 'Cake',
  [EventType.CONFERENCE]: 'Presentation',
  [EventType.WORKSHOP]: 'Wrench',
  [EventType.TOWN_HALL]: 'Building',
  [EventType.OTHER]: 'Star',
};

// ==================== Defaults ====================

/**
 * Default timezone
 */
export const DEFAULT_TIMEZONE = 'UTC';

/**
 * Default event duration (hours)
 */
export const DEFAULT_EVENT_DURATION_HOURS = 1;

/**
 * Upcoming events limit
 */
export const UPCOMING_EVENTS_LIMIT = 10;

/**
 * Events per page
 */
export const EVENTS_PER_PAGE = 20;

// ==================== Validation Rules ====================

/**
 * Title constraints
 */
export const EVENT_TITLE_MIN_LENGTH = 3;
export const EVENT_TITLE_MAX_LENGTH = 200;

/**
 * Description constraints
 */
export const EVENT_DESCRIPTION_MAX_LENGTH = 2000;

/**
 * Cancellation reason constraints
 */
export const CANCELLATION_REASON_MIN_LENGTH = 10;
export const CANCELLATION_REASON_MAX_LENGTH = 500;

/**
 * Date constraints
 */
export const MAX_EVENT_DURATION_DAYS = 365;

// ==================== API Endpoints ====================

/**
 * Event API endpoints
 */
export const EVENT_API_ENDPOINTS = {
  EVENTS: '/api/events',
  EVENT_BY_ID: (id: string) => `/api/events/${id}`,
  UPCOMING: '/api/events/upcoming',
  CALENDAR: '/api/events/calendar',
  CANCEL: (id: string) => `/api/events/${id}/cancel`,
  STATISTICS: '/api/events/statistics',
} as const;

// ==================== Query Keys ====================

/**
 * React Query keys
 */
export const EVENT_QUERY_KEYS = {
  ALL: ['events'],
  LISTS: ['events', 'list'],
  LIST: (filters: string) => ['events', 'list', filters],
  DETAILS: ['events', 'detail'],
  DETAIL: (id: string) => ['events', 'detail', id],
  UPCOMING: ['events', 'upcoming'],
  CALENDAR: (month: number, year: number) => ['events', 'calendar', month, year],
  STATISTICS: ['events', 'statistics'],
} as const;

// ==================== Permission Roles ====================

/**
 * Roles that can create org-level events
 */
export const ORG_LEVEL_CREATOR_ROLES = ['HR', 'SUPER_ADMIN'];

/**
 * Roles that can create org-unit-level events
 */
export const ORG_UNIT_LEVEL_CREATOR_ROLES = ['HR', 'ADMIN', 'MANAGER'];

/**
 * Roles that can edit any event
 */
export const EDIT_ANY_EVENT_ROLES = ['HR', 'SUPER_ADMIN'];

/**
 * Roles that can delete any event
 */
export const DELETE_ANY_EVENT_ROLES = ['HR', 'SUPER_ADMIN'];

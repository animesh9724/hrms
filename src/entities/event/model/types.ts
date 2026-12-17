/**
 * Event Entity - Type Definitions
 * Events can be org-level (visible to all) or org-unit-level (visible to unit only)
 */

// ==================== Enums ====================

/**
 * Event scope determines visibility
 */
export enum EventScope {
  ORGANIZATION = 'ORGANIZATION',      // Visible to entire organization
  ORG_UNIT = 'ORG_UNIT',             // Visible to specific org unit only
  DEPARTMENT = 'DEPARTMENT',          // Future: department-level
  TEAM = 'TEAM',                      // Future: team-level
}

/**
 * Event type classification
 */
export enum EventType {
  MEETING = 'MEETING',
  TRAINING = 'TRAINING',
  COMPANY_HOLIDAY = 'COMPANY_HOLIDAY',
  TEAM_BUILDING = 'TEAM_BUILDING',
  ANNOUNCEMENT = 'ANNOUNCEMENT',
  CELEBRATION = 'CELEBRATION',
  CONFERENCE = 'CONFERENCE',
  WORKSHOP = 'WORKSHOP',
  TOWN_HALL = 'TOWN_HALL',
  OTHER = 'OTHER',
}

/**
 * Event status
 */
export enum EventStatus {
  SCHEDULED = 'SCHEDULED',
  ONGOING = 'ONGOING',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  POSTPONED = 'POSTPONED',
}

/**
 * Creator role
 */
export enum EventCreatorRole {
  HR = 'HR',
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
}

// ==================== Core Types ====================

/**
 * Event entity
 */
export interface Event {
  // Identity
  id: string;
  title: string;
  description: string;
  
  // Scope & Visibility
  scope: EventScope;
  organizationId: string;
  orgUnitId: string | null;          // null for org-level events
  orgUnitName: string | null;
  
  // Type & Status
  type: EventType;
  status: EventStatus;
  
  // Timing
  startDate: string;
  endDate: string;
  startTime: string | null;
  endTime: string | null;
  isAllDay: boolean;
  timezone: string;
  
  // Location
  location: string | null;
  isVirtual: boolean;
  meetingLink: string | null;
  
  // Organizer
  createdBy: string;                 // Employee ID
  createdByName: string;
  createdByRole: EventCreatorRole;
  
  // Metadata
  attendeeCount: number | null;
  isRecurring: boolean;
  recurrenceRule: string | null;
  
  // Cancellation
  cancelledAt: string | null;
  cancelledBy: string | null;
  cancellationReason: string | null;
  
  // Timestamps
  createdAt: string;
  updatedAt: string;
  
  // Resources and Links
  resources?: EventResource[];
  externalLinks?: EventExternalLink[];
  participants?: EventParticipant[];
}

// ==================== Resource Types ====================

/**
 * Event resource type
 */
export enum EventResourceType {
  DOCUMENT = 'document',
  SPREADSHEET = 'spreadsheet',
  PRESENTATION = 'presentation',
  IMAGE = 'image',
  VIDEO = 'video',
  LINK = 'link',
  OTHER = 'other',
}

/**
 * Event resource
 */
export interface EventResource {
  id: string;
  name: string;
  type: EventResourceType;
  url: string;
  size?: number; // in bytes
  uploadedBy?: string;
  uploadedById?: string;
  uploadedAt: string;
  description?: string;
}

// ==================== External Link Types ====================

/**
 * External link type
 */
export enum EventExternalLinkType {
  MEETING = 'meeting', // Zoom, Teams, Meet
  REGISTRATION = 'registration', // Form, ticketing
  DOCUMENTATION = 'documentation', // Docs, Wiki
  COMMUNICATION = 'communication', // Slack, Discord
  LIVESTREAM = 'livestream', // YouTube, Twitch
  SOCIAL = 'social', // Facebook, LinkedIn
  OTHER = 'other',
}

/**
 * Event external link
 */
export interface EventExternalLink {
  id: string;
  url: string;
  title: string;
  type: EventExternalLinkType;
  description?: string;
}

// ==================== Participant Types ====================

/**
 * Event participant
 */
export interface EventParticipant {
  id: string;
  employeeId: string;
  employeeName: string;
  employeeEmail: string;
  position?: string;
  department?: string;
  avatar?: string;
  registeredAt: string;
  attended?: boolean;
}

/**
 * Compact event for lists
 */
export interface EventListItem {
  id: string;
  title: string;
  type: EventType;
  status: EventStatus;
  scope: EventScope;
  startDate: string;
  endDate: string;
  startTime: string | null;
  endTime: string | null;
  isAllDay: boolean;
  location: string | null;
  isVirtual: boolean;
  orgUnitName: string | null;
  orgUnitId: string | null;
  createdByName: string;
}

/**
 * Event statistics
 */
export interface EventStatistics {
  totalEvents: number;
  upcomingEvents: number;
  completedEvents: number;
  cancelledEvents: number;
  eventsByType: Record<EventType, number>;
  eventsByScope: Record<EventScope, number>;
}

// ==================== Request/Response DTOs ====================

/**
 * Create event request
 */
export interface CreateEventRequest {
  title: string;
  description: string;
  scope: EventScope;
  orgUnitId: string | null;
  type: EventType;
  startDate: string;
  endDate: string;
  startTime: string | null;
  endTime: string | null;
  isAllDay: boolean;
  timezone: string;
  location: string | null;
  isVirtual: boolean;
  meetingLink: string | null;
  isRecurring: boolean;
  recurrenceRule: string | null;
}

/**
 * Update event request
 */
export interface UpdateEventRequest {
  title?: string;
  description?: string;
  type?: EventType;
  startDate?: string;
  endDate?: string;
  startTime?: string | null;
  endTime?: string | null;
  isAllDay?: boolean;
  location?: string | null;
  isVirtual?: boolean;
  meetingLink?: string | null;
}

/**
 * Cancel event request
 */
export interface CancelEventRequest {
  reason: string;
}

/**
 * Event filters
 */
export interface EventFilters {
  scope?: EventScope[];
  type?: EventType[];
  status?: EventStatus[];
  startDate?: string;
  endDate?: string;
  orgUnitId?: string;
  createdBy?: string;
  search?: string;
}

/**
 * Event visibility context
 */
export interface EventVisibilityContext {
  employeeId: string;
  employeeOrgUnitId: string;
  employeeRole: string;
}

/**
 * Permission check result
 */
export interface EventPermissions {
  canView: boolean;
  canEdit: boolean;
  canCancel: boolean;
  canDelete: boolean;
}

/**
 * Event Entity - Permission Validation
 * Check if user can create, update, cancel, or delete events
 */

import type { Event, EventPermissions } from '../model/types';
import {
  ORG_LEVEL_CREATOR_ROLES,
  ORG_UNIT_LEVEL_CREATOR_ROLES,
  EDIT_ANY_EVENT_ROLES,
  DELETE_ANY_EVENT_ROLES,
} from '../model/constants';
import { EventScope, EventStatus } from '../model/types';

/**
 * Check if user can create org-level events
 */
export function canCreateOrgLevelEvent(employeeRole: string): boolean {
  return ORG_LEVEL_CREATOR_ROLES.includes(employeeRole);
}

/**
 * Check if user can create org-unit-level events
 */
export function canCreateOrgUnitEvent(employeeRole: string): boolean {
  return ORG_UNIT_LEVEL_CREATOR_ROLES.includes(employeeRole);
}

/**
 * Check if user can create event of specific scope
 */
export function canCreateEvent(
  employeeRole: string,
  scope: EventScope
): boolean {
  if (scope === EventScope.ORGANIZATION) {
    return canCreateOrgLevelEvent(employeeRole);
  }

  if (scope === EventScope.ORG_UNIT) {
    return canCreateOrgUnitEvent(employeeRole);
  }

  // Future: department, team scopes
  return false;
}

/**
 * Check if user can update event
 * Rules:
 * - HR/SUPER_ADMIN can update any event
 * - Event creator can update their own event
 * - Admin can update events in their org unit
 */
export function canUpdateEvent(
  event: Event,
  employeeId: string,
  employeeRole: string,
  employeeOrgUnitId: string
): boolean {
  // Cannot update cancelled or completed events
  if (
    event.status === EventStatus.CANCELLED ||
    event.status === EventStatus.COMPLETED
  ) {
    return false;
  }

  // HR/SUPER_ADMIN can update any event
  if (EDIT_ANY_EVENT_ROLES.includes(employeeRole)) {
    return true;
  }

  // Event creator can update their own event
  if (event.createdBy === employeeId) {
    return true;
  }

  // Admin can update org-unit events in their unit
  if (
    employeeRole === 'ADMIN' &&
    event.scope === EventScope.ORG_UNIT &&
    event.orgUnitId === employeeOrgUnitId
  ) {
    return true;
  }

  return false;
}

/**
 * Check if user can cancel event
 * Same rules as update
 */
export function canCancelEvent(
  event: Event,
  employeeId: string,
  employeeRole: string,
  employeeOrgUnitId: string
): boolean {
  // Cannot cancel already cancelled or completed events
  if (
    event.status === EventStatus.CANCELLED ||
    event.status === EventStatus.COMPLETED
  ) {
    return false;
  }

  return canUpdateEvent(event, employeeId, employeeRole, employeeOrgUnitId);
}

/**
 * Check if user can delete event
 * Rules:
 * - HR/SUPER_ADMIN can delete any event
 * - Event creator can delete their own event (before it starts)
 */
export function canDeleteEvent(
  event: Event,
  employeeId: string,
  employeeRole: string
): boolean {
  // HR/SUPER_ADMIN can delete any event
  if (DELETE_ANY_EVENT_ROLES.includes(employeeRole)) {
    return true;
  }

  // Event creator can delete their own event
  if (event.createdBy === employeeId) {
    // Only if event hasn't started yet
    const now = new Date();
    const eventStart = new Date(event.startDate);
    return eventStart > now;
  }

  return false;
}

/**
 * Get all permissions for an event
 */
export function getEventPermissions(
  event: Event,
  employeeId: string,
  employeeRole: string,
  employeeOrgUnitId: string
): EventPermissions {
  return {
    canView: true, // Assume visible if event is fetched
    canEdit: canUpdateEvent(event, employeeId, employeeRole, employeeOrgUnitId),
    canCancel: canCancelEvent(
      event,
      employeeId,
      employeeRole,
      employeeOrgUnitId
    ),
    canDelete: canDeleteEvent(event, employeeId, employeeRole),
  };
}

/**
 * Check if user has any admin privileges
 */
export function hasAdminPrivileges(employeeRole: string): boolean {
  return ['HR', 'SUPER_ADMIN', 'ADMIN', 'MANAGER'].includes(employeeRole);
}

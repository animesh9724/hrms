/**
 * Event Entity - Visibility Filtering
 * Filter events based on employee's org unit and scope
 */

import type { Event, EventListItem, EventScope } from '../model/types';
import { EventScope as Scope } from '../model/types';

/**
 * Check if event is visible to employee
 */
export function isEventVisible(
  event: Event | EventListItem,
  employeeOrgUnitId: string
): boolean {
  // Organization-level events are visible to everyone
  if (event.scope === Scope.ORGANIZATION) {
    return true;
  }

  // Org-unit-level events are visible only to members of that unit
  if (event.scope === Scope.ORG_UNIT) {
    return event.orgUnitId === employeeOrgUnitId;
  }

  // Future: Department-level, team-level filtering
  return false;
}

/**
 * Filter events by visibility
 */
export function filterEventsByVisibility(
  events: Event[] | EventListItem[],
  employeeOrgUnitId: string
): (Event | EventListItem)[] {
  return events.filter((event) =>
    isEventVisible(event, employeeOrgUnitId)
  );
}

/**
 * Filter events by scope
 */
export function filterEventsByScope(
  events: Event[] | EventListItem[],
  scopes: EventScope[]
): (Event | EventListItem)[] {
  if (scopes.length === 0) {
    return events;
  }

  return events.filter((event) => scopes.includes(event.scope));
}

/**
 * Get visible scopes for employee
 */
export function getVisibleScopes(employeeOrgUnitId: string): EventScope[] {
  // All employees can see organization-level events
  const scopes: EventScope[] = [Scope.ORGANIZATION];

  // Employees can see their org-unit's events
  if (employeeOrgUnitId) {
    scopes.push(Scope.ORG_UNIT);
  }

  return scopes;
}

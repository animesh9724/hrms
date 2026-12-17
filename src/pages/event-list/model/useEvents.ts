// ...existing code...
'use client';

import { useMemo, useState } from 'react';
import {
  Event,
  EventScope,
  EventType,
  EventStatus,
  EventCreatorRole,
} from '@/entities/event/model/types';
import { EVENTS } from 'data/events';

// Mock current user context
const CURRENT_USER = {
  employeeId: 'EMP-001',
  role: 'EMPLOYEE', // Can be: EMPLOYEE, HR, ADMIN
  orgUnitId: 'DEPT-IT', // Department: IT
};

export function useEvents() {
  const [selectedScope, setSelectedScope] = useState<EventScope | 'all'>('all');
  const [selectedType, setSelectedType] = useState<EventType | 'all'>('all');
  const [selectedStatus, setSelectedStatus] = useState<EventStatus | 'all' | 'upcoming'>('upcoming');
  const [searchQuery, setSearchQuery] = useState('');

  // Use events from data/events.ts
  const allEvents: Event[] = EVENTS;

  // Filter events based on visibility rules
  const visibleEvents = useMemo(() => {
    return allEvents.filter((event) => {
      // Organization scoped events visible to all
      if (event.scope === EventScope.ORGANIZATION) {
        return true;
      }

      // Org-unit scoped events visible only to same department
      if (event.scope === EventScope.ORG_UNIT) {
        return event.orgUnitId === CURRENT_USER.orgUnitId;
      }

      return false;
    });
  }, [allEvents]);

  // Apply filters
  const filteredEvents = useMemo(() => {
    return visibleEvents.filter((event) => {
      // Status filter
      if (selectedStatus === 'upcoming') {
        const now = new Date();
        if (event.status !== EventStatus.SCHEDULED || new Date(event.startDate) < now) {
          return false;
        }
      } else if (selectedStatus !== 'all' && event.status !== selectedStatus) {
        return false;
      }

      // Scope filter
      if (selectedScope !== 'all' && event.scope !== selectedScope) {
        return false;
      }

      // Type filter
      if (selectedType !== 'all' && event.type !== selectedType) {
        return false;
      }

      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          event.title.toLowerCase().includes(query) ||
          (event.description && event.description.toLowerCase().includes(query)) ||
          (event.location && event.location.toLowerCase().includes(query)) ||
          (event.createdByName && event.createdByName.toLowerCase().includes(query))
        );
      }

      return true;
    });
  }, [visibleEvents, selectedScope, selectedType, selectedStatus, searchQuery]);

  // Calculate statistics
  const stats = useMemo(() => {
    const now = new Date();
    const upcoming = visibleEvents.filter(
      (e) => e.status === EventStatus.SCHEDULED && new Date(e.startDate) >= now
    ).length;
    const completed = visibleEvents.filter(
      (e) => e.status === EventStatus.COMPLETED
    ).length;

    return {
      total: visibleEvents.length,
      upcoming,
      completed,
    };
  }, [visibleEvents]);

  return {
    events: filteredEvents,
    stats,
    selectedScope,
    setSelectedScope,
    selectedType,
    setSelectedType,
    selectedStatus,
    setSelectedStatus,
    searchQuery,
    setSearchQuery,
    currentUser: CURRENT_USER,
  };
}
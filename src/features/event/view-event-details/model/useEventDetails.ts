/**
 * Feature: View Event Details - Hook
 */

'use client';

import { useState } from 'react';
import { getEventPermissions } from '@/entities/event';
import { useEventById } from '@/shared/api/event/queries';
import type { EmployeeRole } from '@/entities/employee';

export interface UseEventDetailsProps {
  eventId: string | null;
  employeeId: string;
  employeeRole: EmployeeRole;
  employeeOrgUnitId: string | null;
  onClose?: () => void;
}

export function useEventDetails({
  eventId,
  employeeId,
  employeeRole,
  employeeOrgUnitId,
  onClose,
}: UseEventDetailsProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Fetch event details
  const {
    data: event,
    isLoading,
    error,
  } = useEventById(eventId || '');

  // Calculate permissions
  const permissions = event
    ? getEventPermissions(event, employeeId, employeeRole, employeeOrgUnitId || '')
    : {
        canUpdate: false,
        canCancel: false,
        canDelete: false,
      };

  const openDialog = () => setIsDialogOpen(true);
  const closeDialog = () => {
    setIsDialogOpen(false);
    onClose?.();
  };

  return {
    event,
    isLoading,
    error,
    permissions,
    isDialogOpen,
    openDialog,
    closeDialog,
  };
}

export interface UseEventDetailsViewProps {
  employeeId: string;
  employeeRole: EmployeeRole;
  employeeOrgUnitId: string | null;
}

export function useEventDetailsView({
  employeeId,
  employeeRole,
  employeeOrgUnitId,
}: UseEventDetailsViewProps) {
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);

  const openEventDetails = (eventId: string) => {
    setSelectedEventId(eventId);
  };

  const closeEventDetails = () => {
    setSelectedEventId(null);
  };

  const eventDetails = useEventDetails({
    eventId: selectedEventId,
    employeeId,
    employeeRole,
    employeeOrgUnitId,
    onClose: closeEventDetails,
  });

  return {
    selectedEventId,
    openEventDetails,
    closeEventDetails,
    eventDetails,
  };
}

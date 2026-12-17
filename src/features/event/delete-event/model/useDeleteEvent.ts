/**
 * Feature: Delete Event - Hook
 */

'use client';

import { useState } from 'react';
import { canDeleteEvent } from '@/entities/event';
import { useDeleteEvent as useDeleteEventMutation } from '@/shared/api/event/queries';
import type { Event } from '@/entities/event';
import { EmployeeRole } from '@/entities/employee';

export interface UseDeleteEventProps {
  event: Event;
  employeeId: string;
  employeeRole: EmployeeRole;
  onSuccess?: () => void;
}

export function useDeleteEvent({
  event,
  employeeId,
  employeeRole,
  onSuccess,
}: UseDeleteEventProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const deleteEventMutation = useDeleteEventMutation();

  // Check if user has permission to delete this event
  const hasPermission = canDeleteEvent(
    event,
    employeeId,
    employeeRole
  );

  const openDialog = () => setIsDialogOpen(true);
  const closeDialog = () => setIsDialogOpen(false);

  const deleteEvent = async () => {
    try {
      await deleteEventMutation.mutateAsync(event.id);
      closeDialog();
      onSuccess?.();
    } catch (error) {
      console.error('Failed to delete event:', error);
      throw error;
    }
  };

  return {
    deleteEvent,
    isLoading: deleteEventMutation.isPending,
    isDialogOpen,
    openDialog,
    closeDialog,
    hasPermission,
  };
}

/**
 * Feature: Cancel Event - Hook
 */

'use client';

import { useState } from 'react';
import { canCancelEvent } from '@/entities/event';
import { useCancelEvent as useCancelEventMutation } from '@/shared/api/event/queries';
import type { Event, CancelEventRequest } from '@/entities/event';
import { EmployeeRole } from '@/entities/employee';

export interface UseCancelEventProps {
  event: Event;
  employeeId: string;
  employeeRole: EmployeeRole;
  employeeOrgUnitId: string ;
  onSuccess?: () => void;
}

export function useCancelEvent({
  event,
  employeeId,
  employeeRole,
  employeeOrgUnitId,
  onSuccess,
}: UseCancelEventProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const cancelEventMutation = useCancelEventMutation();

  // Check if user has permission to cancel this event
  const hasPermission = canCancelEvent(
    event,
    employeeId,
    employeeRole,
    employeeOrgUnitId
  );

  const openDialog = () => setIsDialogOpen(true);
  const closeDialog = () => setIsDialogOpen(false);

  const cancelEvent = async (data: CancelEventRequest) => {
    try {
      await cancelEventMutation.mutateAsync({
        id: event.id,
        data,
      });
      closeDialog();
      onSuccess?.();
    } catch (error) {
      console.error('Failed to cancel event:', error);
      throw error;
    }
  };

  return {
    cancelEvent,
    isLoading: cancelEventMutation.isPending,
    isDialogOpen,
    openDialog,
    closeDialog,
    hasPermission,
  };
}

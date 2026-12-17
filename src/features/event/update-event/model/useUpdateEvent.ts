/**
 * Feature: Update Event - Model Layer
 */

'use client';

import { useState } from 'react';
import { canUpdateEvent } from '@/entities/event';
import { useUpdateEvent as useUpdateEventMutation } from '@/shared/api/event/queries';
import type { Event, UpdateEventRequest } from '@/entities/event';

export interface UseUpdateEventOptions {
  event: Event;
  employeeId: string;
  employeeRole: string;
  employeeOrgUnitId: string;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

export function useUpdateEvent(options: UseUpdateEventOptions) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const updateMutation = useUpdateEventMutation();

  const hasPermission = canUpdateEvent(
    options.event,
    options.employeeId,
    options.employeeRole,
    options.employeeOrgUnitId
  );

  const openDialog = () => {
    if (!hasPermission) {
      options.onError?.(new Error('You do not have permission to update this event'));
      return;
    }
    setIsDialogOpen(true);
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
  };

  const updateEvent = async (data: UpdateEventRequest) => {
    try {
      const result = await updateMutation.mutateAsync({
        id: options.event.id,
        data,
      });
      options.onSuccess?.();
      closeDialog();
      return result;
    } catch (error) {
      options.onError?.(error as Error);
      throw error;
    }
  };

  return {
    updateEvent,
    isLoading: updateMutation.isPending,
    isSuccess: updateMutation.isSuccess,
    isError: updateMutation.isError,
    error: updateMutation.error,
    isDialogOpen,
    openDialog,
    closeDialog,
    hasPermission,
  };
}

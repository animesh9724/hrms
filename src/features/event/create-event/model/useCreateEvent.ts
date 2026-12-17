/**
 * Feature: Create Event - Model Layer
 * Hook for creating events with permission checks
 */

'use client';

import { useState } from 'react';
import { canCreateEvent } from '@/entities/event';
import { useCreateEvent as useCreateEventMutation } from '@/shared/api/event/queries';
import type { CreateEventRequest, EventScope } from '@/entities/event';

export interface UseCreateEventOptions {
  employeeId: string;
  employeeRole: string;
  employeeOrgUnitId: string;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

export function useCreateEvent(options: UseCreateEventOptions) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const createMutation = useCreateEventMutation();

  const canCreateOrgEvent = canCreateEvent(options.employeeRole, 'ORGANIZATION' as EventScope);
  const canCreateOrgUnitEvent = canCreateEvent(options.employeeRole, 'ORG_UNIT' as EventScope);

  const hasPermission = canCreateOrgEvent || canCreateOrgUnitEvent;

  const openDialog = () => {
    if (!hasPermission) {
      options.onError?.(new Error('You do not have permission to create events'));
      return;
    }
    setIsDialogOpen(true);
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
  };

  const createEvent = async (data: CreateEventRequest) => {
    try {
      const result = await createMutation.mutateAsync(data);
      options.onSuccess?.();
      closeDialog();
      return result;
    } catch (error) {
      options.onError?.(error as Error);
      throw error;
    }
  };

  return {
    createEvent,
    isLoading: createMutation.isPending,
    isSuccess: createMutation.isSuccess,
    isError: createMutation.isError,
    error: createMutation.error,
    isDialogOpen,
    openDialog,
    closeDialog,
    hasPermission,
    canCreateOrgEvent,
    canCreateOrgUnitEvent,
  };
}

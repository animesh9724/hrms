/**
 * Feature: Sync and Calculate Attendance
 * User action: Click "Sync & Calculate" button to fetch external data and compute metrics
 */

'use client';

import { useState } from 'react';
import { useSyncAttendance } from '@/shared/api/attendance/queries';
import type { SyncAttendanceRequest } from '@/entities/attendance';

export interface UseSyncAndCalculateOptions {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

export function useSyncAndCalculate(options?: UseSyncAndCalculateOptions) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const syncMutation = useSyncAttendance();

  const syncAndCalculate = async (request: SyncAttendanceRequest) => {
    setIsModalOpen(true);

    try {
      const result = await syncMutation.mutateAsync(request);

      options?.onSuccess?.();
      return result;
    } catch (error) {
      options?.onError?.(error as Error);
      throw error;
    } finally {
      setTimeout(() => {
        setIsModalOpen(false);
      }, 1000);
    }
  };

  return {
    syncAndCalculate,
    isLoading: syncMutation.isPending,
    isSuccess: syncMutation.isSuccess,
    isError: syncMutation.isError,
    error: syncMutation.error,
    isModalOpen,
    closeModal: () => setIsModalOpen(false),
  };
}

/**
 * Feature: Sync and Calculate Attendance - UI Button
 */

'use client';

import { Button } from '@/shared/ui/button';
import { useSyncAndCalculate } from '../model/useSyncAndCalculate';
import { SyncProgressModal } from './SyncProgressModal';
import type { SyncAttendanceRequest } from '@/entities/attendance';

export interface SyncAndCalculateButtonProps {
  employeeId: string;
  startDate: string;
  endDate: string;
  onSuccess?: () => void;
  variant?: 'default' | 'outline';
  size?: 'default' | 'sm' | 'lg';
}

export function SyncAndCalculateButton({
  employeeId,
  startDate,
  endDate,
  onSuccess,
  variant = 'default',
  size = 'default',
}: SyncAndCalculateButtonProps) {
  const {
    syncAndCalculate,
    isLoading,
    isSuccess,
    isError,
    error,
    isModalOpen,
    closeModal,
  } = useSyncAndCalculate({
    onSuccess,
  });

  const handleClick = () => {
    const request: SyncAttendanceRequest = {
      employeeId,
      startDate,
      endDate,
    };

    syncAndCalculate(request);
  };

  return (
    <>
      <Button
        onClick={handleClick}
        disabled={isLoading}
        variant={variant}
        size={size}
      >
        {isLoading ? 'Syncing...' : 'Sync & Calculate'}
      </Button>

      <SyncProgressModal
        isOpen={isModalOpen}
        isLoading={isLoading}
        isSuccess={isSuccess}
        isError={isError}
        error={error}
        onClose={closeModal}
      />
    </>
  );
}

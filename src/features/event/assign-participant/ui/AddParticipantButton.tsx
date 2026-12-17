/**
 * Feature: Assign Participant - Add Participant Button
 */

'use client';

import { useState } from 'react';
import { Button } from '@/shared/ui/button';
import { UserPlus } from 'lucide-react';
import { AssignParticipantDialog } from './AssignParticipantDialog';
import { useAssignParticipant } from '../model';

export interface AddParticipantButtonProps {
  eventId: string;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
  variant?: 'default' | 'outline';
  size?: 'default' | 'sm' | 'lg';
  className?: string;
}

export function AddParticipantButton({
  eventId,
  onSuccess,
  onError,
  variant = 'default',
  size = 'default',
  className,
}: AddParticipantButtonProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const {
    addParticipant,
    isLoading,
    employees,
    isLoadingEmployees,
  } = useAssignParticipant({
    eventId,
    onSuccess: () => {
      setIsDialogOpen(false);
      onSuccess?.();
    },
    onError,
  });

  const handleAssign = async (employeeId: string) => {
    await addParticipant(employeeId);
  };

  return (
    <>
      <Button
        onClick={() => setIsDialogOpen(true)}
        variant={variant}
        size={size}
        className={className}
      >
        <UserPlus className="h-4 w-4 mr-2" />
        Add
      </Button>

      <AssignParticipantDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        employees={employees}
        isLoadingEmployees={isLoadingEmployees}
        onAssign={handleAssign}
        isAssigning={isLoading}
      />
    </>
  );
}

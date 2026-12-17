/**
 * Feature: Assign Team Member - Add Team Member Button
 */

'use client';

import { useState } from 'react';
import { Button } from '@/shared/ui/button';
import { UserPlus } from 'lucide-react';
import { AssignTeamMemberDialog } from './AssignTeamMemberDialog';
import { useAssignTeamMember } from '../model';

export interface AddTeamMemberButtonProps {
  projectId: string;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
  variant?: 'default' | 'outline';
  size?: 'default' | 'sm' | 'lg';
  className?: string;
}

export function AddTeamMemberButton({
  projectId,
  onSuccess,
  onError,
  variant = 'default',
  size = 'default',
  className,
}: AddTeamMemberButtonProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const {
    addTeamMember,
    isLoading,
    employees,
    isLoadingEmployees,
  } = useAssignTeamMember({
    projectId,
    onSuccess: () => {
      setIsDialogOpen(false);
      onSuccess?.();
    },
    onError,
  });

  const handleAssign = async (employeeId: string, role: string) => {
    await addTeamMember(employeeId, role);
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
        Add Member
      </Button>

      <AssignTeamMemberDialog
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

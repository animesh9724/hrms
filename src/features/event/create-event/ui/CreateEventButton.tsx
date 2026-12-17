/**
 * Feature: Create Event - Button Component
 */

'use client';

import { useState } from 'react';
import { Button } from '@/shared/ui/button';
import { Plus } from 'lucide-react';
import { CreateEventDialog } from './CreateEventDialog';

export interface CreateEventButtonProps {
  employeeRole: string;
  employeeOrgUnitId: string;
  onSuccess?: () => void;
  variant?: 'default' | 'outline';
  size?: 'default' | 'sm' | 'lg';
}

export function CreateEventButton({
  employeeRole,
  employeeOrgUnitId,
  onSuccess,
  variant = 'default',
  size = 'default',
}: CreateEventButtonProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSuccess = () => {
    setIsDialogOpen(false);
    onSuccess?.();
  };

  return (
    <>
      <Button onClick={() => setIsDialogOpen(true)} variant={variant} size={size}>
        <Plus className="mr-2 h-4 w-4" />
        Create Event
      </Button>

      <CreateEventDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        userRole={employeeRole as 'HR' | 'ADMIN' | 'EMPLOYEE'}
        userDepartment={employeeOrgUnitId}
        onSuccess={handleSuccess}
      />
    </>
  );
}

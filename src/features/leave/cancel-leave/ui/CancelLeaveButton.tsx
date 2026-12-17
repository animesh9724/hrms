/**
 * Feature: Cancel Leave - Cancel Leave Button Component
 * Button to cancel a leave request
 */

'use client';

import { useState } from 'react';
import { Button } from '@/shared/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/dialog';
import { useCancelLeave, useCanCancelLeave } from '../model/hooks';
import type { Leave } from '@/entities/leave';

interface CancelLeaveButtonProps {
  leave: Leave;
  variant?: 'default' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'default' | 'lg';
  className?: string;
}

export const CancelLeaveButton = ({
  leave,
  variant = 'outline',
  size = 'default',
  className,
}: CancelLeaveButtonProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { handleCancel, isCanceling, cancelError, isSuccess } = useCancelLeave();
  const canCancel = useCanCancelLeave(leave);

  const onCancel = async () => {
    await handleCancel(leave.id, leave.employeeId);
    if (isSuccess) {
      setIsOpen(false);
    }
  };

  if (!canCancel) {
    return null;
  }

  return (
    <>
      <Button
        variant={variant}
        size={size}
        className={className}
        onClick={() => setIsOpen(true)}
      >
        Cancel Leave
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cancel Leave Request</DialogTitle>
            <DialogDescription>
              Are you sure you want to cancel this leave request? This action cannot be
              undone.
            </DialogDescription>
          </DialogHeader>

          {cancelError && (
            <div className="p-3 bg-destructive/10 border border-destructive/50 rounded-md">
              <p className="text-sm text-destructive">
                {cancelError instanceof Error
                  ? cancelError.message
                  : 'Failed to cancel leave'}
              </p>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsOpen(false)} disabled={isCanceling}>
              Go Back
            </Button>
            <Button variant="destructive" onClick={onCancel} disabled={isCanceling}>
              {isCanceling ? 'Canceling...' : 'Yes, Cancel Leave'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

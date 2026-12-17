/**
 * Feature: Update Event - Dialog Component
 */

'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/dialog';

export interface UpdateEventDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function UpdateEventDialog({
  isOpen,
  onOpenChange,
}: UpdateEventDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Update Event</DialogTitle>
          <DialogDescription>
            Make changes to the event details. Note: Event scope cannot be
            changed after creation.
          </DialogDescription>
        </DialogHeader>
        {/* <UpdateEventForm
          event={event}
          onSubmit={onSubmit}
          onCancel={handleClose}
          isLoading={isLoading}
        /> */}
        <div className="p-4 text-center text-muted-foreground">
          Update Event Form - Coming Soon
        </div>
      </DialogContent>
    </Dialog>
  );
}

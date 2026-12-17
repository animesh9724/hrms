/**
 * Feature: View Event Details - Event Actions Component
 */

'use client';

import { UpdateEventButton, UpdateEventDialog, useUpdateEvent } from '@/features/event/update-event';
import { CancelEventButton, useCancelEvent } from '@/features/event/cancel-event';
import { DeleteEventButton, useDeleteEvent } from '@/features/event/delete-event';
import type { Event, EventPermissions } from '@/entities/event';
import { EmployeeRole } from '@/entities/employee';

export interface EventActionsProps {
  event: Event;
  permissions: EventPermissions;
  employeeId: string;
  employeeRole: EmployeeRole;
  employeeOrgUnitId: string ;
  onUpdate?: () => void;
  onCancel?: () => void;
  onDelete?: () => void;
}

export function EventActions({
  event,
  permissions,
  employeeId,
  employeeRole,
  employeeOrgUnitId,
  onUpdate,
  onCancel,
  onDelete,
}: EventActionsProps) {
  const updateEvent = useUpdateEvent({
    event,
    employeeId,
    employeeRole,
    employeeOrgUnitId,
    onSuccess: onUpdate,
  });

  const cancelEvent = useCancelEvent({
    event,
    employeeId,
    employeeRole,
    employeeOrgUnitId,
    onSuccess: onCancel,
  });

  const deleteEvent = useDeleteEvent({
    event,
    employeeId,
    employeeRole,
    onSuccess: onDelete,
  });

  if (!permissions.canEdit && !permissions.canCancel && !permissions.canDelete) {
    return null;
  }

  return (
    <div className="flex items-center gap-2">
      {permissions.canEdit && (
        <>
          <UpdateEventButton
            onClick={updateEvent.openDialog}
            disabled={updateEvent.isLoading}
          />
          {updateEvent.isDialogOpen && (
            <updateEvent.UpdateEventDialog
              event={event}
              isOpen={updateEvent.isDialogOpen}
              onOpenChange={updateEvent.closeDialog}
              onSubmit={updateEvent.updateEvent}
              isLoading={updateEvent.isLoading}
            />
          )}
        </>
      )}

      {permissions.canCancel && (
        <>
          <CancelEventButton
            onClick={cancelEvent.openDialog}
            disabled={cancelEvent.isLoading}
          />
          {cancelEvent.isDialogOpen && (
            <cancelEvent.CancelEventDialog
              event={event}
              isOpen={cancelEvent.isDialogOpen}
              onOpenChange={cancelEvent.closeDialog}
              onSubmit={cancelEvent.cancelEvent}
              isLoading={cancelEvent.isLoading}
            />
          )}
        </>
      )}

      {permissions.canDelete && (
        <>
          <DeleteEventButton
            onClick={deleteEvent.openDialog}
            disabled={deleteEvent.isLoading}
          />
          {deleteEvent.isDialogOpen && (
            <deleteEvent.DeleteConfirmDialog
              event={event}
              isOpen={deleteEvent.isDialogOpen}
              onOpenChange={deleteEvent.closeDialog}
              onConfirm={deleteEvent.deleteEvent}
              isLoading={deleteEvent.isLoading}
            />
          )}
        </>
      )}
    </div>
  );
}

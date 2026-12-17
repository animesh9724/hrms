/**
 * Feature: View Event Details - Event Details Dialog Component
 */

'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/dialog';
import { EventDetailsCard } from './EventDetailsCard';
import { EventActions } from './EventActions';
import type { Event, EventPermissions, EmployeeRole } from '@/entities/event';
import { Loader2 } from 'lucide-react';

export interface EventDetailsDialogProps {
  event: Event | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  isLoading?: boolean;
  permissions?: EventPermissions;
  employeeId?: string;
  employeeRole?: EmployeeRole;
  employeeOrgUnitId?: string | null;
  onUpdate?: () => void;
  onCancel?: () => void;
  onDelete?: () => void;
}

export function EventDetailsDialog({
  event,
  isOpen,
  onOpenChange,
  isLoading = false,
  permissions,
  employeeId,
  employeeRole,
  employeeOrgUnitId,
  onUpdate,
  onCancel,
  onDelete,
}: EventDetailsDialogProps) {
  if (isLoading) {
    return (
      <Dialog open={isOpen} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  if (!event) {
    return null;
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="sr-only">Event Details</DialogTitle>
        </DialogHeader>

        <EventDetailsCard event={event} />

        {permissions && employeeId && employeeRole && (
          <div className="pt-4 border-t">
            <EventActions
              event={event}
              permissions={permissions}
              employeeId={employeeId}
              employeeRole={employeeRole}
              employeeOrgUnitId={employeeOrgUnitId || null}
              onUpdate={onUpdate}
              onCancel={onCancel}
              onDelete={onDelete}
            />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

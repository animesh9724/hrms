/**
 * Feature: Sync and Calculate Attendance - Progress Modal
 */

'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/dialog';
import { Alert, AlertDescription } from '@/shared/ui/alert';
import { Loader2, CheckCircle2, XCircle } from 'lucide-react';

export interface SyncProgressModalProps {
  isOpen: boolean;
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
  error: Error | null;
  onClose: () => void;
}

export function SyncProgressModal({
  isOpen,
  isLoading,
  isSuccess,
  isError,
  error,
  onClose,
}: SyncProgressModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Sync Attendance</DialogTitle>
          <DialogDescription>
            Synchronizing attendance data from external system...
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {isLoading && (
            <div className="flex items-center gap-3 text-sm">
              <Loader2 className="h-5 w-5 animate-spin text-primary" />
              <span>Fetching attendance data from physical devices...</span>
            </div>
          )}

          {isLoading && (
            <div className="flex items-center gap-3 text-sm">
              <Loader2 className="h-5 w-5 animate-spin text-primary" />
              <span>Calculating working hours and flex balance...</span>
            </div>
          )}

          {isSuccess && (
            <Alert className="border-primary">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              <AlertDescription>
                Attendance data synced and calculated successfully!
              </AlertDescription>
            </Alert>
          )}

          {isError && (
            <Alert variant="destructive">
              <XCircle className="h-4 w-4" />
              <AlertDescription>
                {error?.message || 'Failed to sync attendance data'}
              </AlertDescription>
            </Alert>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

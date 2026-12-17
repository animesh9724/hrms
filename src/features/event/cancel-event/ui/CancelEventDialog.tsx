/**
 * Feature: Cancel Event - Dialog Component
 */

'use client';

import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  cancelEventRequestSchema,
  CANCELLATION_REASON_MIN_LENGTH,
  CANCELLATION_REASON_MAX_LENGTH,
} from '@/entities/event';
import type { CancelEventRequest, Event } from '@/entities/event';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/shared/ui/dialog';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/shared/ui/field';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from '@/shared/ui/input-group';
import { Button } from '@/shared/ui/button';
import { AlertTriangle } from 'lucide-react';

export interface CancelEventDialogProps {
  event: Event;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: CancelEventRequest) => Promise<void>;
  isLoading: boolean;
}

export function CancelEventDialog({
  event,
  isOpen,
  onOpenChange,
  onSubmit,
  isLoading,
}: CancelEventDialogProps) {
  const form = useForm<CancelEventRequest>({
    resolver: zodResolver(cancelEventRequestSchema),
    defaultValues: {
      reason: '',
    },
  });

  const handleClose = () => {
    if (!isLoading) {
      form.reset();
      onOpenChange(false);
    }
  };

  const handleSubmit = form.handleSubmit(async (data) => {
    await onSubmit(data);
    form.reset();
  });

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            Cancel Event
          </DialogTitle>
          <DialogDescription>
            Are you sure you want to cancel <strong>{event.title}</strong>? All
            attendees will be notified about the cancellation.
          </DialogDescription>
        </DialogHeader>

        <form id="cancel-event-form" onSubmit={handleSubmit}>
          <FieldGroup>
            <Controller
              name="reason"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="cancellation-reason">
                    Cancellation Reason *
                  </FieldLabel>
                  <InputGroup>
                    <InputGroupTextarea
                      {...field}
                      id="cancellation-reason"
                      placeholder="Please provide a reason for cancellation..."
                      rows={4}
                      className="min-h-24 resize-none"
                      aria-invalid={fieldState.invalid}
                      disabled={isLoading}
                    />
                    <InputGroupAddon align="block-end">
                      <InputGroupText className="tabular-nums text-xs">
                        {field.value.length}/{CANCELLATION_REASON_MAX_LENGTH} characters
                      </InputGroupText>
                    </InputGroupAddon>
                  </InputGroup>
                  <FieldDescription>
                    Minimum {CANCELLATION_REASON_MIN_LENGTH} characters,
                    maximum {CANCELLATION_REASON_MAX_LENGTH} characters
                  </FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </form>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            disabled={isLoading}
          >
            Keep Event
          </Button>
          <Button
            type="submit"
            form="cancel-event-form"
            variant="destructive"
            disabled={isLoading}
          >
            {isLoading ? 'Cancelling...' : 'Cancel Event'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
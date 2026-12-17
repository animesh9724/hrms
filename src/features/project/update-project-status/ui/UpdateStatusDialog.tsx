/**
 * Feature: Update Project Status - Update Status Dialog
 * Dialog for changing project status with reason
 */

'use client';

import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  updateProjectStatusSchema,
  type UpdateProjectStatusInput,
} from '@/entities/project/model/schemas';
import { ProjectStatus, PROJECT_STATUS_LABELS } from '@/entities/project';
import { Button } from '@/shared/ui/button';
import { Textarea } from '@/shared/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/dialog';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/shared/ui/field';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select';
import { Loader2 } from 'lucide-react';

interface UpdateStatusDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentStatus: ProjectStatus;
  onUpdate: (data: UpdateProjectStatusInput) => Promise<void>;
}

export const UpdateStatusDialog = ({
  open,
  onOpenChange,
  currentStatus,
  onUpdate,
}: UpdateStatusDialogProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<UpdateProjectStatusInput>({
    resolver: zodResolver(updateProjectStatusSchema),
    defaultValues: {
      status: currentStatus,
      reason: '',
    },
  });

  const handleSubmit = async (data: UpdateProjectStatusInput) => {
    try {
      setIsSubmitting(true);
      await onUpdate(data);
      onOpenChange(false);
      form.reset();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Update Project Status</DialogTitle>
          <DialogDescription>
            Change the project status and provide a reason for the change.
          </DialogDescription>
        </DialogHeader>

        <form id="update-status-form" onSubmit={form.handleSubmit(handleSubmit)}>
          <FieldGroup>
            {/* Status Selection */}
            <Controller
              name="status"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="project-status">New Status *</FieldLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger id="project-status" aria-invalid={fieldState.invalid}>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.values(ProjectStatus).map((status) => (
                        <SelectItem key={status} value={status}>
                          {PROJECT_STATUS_LABELS[status]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Reason */}
            <Controller
              name="reason"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="status-reason">Reason</FieldLabel>
                  <Textarea
                    {...field}
                    id="status-reason"
                    placeholder="Explain why the status is changing..."
                    className="min-h-[100px]"
                    disabled={isSubmitting}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          {/* Actions */}
          <div className="flex justify-end gap-2 pt-4 mt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" form="update-status-form" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              Update Status
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

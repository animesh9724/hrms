'use client';

import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/dialog';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Textarea } from '@/shared/ui/textarea';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/shared/ui/field';
import { Loader2 } from 'lucide-react';
import type { ProjectMilestone, SaveProjectMilestoneInput } from '../model/types';

const milestoneSchema = z.object({
  name: z.string().min(1, 'Milestone name is required').max(120),
  description: z.string().max(500, 'Description cannot exceed 500 characters').optional(),
  owner: z.string().min(1, 'Owner is required').max(100),
  startDate: z.string().min(1, 'Start date is required'),
  dueDate: z.string().min(1, 'Due date is required'),
});

type MilestoneFormData = z.infer<typeof milestoneSchema>;

interface MilestoneDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  milestone?: ProjectMilestone;
  onSave: (data: SaveProjectMilestoneInput) => Promise<void> | void;
}

function toDateInputValue(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().slice(0, 10);
}

function toDisplayDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function MilestoneDialog({ open, onOpenChange, milestone, onSave }: MilestoneDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isEditing = Boolean(milestone);

  const form = useForm<MilestoneFormData>({
    resolver: zodResolver(milestoneSchema),
    defaultValues: {
      name: '',
      description: '',
      owner: '',
      startDate: '',
      dueDate: '',
    },
  });

  useEffect(() => {
    if (!open) return;

    form.reset(milestone ? {
      name: milestone.name,
      description: milestone.description ?? '',
      owner: milestone.owner,
      startDate: toDateInputValue(milestone.startDate),
      dueDate: toDateInputValue(milestone.dueDate),
    } : {
      name: '',
      description: '',
      owner: '',
      startDate: '',
      dueDate: '',
    });
  }, [form, milestone, open]);

  const handleSubmit = async (data: MilestoneFormData) => {
    try {
      setIsSubmitting(true);
      await onSave({
        name: data.name,
        description: data.description?.trim() || undefined,
        owner: data.owner,
        startDate: toDisplayDate(data.startDate),
        dueDate: toDisplayDate(data.dueDate),
        progress: milestone?.progress ?? 0,
        status: milestone?.status ?? 'Not started',
        notes: milestone?.notes ?? [],
      });
      onOpenChange(false);
      form.reset();
    } catch (error) {
      console.error('Failed to save milestone:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      form.reset();
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Edit' : 'Add'} Milestone</DialogTitle>
          <DialogDescription>
            Capture the high-level date, status, and progress for this project milestone.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <FieldGroup>
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="milestone-name">
                    Milestone <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Input
                    {...field}
                    id="milestone-name"
                    placeholder="e.g., Production launch"
                    disabled={isSubmitting}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
                </Field>
              )}
            />

            <Controller
              name="description"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="milestone-description">
                    Description
                  </FieldLabel>
                  <Textarea
                    {...field}
                    id="milestone-description"
                    placeholder="Short summary of what this milestone represents"
                    rows={3}
                    disabled={isSubmitting}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
                </Field>
              )}
            />

            <Controller
              name="owner"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="milestone-owner">
                    Owner <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Input
                    {...field}
                    id="milestone-owner"
                    placeholder="Milestone owner"
                    disabled={isSubmitting}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
                </Field>
              )}
            />

            <Controller
              name="startDate"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="milestone-start-date">
                    Start date <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Input
                    {...field}
                    id="milestone-start-date"
                    type="date"
                    disabled={isSubmitting}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
                </Field>
              )}
            />

            <Controller
              name="dueDate"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="milestone-due-date">
                    Due date <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Input
                    {...field}
                    id="milestone-due-date"
                    type="date"
                    disabled={isSubmitting}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
                </Field>
              )}
            />

          </FieldGroup>

          <DialogFooter className="mt-6">
            <Button type="button" variant="outline" onClick={handleClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isEditing ? 'Update' : 'Add'} Milestone
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

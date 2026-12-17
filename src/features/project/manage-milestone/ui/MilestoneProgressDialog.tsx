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
import { Textarea } from '@/shared/ui/textarea';
import { Slider } from '@/shared/ui/slider';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/shared/ui/field';
import { Loader2 } from 'lucide-react';
import type { ProjectMilestone, ProjectMilestoneStatus, SaveProjectMilestoneProgressInput } from '../model/types';

const milestoneStatuses: ProjectMilestoneStatus[] = ['Not started', 'In progress', 'At risk', 'Completed'];

const milestoneProgressSchema = z.object({
  progress: z.coerce.number().min(0, 'Progress cannot be less than 0').max(100, 'Progress cannot exceed 100'),
  status: z.enum(milestoneStatuses),
  note: z.string().max(500, 'Note cannot exceed 500 characters').optional(),
});

type MilestoneProgressFormData = z.infer<typeof milestoneProgressSchema>;

interface MilestoneProgressDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  milestone?: ProjectMilestone;
  onSave: (data: SaveProjectMilestoneProgressInput) => Promise<void> | void;
}

export function MilestoneProgressDialog({
  open,
  onOpenChange,
  milestone,
  onSave,
}: MilestoneProgressDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<MilestoneProgressFormData>({
    resolver: zodResolver(milestoneProgressSchema),
    defaultValues: {
      progress: 0,
      status: 'Not started',
      note: '',
    },
  });

  useEffect(() => {
    if (!open) return;

    form.reset({
      progress: milestone?.progress ?? 0,
      status: milestone?.status ?? 'Not started',
      note: '',
    });
  }, [form, milestone, open]);

  const handleSubmit = async (data: MilestoneProgressFormData) => {
    if (!milestone) return;

    try {
      setIsSubmitting(true);
      const noteText = data.note?.trim();
      await onSave({
        progress: data.progress,
        status: data.status,
        notes: noteText
          ? [
              ...milestone.notes,
              { id: `note-${Date.now()}`, text: noteText, createdAt: new Date().toISOString() },
            ]
          : milestone.notes,
      });
      onOpenChange(false);
      form.reset();
    } catch (error) {
      console.error('Failed to update milestone progress:', error);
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
          <DialogTitle>Update Progress</DialogTitle>
          <DialogDescription>
            Update status, progress, and add a tracking note for {milestone?.name ?? 'this milestone'}.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <FieldGroup>
            <Controller
              name="status"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="milestone-progress-status">
                    Status <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Select value={field.value} onValueChange={field.onChange} disabled={isSubmitting}>
                    <SelectTrigger id="milestone-progress-status" aria-invalid={fieldState.invalid}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {milestoneStatuses.map((status) => (
                        <SelectItem key={status} value={status}>{status}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
                </Field>
              )}
            />

            <Controller
              name="progress"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <div className="flex items-center justify-between gap-3">
                    <FieldLabel htmlFor="milestone-progress-slider">
                      Progress <span className="text-destructive">*</span>
                    </FieldLabel>
                    <span className="text-sm font-medium text-foreground">{field.value}%</span>
                  </div>
                  <Slider
                    id="milestone-progress-slider"
                    min={0}
                    max={100}
                    step={5}
                    value={[field.value]}
                    onValueChange={(value) => field.onChange(value[0] ?? 0)}
                    disabled={isSubmitting}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
                </Field>
              )}
            />

            <Controller
              name="note"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="milestone-progress-note">
                    Progress note
                  </FieldLabel>
                  <Textarea
                    {...field}
                    id="milestone-progress-note"
                    placeholder="Add a short tracking note (optional)"
                    rows={3}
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
            <Button type="submit" disabled={isSubmitting || !milestone}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Update Progress
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

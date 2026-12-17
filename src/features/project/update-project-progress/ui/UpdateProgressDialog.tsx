/**
 * Feature: Update Project Progress - Update Progress Dialog
 * Dialog for updating project progress percentage
 */

'use client';

import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  updateProjectProgressSchema,
  type UpdateProjectProgressInput,
} from '@/entities/project/model/schemas';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Slider } from '@/shared/ui/slider';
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
import { Loader2 } from 'lucide-react';

interface UpdateProgressDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentProgress: number;
  onUpdate: (data: UpdateProgressProgressInput) => Promise<void>;
}

export const UpdateProgressDialog = ({
  open,
  onOpenChange,
  currentProgress,
  onUpdate,
}: UpdateProgressDialogProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<UpdateProjectProgressInput>({
    resolver: zodResolver(updateProjectProgressSchema),
    defaultValues: {
      progress: currentProgress,
    },
  });

  const progress = form.watch('progress');

  const handleSubmit = async (data: UpdateProjectProgressInput) => {
    try {
      setIsSubmitting(true);
      await onUpdate(data);
      onOpenChange(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Update Project Progress</DialogTitle>
          <DialogDescription>
            Adjust the completion percentage for this project.
          </DialogDescription>
        </DialogHeader>

        <form id="update-progress-form" onSubmit={form.handleSubmit(handleSubmit)}>
          <FieldGroup>
            {/* Progress Slider */}
            <Controller
              name="progress"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <div className="flex items-center justify-between mb-4">
                    <FieldLabel>Progress</FieldLabel>
                    <div className="text-2xl font-bold text-primary">
                      {progress}%
                    </div>
                  </div>
                  <Slider
                    min={0}
                    max={100}
                    step={5}
                    value={[field.value]}
                    onValueChange={(value) => field.onChange(value[0])}
                    disabled={isSubmitting}
                    className="w-full"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Manual Input */}
            <Controller
              name="progress"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="progress-manual">Or enter manually</FieldLabel>
                  <Input
                    {...field}
                    id="progress-manual"
                    type="number"
                    min={0}
                    max={100}
                    placeholder="0-100"
                    onChange={(e) => field.onChange(Number(e.target.value))}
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
            <Button type="submit" form="update-progress-form" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              Update Progress
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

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
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/shared/ui/field';
import { Loader2 } from 'lucide-react';
import type { ProjectBudgetSummary, SaveProjectBudgetInput } from '../model/types';

const budgetSchema = z.object({
  approvedBudget: z.coerce.number().min(0, 'Approved budget cannot be negative'),
  actualSpend: z.coerce.number().min(0, 'Actual spend cannot be negative'),
  forecastVariance: z.coerce.number(),
});

type BudgetFormData = z.infer<typeof budgetSchema>;

interface BudgetDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  budget: ProjectBudgetSummary;
  onSave: (data: SaveProjectBudgetInput) => Promise<void> | void;
}

export function BudgetDialog({ open, onOpenChange, budget, onSave }: BudgetDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<BudgetFormData>({
    resolver: zodResolver(budgetSchema),
    defaultValues: budget,
  });

  useEffect(() => {
    if (!open) return;
    form.reset(budget);
  }, [budget, form, open]);

  const handleSubmit = async (data: BudgetFormData) => {
    try {
      setIsSubmitting(true);
      await onSave(data);
      onOpenChange(false);
      form.reset();
    } catch (error) {
      console.error('Failed to update budget:', error);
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
          <DialogTitle>Update Budget</DialogTitle>
          <DialogDescription>
            Update the high-level budget numbers used for project health tracking.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <FieldGroup>
            <Controller
              name="approvedBudget"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="approved-budget">
                    Approved budget <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Input
                    {...field}
                    id="approved-budget"
                    type="number"
                    min={0}
                    disabled={isSubmitting}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
                </Field>
              )}
            />

            <Controller
              name="actualSpend"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="actual-spend">
                    Actual spend <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Input
                    {...field}
                    id="actual-spend"
                    type="number"
                    min={0}
                    disabled={isSubmitting}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
                </Field>
              )}
            />

            <Controller
              name="forecastVariance"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="forecast-variance">
                    Forecast variance <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Input
                    {...field}
                    id="forecast-variance"
                    type="number"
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
              Update Budget
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

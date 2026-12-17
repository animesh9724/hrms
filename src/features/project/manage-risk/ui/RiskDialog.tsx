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
import type { ProjectRisk, ProjectRiskLevel, ProjectRiskStatus, SaveProjectRiskInput } from '../model/types';
import type { ProjectMilestone } from '@/features/project/manage-milestone';

const riskLevels: ProjectRiskLevel[] = ['Low', 'Medium', 'High', 'Critical'];
const riskStatuses: ProjectRiskStatus[] = ['Open', 'Mitigating', 'Monitoring', 'Resolved'];

const riskSchema = z.object({
  title: z.string().min(1, 'Risk title is required').max(160),
  description: z.string().max(500, 'Description cannot exceed 500 characters').optional(),
  milestoneId: z.string().optional(),
  level: z.enum(riskLevels),
  owner: z.string().min(1, 'Owner is required').max(100),
  status: z.enum(riskStatuses),
  note: z.string().max(500, 'Note cannot exceed 500 characters').optional(),
});

type RiskFormData = z.infer<typeof riskSchema>;

interface RiskDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  risk?: ProjectRisk;
  milestones?: ProjectMilestone[];
  onSave: (data: SaveProjectRiskInput) => Promise<void> | void;
}

export function RiskDialog({ open, onOpenChange, risk, milestones = [], onSave }: RiskDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isEditing = Boolean(risk);

  const form = useForm<RiskFormData>({
    resolver: zodResolver(riskSchema),
    defaultValues: {
      title: '',
      description: '',
      milestoneId: 'none',
      level: 'Medium',
      owner: '',
      status: 'Open',
      note: '',
    },
  });

  useEffect(() => {
    if (!open) return;

    form.reset(risk ? {
      title: risk.title,
      description: risk.description ?? '',
      milestoneId: risk.milestoneId ?? 'none',
      level: risk.level,
      owner: risk.owner,
      status: risk.status,
      note: '',
    } : {
      title: '',
      description: '',
      milestoneId: 'none',
      level: 'Medium',
      owner: '',
      status: 'Open',
      note: '',
    });
  }, [form, open, risk]);

  const handleSubmit = async (data: RiskFormData) => {
    try {
      setIsSubmitting(true);
      const noteText = data.note?.trim();
      await onSave({
        title: data.title,
        description: data.description?.trim() || undefined,
        milestoneId: data.milestoneId === 'none' ? undefined : data.milestoneId,
        level: data.level,
        owner: data.owner,
        status: data.status,
        notes: noteText
          ? [
              ...(risk?.notes ?? []),
              { id: `note-${Date.now()}`, text: noteText, createdAt: new Date().toISOString() },
            ]
          : risk?.notes ?? [],
      });
      onOpenChange(false);
      form.reset();
    } catch (error) {
      console.error('Failed to save risk:', error);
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
          <DialogTitle>{isEditing ? 'Edit' : 'Log'} Risk</DialogTitle>
          <DialogDescription>
            Capture a high-level project risk so leadership can see what needs attention.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <FieldGroup>
            <Controller
              name="title"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="risk-title">
                    Risk <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Input
                    {...field}
                    id="risk-title"
                    placeholder="e.g., API integration timeline"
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
                  <FieldLabel htmlFor="risk-description">
                    Description
                  </FieldLabel>
                  <Textarea
                    {...field}
                    id="risk-description"
                    placeholder="Short summary of the risk and its impact"
                    rows={3}
                    disabled={isSubmitting}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
                </Field>
              )}
            />

            <Controller
              name="milestoneId"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="risk-milestone">
                    Related milestone
                  </FieldLabel>
                  <Select value={field.value || 'none'} onValueChange={field.onChange} disabled={isSubmitting}>
                    <SelectTrigger id="risk-milestone" aria-invalid={fieldState.invalid}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">No milestone</SelectItem>
                      {milestones.map((milestone) => (
                        <SelectItem key={milestone.id} value={milestone.id}>{milestone.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
                </Field>
              )}
            />

            <Controller
              name="owner"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="risk-owner">
                    Owner <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Input
                    {...field}
                    id="risk-owner"
                    placeholder="Risk owner"
                    disabled={isSubmitting}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
                </Field>
              )}
            />

            <Controller
              name="level"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="risk-level">
                    Level <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Select value={field.value} onValueChange={field.onChange} disabled={isSubmitting}>
                    <SelectTrigger id="risk-level" aria-invalid={fieldState.invalid}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {riskLevels.map((level) => (
                        <SelectItem key={level} value={level}>{level}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
                </Field>
              )}
            />

            <Controller
              name="status"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="risk-status">
                    Status <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Select value={field.value} onValueChange={field.onChange} disabled={isSubmitting}>
                    <SelectTrigger id="risk-status" aria-invalid={fieldState.invalid}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {riskStatuses.map((status) => (
                        <SelectItem key={status} value={status}>{status}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
                </Field>
              )}
            />

            <Controller
              name="note"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="risk-note">
                    Tracking note
                  </FieldLabel>
                  <Textarea
                    {...field}
                    id="risk-note"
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
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isEditing ? 'Update' : 'Log'} Risk
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

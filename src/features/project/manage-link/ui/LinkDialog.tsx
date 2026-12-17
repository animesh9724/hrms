/**
 * Feature: Manage Project Link - Add/Edit External Link Dialog
 */

'use client';

import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ProjectExternalLink, ExternalLinkType } from '@/entities/project/model/types';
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

const linkSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100),
  url: z.string().url('Please enter a valid URL'),
  type: z.nativeEnum(ExternalLinkType),
  description: z.string().max(500).optional(),
});

type LinkFormData = z.infer<typeof linkSchema>;

interface LinkDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  link?: ProjectExternalLink;
  onSave: (data: Omit<ProjectExternalLink, 'id'>) => Promise<void>;
}

const LINK_TYPE_LABELS: Record<ExternalLinkType, string> = {
  [ExternalLinkType.REPOSITORY]: 'Repository (GitHub, GitLab)',
  [ExternalLinkType.ISSUE_TRACKER]: 'Issue Tracker (Jira, Linear)',
  [ExternalLinkType.DOCUMENTATION]: 'Documentation (Confluence, Notion)',
  [ExternalLinkType.COMMUNICATION]: 'Communication (Slack, Teams)',
  [ExternalLinkType.DESIGN]: 'Design (Figma, Sketch)',
  [ExternalLinkType.DEPLOYMENT]: 'Deployment (Vercel, AWS)',
  [ExternalLinkType.MONITORING]: 'Monitoring (DataDog, New Relic)',
  [ExternalLinkType.OTHER]: 'Other',
};

export function LinkDialog({
  open,
  onOpenChange,
  link,
  onSave,
}: LinkDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isEditing = !!link;

  const form = useForm<LinkFormData>({
    resolver: zodResolver(linkSchema),
    defaultValues: link ? {
      title: link.title,
      url: link.url,
      type: link.type,
      description: link.description || '',
    } : {
      title: '',
      url: '',
      type: ExternalLinkType.OTHER,
      description: '',
    },
  });

  const handleSubmit = async (data: LinkFormData) => {
    try {
      setIsSubmitting(true);
      await onSave(data);
      onOpenChange(false);
      form.reset();
    } catch (error) {
      console.error('Failed to save link:', error);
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
          <DialogTitle>{isEditing ? 'Edit' : 'Add'} External Link</DialogTitle>
          <DialogDescription>
            {isEditing ? 'Update external link details' : 'Add a link to external tools or services'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <FieldGroup>
            {/* Title */}
            <Controller
              name="title"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="link-title">
                    Title <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Input
                    {...field}
                    id="link-title"
                    placeholder="e.g., GitHub Repository"
                    disabled={isSubmitting}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.error && (
                    <FieldError>{fieldState.error.message}</FieldError>
                  )}
                </Field>
              )}
            />

            {/* URL */}
            <Controller
              name="url"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="link-url">
                    URL <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Input
                    {...field}
                    id="link-url"
                    type="url"
                    placeholder="https://example.com"
                    disabled={isSubmitting}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.error && (
                    <FieldError>{fieldState.error.message}</FieldError>
                  )}
                </Field>
              )}
            />

            {/* Type */}
            <Controller
              name="type"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="link-type">
                    Type <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger id="link-type" aria-invalid={fieldState.invalid}>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(LINK_TYPE_LABELS).map(([value, label]) => (
                        <SelectItem key={value} value={value}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {fieldState.error && (
                    <FieldError>{fieldState.error.message}</FieldError>
                  )}
                </Field>
              )}
            />

            {/* Description */}
            <Controller
              name="description"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="link-description">
                    Description
                  </FieldLabel>
                  <Textarea
                    {...field}
                    id="link-description"
                    placeholder="Enter description (optional)"
                    rows={3}
                    disabled={isSubmitting}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.error && (
                    <FieldError>{fieldState.error.message}</FieldError>
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          <DialogFooter className="mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isEditing ? 'Update' : 'Add'} Link
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

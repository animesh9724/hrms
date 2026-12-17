/**
 * Feature: Manage Event Link - Add/Edit External Link Dialog
 */

'use client';

import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { EventExternalLink, EventExternalLinkType } from '@/entities/event/model/types';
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
import { Loader2, ExternalLink } from 'lucide-react';

const linkSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100),
  url: z.string().url('Please enter a valid URL'),
  type: z.nativeEnum(EventExternalLinkType),
  description: z.string().max(500).optional(),
});

type LinkFormData = z.infer<typeof linkSchema>;

interface LinkDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  link?: EventExternalLink;
  onSave: (data: Omit<EventExternalLink, 'id'>) => Promise<void>;
}

const LINK_TYPE_LABELS: Record<EventExternalLinkType, string> = {
  [EventExternalLinkType.MEETING]: 'Meeting Link',
  [EventExternalLinkType.REGISTRATION]: 'Registration',
  [EventExternalLinkType.DOCUMENTATION]: 'Documentation',
  [EventExternalLinkType.COMMUNICATION]: 'Communication',
  [EventExternalLinkType.LIVESTREAM]: 'Livestream',
  [EventExternalLinkType.SOCIAL]: 'Social Media',
  [EventExternalLinkType.OTHER]: 'Other',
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
    defaultValues: {
      title: '',
      url: '',
      type: EventExternalLinkType.MEETING,
      description: '',
    },
  });

  // Reset form when link changes
  useEffect(() => {
    if (link) {
      form.reset({
        title: link.title,
        url: link.url,
        type: link.type,
        description: link.description || '',
      });
    } else {
      form.reset({
        title: '',
        url: '',
        type: EventExternalLinkType.MEETING,
        description: '',
      });
    }
  }, [link, form]);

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
      onOpenChange(false);
      form.reset();
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? 'Edit Link' : 'Add External Link'}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? 'Update the external link details below.'
              : 'Add an external link related to this event.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
          {/* Title */}
          <FieldGroup>
            <FieldLabel htmlFor="title">
              Title
            </FieldLabel>
            <Controller
              name="title"
              control={form.control}
              render={({ field }) => (
                <Field>
                  <Input
                    id="title"
                    placeholder="e.g., Zoom Meeting Link"
                    {...field}
                  />
                  <FieldError>{form.formState.errors.title?.message}</FieldError>
                </Field>
              )}
            />
          </FieldGroup>

          {/* URL */}
          <FieldGroup>
            <FieldLabel htmlFor="url">
              URL
            </FieldLabel>
            <Controller
              name="url"
              control={form.control}
              render={({ field }) => (
                <Field>
                  <div className="flex gap-2">
                    <Input
                      id="url"
                      type="url"
                      placeholder="https://example.com"
                      {...field}
                      className="flex-1"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => field.value && window.open(field.value, '_blank')}
                      disabled={!field.value}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                  <FieldError>{form.formState.errors.url?.message}</FieldError>
                </Field>
              )}
            />
          </FieldGroup>

          {/* Type */}
          <FieldGroup>
            <FieldLabel htmlFor="type">
              Type
            </FieldLabel>
            <Controller
              name="type"
              control={form.control}
              render={({ field }) => (
                <Field>
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger id="type">
                      <SelectValue placeholder="Select link type" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(LINK_TYPE_LABELS).map(([value, label]) => (
                        <SelectItem key={value} value={value}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FieldError>{form.formState.errors.type?.message}</FieldError>
                </Field>
              )}
            />
          </FieldGroup>

          {/* Description */}
          <FieldGroup>
            <FieldLabel htmlFor="description">Description</FieldLabel>
            <Controller
              name="description"
              control={form.control}
              render={({ field }) => (
                <Field>
                  <Textarea
                    id="description"
                    placeholder="Optional description..."
                    rows={3}
                    {...field}
                  />
                  <FieldError>
                    {form.formState.errors.description?.message}
                  </FieldError>
                </Field>
              )}
            />
          </FieldGroup>

          <DialogFooter>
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

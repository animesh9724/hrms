/**
 * Feature: Manage Event Resource - Add/Edit Resource Dialog
 */

'use client';

import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { EventResource, EventResourceType } from '@/entities/event/model/types';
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
import { Loader2, Upload } from 'lucide-react';

const resourceSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  description: z.string().max(500).optional(),
  type: z.nativeEnum(EventResourceType),
  url: z.string().min(1, 'URL or file is required'),
  size: z.number().optional(),
});

type ResourceFormData = z.infer<typeof resourceSchema>;

interface ResourceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  resource?: EventResource;
  onSave: (data: Omit<EventResource, 'id' | 'uploadedAt' | 'uploadedBy' | 'uploadedById'>) => Promise<void>;
}

const RESOURCE_TYPE_LABELS: Record<EventResourceType, string> = {
  [EventResourceType.DOCUMENT]: 'Document',
  [EventResourceType.SPREADSHEET]: 'Spreadsheet',
  [EventResourceType.PRESENTATION]: 'Presentation',
  [EventResourceType.IMAGE]: 'Image',
  [EventResourceType.VIDEO]: 'Video',
  [EventResourceType.LINK]: 'Link',
  [EventResourceType.OTHER]: 'Other',
};

export function ResourceDialog({
  open,
  onOpenChange,
  resource,
  onSave,
}: ResourceDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isEditing = !!resource;

  const form = useForm<ResourceFormData>({
    resolver: zodResolver(resourceSchema),
    defaultValues: {
      name: '',
      description: '',
      type: EventResourceType.DOCUMENT,
      url: '',
    },
  });

  // Reset form when resource changes
  useEffect(() => {
    if (resource) {
      form.reset({
        name: resource.name,
        description: resource.description || '',
        type: resource.type,
        url: resource.url,
        size: resource.size,
      });
    } else {
      form.reset({
        name: '',
        description: '',
        type: EventResourceType.DOCUMENT,
        url: '',
      });
    }
  }, [resource, form]);

  const handleSubmit = async (data: ResourceFormData) => {
    try {
      setIsSubmitting(true);
      await onSave(data);
      onOpenChange(false);
      form.reset();
    } catch (error) {
      console.error('Failed to save resource:', error);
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
            {isEditing ? 'Edit Resource' : 'Add Resource'}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? 'Update the resource details below.'
              : 'Add a new file or resource to this event.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
          {/* Name */}
          <FieldGroup>
            <FieldLabel htmlFor="name">
              Name
            </FieldLabel>
            <Controller
              name="name"
              control={form.control}
              render={({ field }) => (
                <Field>
                  <Input
                    id="name"
                    placeholder="e.g., Training Presentation"
                    {...field}
                  />
                  <FieldError>{form.formState.errors.name?.message}</FieldError>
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
                      <SelectValue placeholder="Select resource type" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(RESOURCE_TYPE_LABELS).map(([value, label]) => (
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

          {/* URL */}
          <FieldGroup>
            <FieldLabel htmlFor="url">
              File URL or Path
            </FieldLabel>
            <Controller
              name="url"
              control={form.control}
              render={({ field }) => (
                <Field>
                  <div className="flex gap-2">
                    <Input
                      id="url"
                      placeholder="https://... or /uploads/..."
                      {...field}
                      className="flex-1"
                    />
                    <Button type="button" variant="outline" size="icon">
                      <Upload className="h-4 w-4" />
                    </Button>
                  </div>
                  <FieldError>{form.formState.errors.url?.message}</FieldError>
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
              {isEditing ? 'Update' : 'Add'} Resource
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

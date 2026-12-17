/**
 * Feature: Manage Project Resource - Add/Edit Resource Dialog
 */

'use client';

import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ProjectResource, ResourceType } from '@/entities/project/model/types';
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
  type: z.nativeEnum(ResourceType),
  url: z.string().min(1, 'URL or file is required'),
  size: z.number().optional(),
});

type ResourceFormData = z.infer<typeof resourceSchema>;

interface ResourceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  resource?: ProjectResource;
  onSave: (data: Omit<ProjectResource, 'id' | 'uploadedAt' | 'uploadedBy' | 'uploadedById'>) => Promise<void>;
}

const RESOURCE_TYPE_LABELS: Record<ResourceType, string> = {
  [ResourceType.DOCUMENT]: 'Document',
  [ResourceType.SPREADSHEET]: 'Spreadsheet',
  [ResourceType.PRESENTATION]: 'Presentation',
  [ResourceType.IMAGE]: 'Image',
  [ResourceType.VIDEO]: 'Video',
  [ResourceType.LINK]: 'Link',
  [ResourceType.OTHER]: 'Other',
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
    defaultValues: resource ? {
      name: resource.name,
      description: resource.description || '',
      type: resource.type,
      url: resource.url,
      size: resource.size,
    } : {
      name: '',
      description: '',
      type: ResourceType.DOCUMENT,
      url: '',
    },
  });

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
      form.reset();
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Edit' : 'Add'} Resource</DialogTitle>
          <DialogDescription>
            {isEditing ? 'Update resource details' : 'Upload a file or add a resource link'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <FieldGroup>
            {/* Name */}
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="resource-name">
                    Name <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Input
                    {...field}
                    id="resource-name"
                    placeholder="Enter resource name"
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
                  <FieldLabel htmlFor="resource-type">
                    Type <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger id="resource-type" aria-invalid={fieldState.invalid}>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(RESOURCE_TYPE_LABELS).map(([value, label]) => (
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

            {/* URL/File */}
            <Controller
              name="url"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="resource-url">
                    File URL or Link <span className="text-destructive">*</span>
                  </FieldLabel>
                  <div className="flex gap-2">
                    <Input
                      {...field}
                      id="resource-url"
                      placeholder="Enter URL or upload file"
                      disabled={isSubmitting}
                      aria-invalid={fieldState.invalid}
                      className="flex-1"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      disabled={isSubmitting}
                      onClick={() => {
                        // TODO: Implement file upload
                        console.log('File upload clicked');
                      }}
                    >
                      <Upload className="h-4 w-4" />
                    </Button>
                  </div>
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
                  <FieldLabel htmlFor="resource-description">
                    Description
                  </FieldLabel>
                  <Textarea
                    {...field}
                    id="resource-description"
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
              {isEditing ? 'Update' : 'Add'} Resource
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

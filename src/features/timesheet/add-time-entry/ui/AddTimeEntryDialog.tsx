/**
 * Feature: Add/Edit Time Entry
 * Dialog for adding or editing time entries
 */

'use client';

import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  createTimeEntrySchema,
  type CreateTimeEntryInput,
  TimeEntry,
  TimeEntryType,
  TIME_ENTRY_TYPE_LABELS,
} from '@/entities/timesheet';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/dialog';
import { Button } from '@/shared/ui/button';
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
  FieldDescription,
} from '@/shared/ui/field';
import { Input } from '@/shared/ui/input';
import { Textarea } from '@/shared/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select';
import { Calendar } from '@/shared/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/popover';
import { Checkbox } from '@/shared/ui/checkbox';
import { CalendarIcon, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/shared/lib/utils';

interface AddTimeEntryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  timesheetId: string;
  projects: Array<{ id: string; name: string }>;
  initialDate?: string;
  initialProjectId?: string;
  entry?: TimeEntry | null;
  onSuccess?: (entry: TimeEntry) => void;
}

export function AddTimeEntryDialog({
  open,
  onOpenChange,
  timesheetId,
  projects,
  initialDate,
  initialProjectId,
  entry,
  onSuccess,
}: AddTimeEntryDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isEditMode = !!entry;

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateTimeEntryInput>({
    resolver: zodResolver(createTimeEntrySchema),
    defaultValues: {
      timesheetId,
      date: initialDate || format(new Date(), 'yyyy-MM-dd'),
      projectId: initialProjectId || '',
      taskDescription: '',
      hoursWorked: 8,
      entryType: TimeEntryType.REGULAR,
      isBillable: true,
      notes: '',
    },
  });

  // Reset form when entry changes (for edit mode)
  useEffect(() => {
    if (entry) {
      reset({
        timesheetId,
        date: entry.date,
        projectId: entry.projectId,
        taskDescription: entry.taskDescription,
        hoursWorked: entry.hoursWorked,
        entryType: entry.entryType,
        isBillable: entry.isBillable,
        notes: entry.notes || '',
      });
    } else {
      reset({
        timesheetId,
        date: initialDate || format(new Date(), 'yyyy-MM-dd'),
        projectId: initialProjectId || '',
        taskDescription: '',
        hoursWorked: 8,
        entryType: TimeEntryType.REGULAR,
        isBillable: true,
        notes: '',
      });
    }
  }, [entry, reset, timesheetId, initialDate, initialProjectId]);

  const onSubmit = async (data: CreateTimeEntryInput) => {
    setIsSubmitting(true);
    try {
      // TODO: API call to create/update time entry
      console.log('Saving time entry:', data);
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const savedEntry: TimeEntry = {
        id: entry?.id || `TE-${Date.now()}`,
        ...data,
        projectName: projects.find((p) => p.id === data.projectId)?.name,
      };

      onSuccess?.(savedEntry);
      onOpenChange(false);
    } catch (error) {
      console.error('Failed to save time entry:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {isEditMode ? 'Edit Time Entry' : 'Add Time Entry'}
          </DialogTitle>
          <DialogDescription>
            {isEditMode
              ? 'Update the time entry details below.'
              : 'Enter the time spent on a project or task.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <div className="grid grid-cols-2 gap-4">
            {/* Date */}
            <FieldGroup>
              <FieldLabel required>Date</FieldLabel>
              <Controller
                name="date"
                control={control}
                render={({ field }) => (
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          'w-full justify-start text-left font-normal',
                          !field.value && 'text-muted-foreground'
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {field.value
                          ? format(new Date(field.value), 'PPP')
                          : 'Pick a date'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={field.value ? new Date(field.value) : undefined}
                        onSelect={(date) =>
                          field.onChange(date ? format(date, 'yyyy-MM-dd') : '')
                        }
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                )}
              />
              {errors.date && <FieldError>{errors.date.message}</FieldError>}
            </FieldGroup>

            {/* Hours Worked */}
            <FieldGroup>
              <FieldLabel required>Hours Worked</FieldLabel>
              <Controller
                name="hoursWorked"
                control={control}
                render={({ field }) => (
                  <div className="relative">
                    <Clock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="number"
                      step="0.25"
                      min="0.25"
                      max="24"
                      placeholder="8.0"
                      className="pl-9"
                      {...field}
                      onChange={(e) => field.onChange(parseFloat(e.target.value))}
                    />
                  </div>
                )}
              />
              {errors.hoursWorked && (
                <FieldError>{errors.hoursWorked.message}</FieldError>
              )}
            </FieldGroup>
          </div>

          {/* Project */}
          <FieldGroup>
            <FieldLabel required>Project</FieldLabel>
            <Controller
              name="projectId"
              control={control}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select project" />
                  </SelectTrigger>
                  <SelectContent>
                    {projects.map((project) => (
                      <SelectItem key={project.id} value={project.id}>
                        {project.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.projectId && (
              <FieldError>{errors.projectId.message}</FieldError>
            )}
          </FieldGroup>

          {/* Task Description */}
          <FieldGroup>
            <FieldLabel required>Task Description</FieldLabel>
            <Controller
              name="taskDescription"
              control={control}
              render={({ field }) => (
                <Textarea
                  placeholder="Describe what you worked on..."
                  className="min-h-[60px]"
                  {...field}
                />
              )}
            />
            {errors.taskDescription && (
              <FieldError>{errors.taskDescription.message}</FieldError>
            )}
          </FieldGroup>

          <div className="grid grid-cols-2 gap-4">
            {/* Entry Type */}
            <FieldGroup>
              <FieldLabel required>Entry Type</FieldLabel>
              <Controller
                name="entryType"
                control={control}
                render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(TIME_ENTRY_TYPE_LABELS).map(
                        ([value, label]) => (
                          <SelectItem key={value} value={value}>
                            {label}
                          </SelectItem>
                        )
                      )}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.entryType && (
                <FieldError>{errors.entryType.message}</FieldError>
              )}
            </FieldGroup>

            {/* Billable */}
            <FieldGroup>
              <FieldLabel>Billable</FieldLabel>
              <Controller
                name="isBillable"
                control={control}
                render={({ field }) => (
                  <div className="flex items-center space-x-2 pt-2">
                    <Checkbox
                      id="isBillable"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                    <label
                      htmlFor="isBillable"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      This time is billable to client
                    </label>
                  </div>
                )}
              />
            </FieldGroup>
          </div>

          {/* Notes */}
          <FieldGroup>
            <FieldLabel>Notes</FieldLabel>
            <Controller
              name="notes"
              control={control}
              render={({ field }) => (
                <Textarea
                  placeholder="Additional notes (optional)..."
                  className="min-h-[50px]"
                  {...field}
                />
              )}
            />
            {errors.notes && <FieldError>{errors.notes.message}</FieldError>}
          </FieldGroup>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? isEditMode
                  ? 'Updating...'
                  : 'Adding...'
                : isEditMode
                ? 'Update Entry'
                : 'Add Entry'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

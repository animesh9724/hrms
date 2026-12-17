/**
 * Feature: Edit Event
 * Dialog for editing existing events
 */

'use client';

import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/dialog';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/shared/ui/field';
import { Input } from '@/shared/ui/input';
import { Button } from '@/shared/ui/button';
import { Textarea } from '@/shared/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select';
import { Checkbox } from '@/shared/ui/checkbox';
import { Event, EventType } from '@/entities/event/model/types';
import { Calendar } from '@/shared/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/popover';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/shared/lib/utils';

const eventFormSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  type: z.nativeEnum(EventType),
  startDate: z.date(),
  endDate: z.date(),
  startTime: z.string().optional(),
  endTime: z.string().optional(),
  isAllDay: z.boolean(),
  location: z.string().optional(),
  isVirtual: z.boolean(),
  meetingLink: z.string().url().optional().or(z.literal('')),
  participants: z.array(z.string()).optional(),
});

type EventFormValues = z.infer<typeof eventFormSchema>;

interface EditEventDialogProps {
  event: Event | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export function EditEventDialog({
  event,
  open,
  onOpenChange,
  onSuccess,
}: EditEventDialogProps) {
  const form = useForm<EventFormValues>({
    resolver: zodResolver(eventFormSchema),
    defaultValues: {
      title: '',
      description: '',
      type: EventType.MEETING,
      isAllDay: false,
      isVirtual: false,
      participants: [],
    },
  });

  const eventType = form.watch('type');
  const isAllDay = form.watch('isAllDay');
  const isVirtual = form.watch('isVirtual');

  // Show participants for certain event types
  const supportsParticipants = [
    EventType.TRAINING,
    EventType.MEETING,
    EventType.TEAM_BUILDING,
  ].includes(eventType);

  // Populate form when event changes
  useEffect(() => {
    if (event) {
      form.reset({
        title: event.title,
        description: event.description,
        type: event.type,
        startDate: new Date(event.startDate),
        endDate: new Date(event.endDate),
        startTime: event.startTime || undefined,
        endTime: event.endTime || undefined,
        isAllDay: event.isAllDay,
        location: event.location || undefined,
        isVirtual: event.isVirtual,
        meetingLink: event.meetingLink || undefined,
        participants: [],
      });
    }
  }, [event, form]);

  const onSubmit = form.handleSubmit(async (data) => {
    try {
      console.log('Update event:', { id: event?.id, ...data });
      // TODO: Replace with actual API call
      // await updateEvent(event.id, data);
      
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));
      
      onSuccess?.();
      onOpenChange(false);
    } catch (error) {
      console.error('Failed to update event:', error);
      // TODO: Show error toast
    }
  });

  if (!event) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Event</DialogTitle>
          <DialogDescription>
            Update the event details
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={onSubmit} className="space-y-4">
          <FieldGroup>
            {/* Title */}
            <Controller
              name="title"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="edit-event-title">Title *</FieldLabel>
                  <Input
                    {...field}
                    id="edit-event-title"
                    placeholder="Event title"
                    aria-invalid={fieldState.invalid}
                  />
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
                  <FieldLabel htmlFor="edit-event-description">Description *</FieldLabel>
                  <Textarea
                    {...field}
                    id="edit-event-description"
                    placeholder="Event description"
                    className="min-h-[100px]"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.error && (
                    <FieldError>{fieldState.error.message}</FieldError>
                  )}
                </Field>
              )}
            />

            {/* Event Type */}
            <Controller
              name="type"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="edit-event-type">Event Type *</FieldLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger id="edit-event-type">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={EventType.MEETING}>Meeting</SelectItem>
                      <SelectItem value={EventType.TRAINING}>Training</SelectItem>
                      <SelectItem value={EventType.TEAM_BUILDING}>
                        Team Building
                      </SelectItem>
                      <SelectItem value={EventType.TOWN_HALL}>Town Hall</SelectItem>
                      <SelectItem value={EventType.COMPANY_HOLIDAY}>
                        Company Holiday
                      </SelectItem>
                      <SelectItem value={EventType.ANNOUNCEMENT}>
                        Announcement
                      </SelectItem>
                      <SelectItem value={EventType.CELEBRATION}>
                        Celebration
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  {fieldState.error && (
                    <FieldError>{fieldState.error.message}</FieldError>
                  )}
                </Field>
              )}
            />

            {/* Date & Time */}
            <div className="grid grid-cols-2 gap-4">
              <Controller
                name="startDate"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="edit-start-date">Start Date *</FieldLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            'w-full pl-3 text-left font-normal',
                            !field.value && 'text-muted-foreground'
                          )}
                        >
                          {field.value ? (
                            format(field.value, 'PPP')
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) =>
                            date < new Date(new Date().setHours(0, 0, 0, 0))
                          }
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    {fieldState.error && (
                      <FieldError>{fieldState.error.message}</FieldError>
                    )}
                  </Field>
                )}
              />

              <Controller
                name="endDate"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="edit-end-date">End Date *</FieldLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            'w-full pl-3 text-left font-normal',
                            !field.value && 'text-muted-foreground'
                          )}
                        >
                          {field.value ? (
                            format(field.value, 'PPP')
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) =>
                            date < new Date(new Date().setHours(0, 0, 0, 0))
                          }
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    {fieldState.error && (
                      <FieldError>{fieldState.error.message}</FieldError>
                    )}
                  </Field>
                )}
              />
            </div>

            {/* All Day Checkbox */}
            <Controller
              name="isAllDay"
              control={form.control}
              render={({ field }) => (
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="edit-all-day"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                  <FieldLabel htmlFor="edit-all-day" className="font-normal cursor-pointer">
                    All Day Event
                  </FieldLabel>
                </div>
              )}
            />

            {/* Time fields - only show if not all day */}
            {!isAllDay && (
              <div className="grid grid-cols-2 gap-4">
                <Controller
                  name="startTime"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="edit-start-time">Start Time</FieldLabel>
                      <Input
                        {...field}
                        id="edit-start-time"
                        type="time"
                        aria-invalid={fieldState.invalid}
                      />
                      {fieldState.error && (
                        <FieldError>{fieldState.error.message}</FieldError>
                      )}
                    </Field>
                  )}
                />

                <Controller
                  name="endTime"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="edit-end-time">End Time</FieldLabel>
                      <Input
                        {...field}
                        id="edit-end-time"
                        type="time"
                        aria-invalid={fieldState.invalid}
                      />
                      {fieldState.error && (
                        <FieldError>{fieldState.error.message}</FieldError>
                      )}
                    </Field>
                  )}
                />
              </div>
            )}

            {/* Virtual Event Checkbox */}
            <Controller
              name="isVirtual"
              control={form.control}
              render={({ field }) => (
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="edit-virtual"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                  <FieldLabel htmlFor="edit-virtual" className="font-normal cursor-pointer">
                    Virtual Event
                  </FieldLabel>
                </div>
              )}
            />

            {/* Location or Meeting Link */}
            {isVirtual ? (
              <Controller
                name="meetingLink"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="edit-meeting-link">Meeting Link</FieldLabel>
                    <Input
                      {...field}
                      id="edit-meeting-link"
                      placeholder="https://meet.company.com/event"
                      aria-invalid={fieldState.invalid}
                    />
                    {fieldState.error && (
                      <FieldError>{fieldState.error.message}</FieldError>
                    )}
                  </Field>
                )}
              />
            ) : (
              <Controller
                name="location"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="edit-location">Location</FieldLabel>
                    <Input
                      {...field}
                      id="edit-location"
                      placeholder="Conference Room A"
                      aria-invalid={fieldState.invalid}
                    />
                    {fieldState.error && (
                      <FieldError>{fieldState.error.message}</FieldError>
                    )}
                  </Field>
                )}
              />
            )}

            {/* Participants - for certain event types */}
            {supportsParticipants && (
              <Controller
                name="participants"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="edit-participants">
                      Participants {eventType === EventType.TRAINING && '(Trainees)'}
                    </FieldLabel>
                    <Textarea
                      id="edit-participants"
                      placeholder="Enter employee IDs, one per line (e.g., EMP-001)"
                      className="min-h-[80px]"
                      value={field.value?.join('\n') || ''}
                      onChange={(e) => {
                        const lines = e.target.value
                          .split('\n')
                          .filter((line) => line.trim());
                        field.onChange(lines);
                      }}
                      aria-invalid={fieldState.invalid}
                    />
                    <FieldDescription>
                      {eventType === EventType.TRAINING 
                        ? 'Add employee IDs of team members who will attend this training'
                        : `Add specific participants for this ${eventType.toLowerCase()}`}
                    </FieldDescription>
                    {fieldState.error && (
                      <FieldError>{fieldState.error.message}</FieldError>
                    )}
                  </Field>
                )}
              />
            )}
          </FieldGroup>

          {/* Action Buttons */}
          <div className="flex justify-end gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Save Changes</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

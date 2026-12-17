/**
 * Feature: Apply WFH
 * Dialog component for applying WFH
 */

'use client';

import { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { format, differenceInDays } from 'date-fns';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/dialog';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@/shared/ui/field';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select';
import { Button } from '@/shared/ui/button';
import { Textarea } from '@/shared/ui/textarea';
import { Calendar } from '@/shared/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/shared/ui/popover';
import { Badge } from '@/shared/ui/badge';
import { Alert, AlertDescription } from '@/shared/ui/alert';
import { cn } from '@/shared/lib/utils';
import { WfhType, WfhShift, Wfh } from '@/entities/wfh/model/types';
import { applyWfhSchema, ApplyWfhFormValues } from '../model/schema';
import {
  Calendar as CalendarIcon,
  Home,
  Clock,
  AlertCircle,
} from 'lucide-react';

interface Approver {
  id: string;
  name: string;
  role: string;
  isDefault: boolean;
}

interface ApplyWfhDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: ApplyWfhFormValues) => void;
  approvers: Approver[];
  defaultApproverId?: string;
  editWfh?: Wfh | null;
}

export function ApplyWfhDialog({
  open,
  onOpenChange,
  onSubmit,
  approvers,
  defaultApproverId,
  editWfh,
}: ApplyWfhDialogProps) {
  const [startDateOpen, setStartDateOpen] = useState(false);
  const [endDateOpen, setEndDateOpen] = useState(false);

  const form = useForm<ApplyWfhFormValues>({
    resolver: zodResolver(applyWfhSchema),
    defaultValues: {
      wfhType: WfhType.FULL_DAY,
      startDate: undefined,
      endDate: undefined,
      shift: WfhShift.FULL_DAY,
      reason: '',
      workPlan: '',
      contactNumber: '',
      approverId: defaultApproverId || approvers.find((a) => a.isDefault)?.id || '',
    },
  });

  const watchWfhType = form.watch('wfhType');
  const watchStartDate = form.watch('startDate');
  const watchEndDate = form.watch('endDate');
  const watchApproverId = form.watch('approverId');

  // Check if approver was modified
  const approverModified = watchApproverId !== defaultApproverId;

  // Calculate total days
  const totalDays =
    watchStartDate && watchEndDate
      ? watchWfhType === WfhType.HALF_DAY
        ? 0.5
        : differenceInDays(watchEndDate, watchStartDate) + 1
      : 0;

  // Pre-fill form when editing
  useEffect(() => {
    if (editWfh && open) {
      form.reset({
        wfhType: editWfh.wfhType,
        startDate: new Date(editWfh.startDate),
        endDate: new Date(editWfh.endDate),
        shift: editWfh.shift || WfhShift.FULL_DAY,
        reason: editWfh.reason,
        workPlan: editWfh.workPlan || '',
        contactNumber: editWfh.contactNumber || '',
        approverId: editWfh.approverId || defaultApproverId || '',
      });
    } else if (!open) {
      form.reset({
        wfhType: WfhType.FULL_DAY,
        startDate: undefined,
        endDate: undefined,
        shift: WfhShift.FULL_DAY,
        reason: '',
        workPlan: '',
        contactNumber: '',
        approverId: defaultApproverId || approvers.find((a) => a.isDefault)?.id || '',
      });
    }
  }, [editWfh, open, form, defaultApproverId, approvers]);

  // Auto-set end date for half-day
  useEffect(() => {
    if (watchWfhType === WfhType.HALF_DAY && watchStartDate) {
      form.setValue('endDate', watchStartDate);
    }
  }, [watchWfhType, watchStartDate, form]);

  const handleSubmit = (data: ApplyWfhFormValues) => {
    onSubmit(data);
    onOpenChange(false);
  };

  const isHalfDay = watchWfhType === WfhType.HALF_DAY;
  const isMultipleDays = watchWfhType === WfhType.MULTIPLE_DAYS;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[90vw] max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Home className="h-5 w-5" />
            {editWfh ? 'Edit WFH Request' : 'Apply for Work From Home'}
          </DialogTitle>
          <DialogDescription>
            {editWfh
              ? 'Update your work from home request details'
              : 'Submit a request to work from home. Maximum 25 days per year allowed.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* WFH Type */}
            <Controller
              control={form.control}
              name="wfhType"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="wfhType">WFH Type</FieldLabel>
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger id="wfhType">
                      <SelectValue placeholder="Select WFH type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={WfhType.FULL_DAY}>
                        Full Day
                      </SelectItem>
                      <SelectItem value={WfhType.HALF_DAY}>
                        Half Day
                      </SelectItem>
                      <SelectItem value={WfhType.MULTIPLE_DAYS}>
                        Multiple Days
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  {fieldState.error && (
                    <FieldError>{fieldState.error.message}</FieldError>
                  )}
                  <FieldDescription>
                    Choose the duration of your WFH request
                  </FieldDescription>
                </Field>
              )}
            />

            {/* Shift (only for half-day) */}
            {isHalfDay && (
              <Controller
                control={form.control}
                name="shift"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="shift">Shift</FieldLabel>
                    <Select
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger id="shift">
                        <SelectValue placeholder="Select shift" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={WfhShift.FIRST_HALF}>
                          First Half (Morning)
                        </SelectItem>
                        <SelectItem value={WfhShift.SECOND_HALF}>
                          Second Half (Afternoon)
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    {fieldState.error && (
                      <FieldError>{fieldState.error.message}</FieldError>
                    )}
                  </Field>
                )}
              />
            )}

            {/* Start Date */}
            <Controller
              control={form.control}
              name="startDate"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="startDate">
                    {isHalfDay || !isMultipleDays ? 'Date' : 'Start Date'}
                  </FieldLabel>
                  <Popover open={startDateOpen} onOpenChange={setStartDateOpen}>
                    <PopoverTrigger asChild>
                      <Button
                        id="startDate"
                        variant="outline"
                        className={cn(
                          'w-full justify-start text-left font-normal',
                          !field.value && 'text-muted-foreground'
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {field.value ? (
                          format(field.value, 'PPP')
                        ) : (
                          <span>Pick a date</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={(date) => {
                          field.onChange(date);
                          setStartDateOpen(false);
                        }}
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

            {/* End Date (only for multiple days) */}
            {isMultipleDays && (
              <Controller
                control={form.control}
                name="endDate"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="endDate">End Date</FieldLabel>
                    <Popover open={endDateOpen} onOpenChange={setEndDateOpen}>
                      <PopoverTrigger asChild>
                        <Button
                          id="endDate"
                          variant="outline"
                          className={cn(
                            'w-full justify-start text-left font-normal',
                            !field.value && 'text-muted-foreground'
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {field.value ? (
                            format(field.value, 'PPP')
                          ) : (
                            <span>Pick a date</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={(date) => {
                            field.onChange(date);
                            setEndDateOpen(false);
                          }}
                          disabled={(date) =>
                            date < (watchStartDate || new Date())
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
            )}
          </div>

          {/* Total Days Display */}
          {totalDays > 0 && (
            <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">
                Total WFH Days: {totalDays}
              </span>
            </div>
          )}

          {/* Reason */}
          <Controller
            control={form.control}
            name="reason"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="reason">Reason</FieldLabel>
                <Textarea
                  {...field}
                  id="reason"
                  placeholder="Explain why you need to work from home (min 10 characters)"
                  rows={3}
                />
                {fieldState.error && (
                  <FieldError>{fieldState.error.message}</FieldError>
                )}
                <FieldDescription>
                  {field.value?.length || 0} / 500 characters
                </FieldDescription>
              </Field>
            )}
          />

          {/* Work Plan */}
          <Controller
            control={form.control}
            name="workPlan"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="workPlan">Work Plan (Optional)</FieldLabel>
                <Textarea
                  {...field}
                  id="workPlan"
                  placeholder="Describe what work you'll be doing from home"
                  rows={3}
                />
                {fieldState.error && (
                  <FieldError>{fieldState.error.message}</FieldError>
                )}
                <FieldDescription>
                  Help your manager understand your productivity plan
                </FieldDescription>
              </Field>
            )}
          />

          {/* Contact Number */}
          <Controller
            control={form.control}
            name="contactNumber"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="contactNumber">Contact Number (Optional)</FieldLabel>
                <Textarea
                  {...field}
                  id="contactNumber"
                  placeholder="Enter your contact number for emergencies"
                  rows={1}
                />
                {fieldState.error && (
                  <FieldError>{fieldState.error.message}</FieldError>
                )}
              </Field>
            )}
          />

          {/* Approver Selection */}
          <Controller
            control={form.control}
            name="approverId"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="approverId">Approver</FieldLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger id="approverId">
                    <SelectValue placeholder="Select approver" />
                  </SelectTrigger>
                  <SelectContent>
                    {approvers.map((approver) => (
                      <SelectItem key={approver.id} value={approver.id}>
                        <div className="flex items-center gap-2">
                          <span>{approver.name}</span>
                          <span className="text-xs text-muted-foreground">
                            ({approver.role})
                          </span>
                          {approver.isDefault && (
                            <Badge variant="secondary" className="text-xs">
                              Default
                            </Badge>
                          )}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {fieldState.error && (
                  <FieldError>{fieldState.error.message}</FieldError>
                )}
                {approverModified && (
                  <Alert variant="default" className="mt-2">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      You've changed the default approver. Make sure this person has
                      authority to approve your WFH request.
                    </AlertDescription>
                  </Alert>
                )}
              </Field>
            )}
          />

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={form.formState.isSubmitting}>
              {editWfh ? 'Update Request' : 'Submit Request'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

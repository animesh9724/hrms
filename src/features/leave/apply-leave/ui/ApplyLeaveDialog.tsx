/**
 * Feature: Apply Leave
 * Dialog component for applying leave
 */

'use client';

import { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { format } from 'date-fns';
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
  FieldGroup,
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
import { LeaveType, DayType, Leave } from '@/entities/leave/model/types';
import { applyLeaveSchema, ApplyLeaveFormValues } from '../model/schema';
import {
  Calendar as CalendarIcon,
  Upload,
  X,
  AlertCircle,
  Info,
} from 'lucide-react';

interface Approver {
  id: string;
  name: string;
  role: string;
  isDefault: boolean;
}

interface ApplyLeaveDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  approvers: Approver[];
  defaultApproverId: string;
  editLeave?: Leave; // For editing existing leave
  onSubmit: (data: ApplyLeaveFormValues & { approverModified: boolean }) => void;
}

const LEAVE_TYPE_LABELS: Record<LeaveType, string> = {
  ANNUAL: 'Annual Leave',
  SICK: 'Sick Leave',
  CASUAL: 'Casual Leave',
  MATERNITY: 'Maternity Leave',
  PATERNITY: 'Paternity Leave',
  UNPAID: 'Unpaid Leave',
  COMPENSATORY: 'Compensatory Leave',
};

const DAY_TYPE_LABELS: Record<DayType, { label: string; days: number }> = {
  HALF_DAY: { label: 'Half Day (0.5 day)', days: 0.5 },
  FULL_DAY: { label: 'Full Day (1 day)', days: 1 },
  ONE_AND_HALF_DAY: { label: '1.5 Days', days: 1.5 },
  CUSTOM: { label: 'Custom Duration', days: 0 },
};

export function ApplyLeaveDialog({
  open,
  onOpenChange,
  approvers,
  defaultApproverId,
  editLeave,
  onSubmit,
}: ApplyLeaveDialogProps) {
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const isEditMode = !!editLeave;

  const form = useForm<ApplyLeaveFormValues>({
    resolver: zodResolver(applyLeaveSchema),
    defaultValues: {
      leaveType: editLeave?.leaveType || LeaveType.ANNUAL,
      startDate: editLeave?.startDate || '',
      endDate: editLeave?.endDate || '',
      dayType: editLeave?.dayType || DayType.FULL_DAY,
      reason: editLeave?.reason || '',
      approverId: editLeave?.approverId || defaultApproverId,
      comments: editLeave?.comments || '',
      attachments: editLeave?.attachments || [],
    },
  });

  const selectedApproverId = form.watch('approverId');
  const selectedLeaveType = form.watch('leaveType');
  const startDate = form.watch('startDate');
  const endDate = form.watch('endDate');
  const dayType = form.watch('dayType');

  // Reset form when dialog opens/closes or editLeave changes
  useEffect(() => {
    if (open) {
      if (editLeave) {
        form.reset({
          leaveType: editLeave.leaveType,
          startDate: editLeave.startDate,
          endDate: editLeave.endDate,
          dayType: editLeave.dayType,
          reason: editLeave.reason,
          approverId: editLeave.approverId || defaultApproverId,
          comments: editLeave.comments || '',
          attachments: editLeave.attachments || [],
        });
        setSelectedFiles(editLeave.attachments || []);
      } else {
        form.reset({
          leaveType: LeaveType.ANNUAL,
          startDate: '',
          endDate: '',
          dayType: DayType.FULL_DAY,
          reason: '',
          approverId: defaultApproverId,
          comments: '',
          attachments: [],
        });
        setSelectedFiles([]);
      }
    }
  }, [open, editLeave, defaultApproverId, form]);

  // Calculate total days based on date range and day type
  const calculateTotalDays = () => {
    if (!startDate || !endDate) return 0;

    const start = new Date(startDate);
    const end = new Date(endDate);
    const daysDiff = Math.ceil(
      (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
    ) + 1;

    if (dayType === DayType.CUSTOM) {
      return daysDiff;
    }

    const dayTypeMultiplier = DAY_TYPE_LABELS[dayType].days;
    return daysDiff * dayTypeMultiplier;
  };

  const totalDays = calculateTotalDays();
  const approverModified = selectedApproverId !== defaultApproverId;
  const selectedApprover = approvers.find((a) => a.id === selectedApproverId);
  const isSickLeave = selectedLeaveType === LeaveType.SICK;

  const handleSubmit = (data: ApplyLeaveFormValues) => {
    onSubmit({
      ...data,
      approverModified,
    });
    onOpenChange(false);
  };

  const handleFileUpload = () => {
    // TODO: Implement file upload
    const mockFile = `medical-cert-${Date.now()}.pdf`;
    const newFiles = [...selectedFiles, mockFile];
    setSelectedFiles(newFiles);
    form.setValue('attachments', newFiles);
  };

  const removeFile = (file: string) => {
    const newFiles = selectedFiles.filter((f) => f !== file);
    setSelectedFiles(newFiles);
    form.setValue('attachments', newFiles);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[90vw] max-w-7xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {isEditMode ? 'Edit Leave Request' : 'Apply for Leave'}
          </DialogTitle>
          <DialogDescription>
            {isEditMode
              ? 'Update your leave request details below.'
              : 'Fill in the details to submit your leave request.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
          <FieldGroup>
            {/* Leave Type */}
            <Controller
              control={form.control}
              name="leaveType"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="leave-type">Leave Type</FieldLabel>
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                  >
                    <SelectTrigger id="leave-type" aria-invalid={fieldState.invalid}>
                      <SelectValue placeholder="Select leave type" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.values(LeaveType).map((type) => (
                        <SelectItem key={type} value={type}>
                          {LEAVE_TYPE_LABELS[type]}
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

            {/* Date Range */}
            <div className="grid grid-cols-2 gap-4">
              <Controller
                control={form.control}
                name="startDate"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="start-date">Start Date</FieldLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          id="start-date"
                          variant="outline"
                          className={cn(
                            'w-full pl-3 text-left font-normal',
                            !field.value && 'text-muted-foreground'
                          )}
                          aria-invalid={fieldState.invalid}
                        >
                          {field.value ? (
                            format(new Date(field.value), 'PPP')
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value ? new Date(field.value) : undefined}
                          onSelect={(date) =>
                            field.onChange(date ? date.toISOString() : '')
                          }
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
                control={form.control}
                name="endDate"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="end-date">End Date</FieldLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          id="end-date"
                          variant="outline"
                          className={cn(
                            'w-full pl-3 text-left font-normal',
                            !field.value && 'text-muted-foreground'
                          )}
                          aria-invalid={fieldState.invalid}
                        >
                          {field.value ? (
                            format(new Date(field.value), 'PPP')
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value ? new Date(field.value) : undefined}
                          onSelect={(date) =>
                            field.onChange(date ? date.toISOString() : '')
                          }
                          disabled={(date) =>
                            date < new Date(startDate || new Date().setHours(0, 0, 0, 0))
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

            {/* Day Type */}
            <Controller
              control={form.control}
              name="dayType"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="day-type">Duration</FieldLabel>
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                  >
                    <SelectTrigger id="day-type" aria-invalid={fieldState.invalid}>
                      <SelectValue placeholder="Select duration" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(DAY_TYPE_LABELS).map(([type, { label }]) => (
                        <SelectItem key={type} value={type}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {startDate && endDate && (
                    <FieldDescription>
                      Total: {totalDays} day{totalDays !== 1 ? 's' : ''}
                    </FieldDescription>
                  )}
                  {fieldState.error && (
                    <FieldError>{fieldState.error.message}</FieldError>
                  )}
                </Field>
              )}
            />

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
                    placeholder="Enter reason for leave..."
                    className="resize-none"
                    rows={3}
                    aria-invalid={fieldState.invalid}
                  />
                  <FieldDescription>
                    {field.value?.length || 0} / 500 characters
                  </FieldDescription>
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
                  <FieldLabel htmlFor="approver">Approver</FieldLabel>
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                  >
                    <SelectTrigger id="approver" aria-invalid={fieldState.invalid}>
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
                  {approverModified && (
                    <Alert>
                      <Info className="h-4 w-4" />
                      <AlertDescription>
                        You have changed the default approver to{' '}
                        <strong>{selectedApprover?.name}</strong>. This change
                        will be recorded.
                      </AlertDescription>
                    </Alert>
                  )}
                  <FieldDescription>
                    Select an alternative approver if your default supervisor is
                    unavailable
                  </FieldDescription>
                  {fieldState.error && (
                    <FieldError>{fieldState.error.message}</FieldError>
                  )}
                </Field>
              )}
            />

            {/* File Attachments */}
            <Controller
              control={form.control}
              name="attachments"
              render={({ fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="attachments">
                    Attachments {isSickLeave && '(Required for sick leave > 3 days)'}
                  </FieldLabel>
                  <div className="space-y-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleFileUpload}
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Upload File
                    </Button>
                    {selectedFiles.length > 0 && (
                      <div className="space-y-2">
                        {selectedFiles.map((file, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-2 border rounded-md"
                          >
                            <span className="text-sm truncate">{file}</span>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => removeFile(file)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  {isSickLeave && totalDays > 3 && (
                    <Alert>
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>
                        Medical certificate required for sick leave exceeding 3
                        days (Austrian law)
                      </AlertDescription>
                    </Alert>
                  )}
                  {fieldState.error && (
                    <FieldError>{fieldState.error.message}</FieldError>
                  )}
                </Field>
              )}
            />

            {/* Additional Comments */}
            <Controller
              control={form.control}
              name="comments"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="comments">Additional Comments (Optional)</FieldLabel>
                  <Textarea
                    {...field}
                    id="comments"
                    placeholder="Any additional information..."
                    className="resize-none"
                    rows={2}
                    aria-invalid={fieldState.invalid}
                  />
                  <FieldDescription>
                    {field.value?.length || 0} / 500 characters
                  </FieldDescription>
                  {fieldState.error && (
                    <FieldError>{fieldState.error.message}</FieldError>
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button type="submit">
                {isEditMode ? 'Update Leave' : 'Submit Leave Request'}
              </Button>
            </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

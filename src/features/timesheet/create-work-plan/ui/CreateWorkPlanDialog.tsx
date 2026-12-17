/**
 * Feature: Create Work Plan
 * Dialog for supervisors to create work plans for employees
 */

'use client';

import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  createWorkPlanSchema,
  type CreateWorkPlanInput,
  TimesheetPeriodType,
  TIMESHEET_PERIOD_LABELS,
  WorkPlanAllocation,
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
import { CalendarIcon, Clock, Calendar as CalendarDays } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/shared/lib/utils';

interface CreateWorkPlanDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  employees: Array<{ id: string; name: string }>;
  projects: Array<{ id: string; name: string }>;
  workPlan?: WorkPlanAllocation | null;
  onSuccess?: (workPlan: WorkPlanAllocation) => void;
}

export function CreateWorkPlanDialog({
  open,
  onOpenChange,
  employees,
  projects,
  workPlan,
  onSuccess,
}: CreateWorkPlanDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isEditMode = !!workPlan;

  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<CreateWorkPlanInput>({
    resolver: zodResolver(createWorkPlanSchema),
    defaultValues: workPlan ? {
      employeeId: workPlan.employeeId,
      projectId: workPlan.projectId,
      periodType: workPlan.periodType,
      startDate: workPlan.startDate,
      endDate: workPlan.endDate,
      hoursPerWeek: workPlan.hoursPerWeek,
      daysPerWeek: workPlan.daysPerWeek,
      hoursPerMonth: workPlan.hoursPerMonth,
      daysPerMonth: workPlan.daysPerMonth,
      notes: workPlan.notes || '',
    } : {
      employeeId: '',
      projectId: '',
      periodType: TimesheetPeriodType.WEEKLY,
      startDate: format(new Date(), 'yyyy-MM-dd'),
      endDate: '',
      hoursPerWeek: 40,
      notes: '',
    },
  });

  const periodType = watch('periodType');

  const onSubmit = async (data: CreateWorkPlanInput) => {
    setIsSubmitting(true);
    try {
      // TODO: API call to create/update work plan
      console.log(isEditMode ? 'Updating work plan:' : 'Creating work plan:', data);
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const updatedWorkPlan: WorkPlanAllocation = {
        id: isEditMode ? workPlan!.id : `WP-${Date.now()}`,
        ...data,
        employeeName: employees.find((e) => e.id === data.employeeId)?.name,
        projectName: projects.find((p) => p.id === data.projectId)?.name,
        status: 'ACTIVE' as const,
        createdBy: isEditMode ? workPlan!.createdBy : 'current-user-id',
        createdAt: isEditMode ? workPlan!.createdAt : new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      onSuccess?.(updatedWorkPlan);
      onOpenChange(false);
      reset();
    } catch (error) {
      console.error(`Failed to ${isEditMode ? 'update' : 'create'} work plan:`, error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isEditMode ? 'Edit Work Plan' : 'Create Work Plan'}</DialogTitle>
          <DialogDescription>
            {isEditMode ? 'Update the work allocation details.' : 'Define work allocation for an employee on a project.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          {/* Employee & Project in one row */}
          <div className="grid grid-cols-2 gap-3">
            <FieldGroup>
              <FieldLabel required>Employee</FieldLabel>
              <Controller
                name="employeeId"
                control={control}
                render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {employees.map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.employeeId && (
                <FieldError>{errors.employeeId.message}</FieldError>
              )}
            </FieldGroup>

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
          </div>

          {/* Period Type */}
          <div className="grid grid-cols-2 gap-3">
            <FieldGroup>
              <FieldLabel required>Period Type</FieldLabel>
              <Controller
                name="periodType"
                control={control}
                render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(TIMESHEET_PERIOD_LABELS).map(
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
              {errors.periodType && (
                <FieldError>{errors.periodType.message}</FieldError>
              )}
            </FieldGroup>

            {/* Hours Allocation */}
            <FieldGroup>
              <FieldLabel required>
                {periodType === TimesheetPeriodType.MONTHLY
                  ? 'Hours Per Month'
                  : 'Hours Per Week'}
              </FieldLabel>
              <Controller
                name={
                  periodType === TimesheetPeriodType.MONTHLY
                    ? 'hoursPerMonth'
                    : 'hoursPerWeek'
                }
                control={control}
                render={({ field }) => (
                  <div className="relative">
                    <Clock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="number"
                      step="1"
                      min="1"
                      max={periodType === TimesheetPeriodType.MONTHLY ? 744 : 168}
                      placeholder={
                        periodType === TimesheetPeriodType.MONTHLY ? '160' : '40'
                      }
                      className="pl-9"
                      {...field}
                      onChange={(e) => field.onChange(parseFloat(e.target.value))}
                    />
                  </div>
                )}
              />
              {((periodType === TimesheetPeriodType.MONTHLY &&
                errors.hoursPerMonth) ||
                (periodType !== TimesheetPeriodType.MONTHLY &&
                  errors.hoursPerWeek)) && (
                <FieldError>
                  {periodType === TimesheetPeriodType.MONTHLY
                    ? errors.hoursPerMonth?.message
                    : errors.hoursPerWeek?.message}
                </FieldError>
              )}
            </FieldGroup>
          </div>

          {/* Start Date & End Date in one row */}
          <div className="grid grid-cols-2 gap-3">
            {/* Start Date */}
            <FieldGroup>
              <FieldLabel required>Start Date</FieldLabel>
              <Controller
                name="startDate"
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
                          ? format(new Date(field.value), 'MMM d, yyyy')
                          : 'Pick date'}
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
              {errors.startDate && (
                <FieldError>{errors.startDate.message}</FieldError>
              )}
            </FieldGroup>

            {/* End Date */}
            <FieldGroup>
              <FieldLabel required>End Date</FieldLabel>
              <Controller
                name="endDate"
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
                          ? format(new Date(field.value), 'MMM d, yyyy')
                          : 'Pick date'}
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
              {errors.endDate && (
                <FieldError>{errors.endDate.message}</FieldError>
              )}
            </FieldGroup>
          </div>

          {/* Notes */}
          <FieldGroup>
            <FieldLabel>Notes (Optional)</FieldLabel>
            <Controller
              name="notes"
              control={control}
              render={({ field }) => (
                <Textarea
                  placeholder="Add any notes..."
                  className="min-h-[60px]"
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
                ? (isEditMode ? 'Updating...' : 'Creating...') 
                : (isEditMode ? 'Update Work Plan' : 'Create Work Plan')
              }
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/**
 * Timesheet Entity - Validation Schemas
 * Zod schemas for timesheet validation
 */

import { z } from 'zod';
import { 
  TimesheetPeriodType, 
  TimeEntryType
} from './types';

export const timeEntrySchema = z.object({
  id: z.string(),
  date: z.string(),
  projectId: z.string().min(1, 'Project is required'),
  projectName: z.string().optional(),
  taskDescription: z.string()
    .min(10, 'Task description must be at least 10 characters')
    .max(500, 'Task description must be less than 500 characters'),
  hoursWorked: z.number()
    .min(0.25, 'Minimum 0.25 hours (15 minutes)')
    .max(24, 'Cannot exceed 24 hours per day'),
  entryType: z.nativeEnum(TimeEntryType),
  isBillable: z.boolean(),
  notes: z.string().max(1000).optional(),
  attachments: z.array(z.string()).optional(),
});

export const createTimeEntrySchema = z.object({
  timesheetId: z.string(),
  date: z.string(),
  projectId: z.string().min(1, 'Project is required'),
  taskDescription: z.string()
    .min(10, 'Task description must be at least 10 characters')
    .max(500, 'Task description must be less than 500 characters'),
  hoursWorked: z.number()
    .min(0.25, 'Minimum 0.25 hours (15 minutes)')
    .max(24, 'Cannot exceed 24 hours per day'),
  entryType: z.nativeEnum(TimeEntryType),
  isBillable: z.boolean(),
  notes: z.string().max(1000).optional(),
});

export const updateTimeEntrySchema = createTimeEntrySchema.partial().omit({ timesheetId: true });

export const createTimesheetSchema = z.object({
  employeeId: z.string().min(1),
  periodType: z.nativeEnum(TimesheetPeriodType),
  startDate: z.string(),
  endDate: z.string(),
});

export const createWorkPlanSchema = z.object({
  employeeId: z.string().min(1, 'Employee is required'),
  projectId: z.string().min(1, 'Project is required'),
  periodType: z.nativeEnum(TimesheetPeriodType),
  startDate: z.string(),
  endDate: z.string(),
  hoursPerWeek: z.number().min(1).max(168).optional(),
  hoursPerMonth: z.number().min(1).max(744).optional(),
  daysPerWeek: z.number().min(0.5).max(7).optional(),
  daysPerMonth: z.number().min(1).max(31).optional(),
  notes: z.string().max(500).optional(),
}).refine(
  (data) => {
    // At least one allocation method must be specified
    return (
      data.hoursPerWeek !== undefined ||
      data.hoursPerMonth !== undefined ||
      data.daysPerWeek !== undefined ||
      data.daysPerMonth !== undefined
    );
  },
  {
    message: 'Please specify hours or days allocation',
  }
);

export const submitTimesheetSchema = z.object({
  timesheetId: z.string(),
  employeeId: z.string(),
});

export const approveTimesheetSchema = z.object({
  timesheetId: z.string(),
  approverId: z.string(),
  comments: z.string().max(500).optional(),
});

export const rejectTimesheetSchema = z.object({
  timesheetId: z.string(),
  approverId: z.string(),
  reason: z.string()
    .min(10, 'Please provide a reason (at least 10 characters)')
    .max(500, 'Reason must be less than 500 characters'),
});

export type TimeEntryInput = z.infer<typeof timeEntrySchema>;
export type CreateTimeEntryInput = z.infer<typeof createTimeEntrySchema>;
export type UpdateTimeEntryInput = z.infer<typeof updateTimeEntrySchema>;
export type CreateTimesheetInput = z.infer<typeof createTimesheetSchema>;
export type CreateWorkPlanInput = z.infer<typeof createWorkPlanSchema>;
export type SubmitTimesheetInput = z.infer<typeof submitTimesheetSchema>;
export type ApproveTimesheetInput = z.infer<typeof approveTimesheetSchema>;
export type RejectTimesheetInput = z.infer<typeof rejectTimesheetSchema>;

/**
 * Leave Entity - Validation Schemas
 * Zod schemas for leave data validation
 */

import { z } from 'zod';
import { LeaveType, LeaveStatus, ApproverType } from './types';

export const leaveTypeSchema = z.nativeEnum(LeaveType);
export const leaveStatusSchema = z.nativeEnum(LeaveStatus);
export const approverTypeSchema = z.nativeEnum(ApproverType);

export const leaveSchema = z.object({
  id: z.string().uuid(),
  employeeId: z.string().uuid(),
  employeeName: z.string().optional(),
  leaveType: leaveTypeSchema,
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  totalDays: z.number().positive(),
  reason: z.string().min(1),
  status: leaveStatusSchema,
  approverId: z.string().uuid().optional(),
  approverName: z.string().optional(),
  approverType: approverTypeSchema,
  approvedAt: z.string().datetime().optional(),
  rejectedAt: z.string().datetime().optional(),
  rejectionReason: z.string().optional(),
  cancelledAt: z.string().datetime().optional(),
  cancellationReason: z.string().optional(),
  attachments: z.array(z.string().url()).optional(),
  comments: z.string().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export const createLeaveSchema = z
  .object({
    leaveType: leaveTypeSchema,
    startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format (YYYY-MM-DD)'),
    endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format (YYYY-MM-DD)'),
    reason: z.string().min(10, 'Reason must be at least 10 characters').max(500),
    attachments: z.array(z.string().url()).max(5, 'Maximum 5 attachments').optional(),
    comments: z.string().max(1000).optional(),
  })
  .refine((data) => new Date(data.endDate) >= new Date(data.startDate), {
    message: 'End date must be after or equal to start date',
    path: ['endDate'],
  });

export const updateLeaveSchema = z
  .object({
    startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    reason: z.string().min(10).max(500).optional(),
    attachments: z.array(z.string().url()).max(5).optional(),
    comments: z.string().max(1000).optional(),
  })
  .refine(
    (data) => {
      if (data.startDate && data.endDate) {
        return new Date(data.endDate) >= new Date(data.startDate);
      }
      return true;
    },
    {
      message: 'End date must be after or equal to start date',
      path: ['endDate'],
    }
  );

export const approveLeaveSchema = z.object({
  approverId: z.string().uuid(),
  comments: z.string().max(500).optional(),
});

export const rejectLeaveSchema = z.object({
  approverId: z.string().uuid(),
  reason: z.string().min(10, 'Rejection reason must be at least 10 characters').max(500),
});

export const cancelLeaveSchema = z.object({
  reason: z.string().min(10, 'Cancellation reason must be at least 10 characters').max(500),
});

export const leaveFiltersSchema = z.object({
  employeeId: z.string().uuid().optional(),
  status: leaveStatusSchema.optional(),
  leaveType: leaveTypeSchema.optional(),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  approverId: z.string().uuid().optional(),
  orgUnitId: z.string().uuid().optional(),
  page: z.number().int().positive().default(1),
  limit: z.number().int().positive().max(100).default(10),
  sortBy: z.enum(['startDate', 'endDate', 'status', 'createdAt']).default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

export type LeaveFiltersInput = z.infer<typeof leaveFiltersSchema>;

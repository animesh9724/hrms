/**
 * WFH Entity - Validation Schemas
 * Zod schemas for WFH validation
 */

import { z } from 'zod';

import { WFH_RULES } from './constants';
import { WfhShift, WfhStatus, WfhType } from './types';

// Base schemas
export const wfhTypeSchema = z.nativeEnum(WfhType);
export const wfhStatusSchema = z.nativeEnum(WfhStatus);
export const wfhShiftSchema = z.nativeEnum(WfhShift);

// Create WFH schema
export const createWfhSchema = z
  .object({
    employeeId: z.string().uuid('Invalid employee ID'),
    wfhType: wfhTypeSchema,
    startDate: z
      .string()
      .datetime('Invalid start date')
      .refine((date) => new Date(date) >= new Date(new Date().setHours(0, 0, 0, 0)), {
        message: 'Cannot request WFH for past dates',
      }),
    endDate: z.string().datetime('Invalid end date'),
    shift: wfhShiftSchema.optional(),
    reason: z
      .string()
      .min(
        WFH_RULES.MIN_REASON_LENGTH,
        `Reason must be at least ${WFH_RULES.MIN_REASON_LENGTH} characters`
      )
      .max(
        WFH_RULES.MAX_REASON_LENGTH,
        `Reason must not exceed ${WFH_RULES.MAX_REASON_LENGTH} characters`
      ),
    workPlan: z
      .string()
      .min(
        WFH_RULES.MIN_WORK_PLAN_LENGTH,
        `Work plan must be at least ${WFH_RULES.MIN_WORK_PLAN_LENGTH} characters`
      )
      .max(
        WFH_RULES.MAX_WORK_PLAN_LENGTH,
        `Work plan must not exceed ${WFH_RULES.MAX_WORK_PLAN_LENGTH} characters`
      )
      .optional(),
    contactNumber: z
      .string()
      .regex(/^\+?[\d\s\-()]+$/, 'Invalid phone number format')
      .optional(),
    alternateContact: z
      .string()
      .regex(/^\+?[\d\s\-()]+$/, 'Invalid phone number format')
      .optional(),
  })
  .refine(
    (data) => {
      const start = new Date(data.startDate);
      const end = new Date(data.endDate);
      return end >= start;
    },
    {
      message: 'End date must be after or equal to start date',
      path: ['endDate'],
    }
  )
  .refine(
    (data) => {
      // Half-day WFH must have shift specified
      if (data.wfhType === WfhType.HALF_DAY && !data.shift) {
        return false;
      }
      return true;
    },
    {
      message: 'Shift is required for half-day WFH',
      path: ['shift'],
    }
  )
  .refine(
    (data) => {
      // Full-day WFH should not have shift or should be FULL_DAY
      if (
        data.wfhType === WfhType.FULL_DAY &&
        data.shift &&
        data.shift !== WfhShift.FULL_DAY
      ) {
        return false;
      }
      return true;
    },
    {
      message: 'Full-day WFH cannot have morning/afternoon shift',
      path: ['shift'],
    }
  );

// Update WFH schema
export const updateWfhSchema = z
  .object({
    wfhType: wfhTypeSchema.optional(),
    startDate: z.string().datetime('Invalid start date').optional(),
    endDate: z.string().datetime('Invalid end date').optional(),
    shift: wfhShiftSchema.optional(),
    reason: z
      .string()
      .min(
        WFH_RULES.MIN_REASON_LENGTH,
        `Reason must be at least ${WFH_RULES.MIN_REASON_LENGTH} characters`
      )
      .max(
        WFH_RULES.MAX_REASON_LENGTH,
        `Reason must not exceed ${WFH_RULES.MAX_REASON_LENGTH} characters`
      )
      .optional(),
    workPlan: z
      .string()
      .min(
        WFH_RULES.MIN_WORK_PLAN_LENGTH,
        `Work plan must be at least ${WFH_RULES.MIN_WORK_PLAN_LENGTH} characters`
      )
      .max(
        WFH_RULES.MAX_WORK_PLAN_LENGTH,
        `Work plan must not exceed ${WFH_RULES.MAX_WORK_PLAN_LENGTH} characters`
      )
      .optional(),
    contactNumber: z
      .string()
      .regex(/^\+?[\d\s\-()]+$/, 'Invalid phone number format')
      .optional(),
    alternateContact: z
      .string()
      .regex(/^\+?[\d\s\-()]+$/, 'Invalid phone number format')
      .optional(),
  })
  .refine(
    (data) => {
      if (data.startDate && data.endDate) {
        const start = new Date(data.startDate);
        const end = new Date(data.endDate);
        return end >= start;
      }
      return true;
    },
    {
      message: 'End date must be after or equal to start date',
      path: ['endDate'],
    }
  );

// Approve WFH schema
export const approveWfhSchema = z.object({
  wfhId: z.string().uuid('Invalid WFH ID'),
  approverId: z.string().uuid('Invalid approver ID'),
  comments: z.string().max(500).optional(),
});

// Reject WFH schema
export const rejectWfhSchema = z.object({
  wfhId: z.string().uuid('Invalid WFH ID'),
  approverId: z.string().uuid('Invalid approver ID'),
  rejectionReason: z
    .string()
    .min(10, 'Rejection reason must be at least 10 characters')
    .max(500, 'Rejection reason must not exceed 500 characters'),
});

// Cancel WFH schema
export const cancelWfhSchema = z.object({
  wfhId: z.string().uuid('Invalid WFH ID'),
  cancellationReason: z
    .string()
    .min(10, 'Cancellation reason must be at least 10 characters')
    .max(500, 'Cancellation reason must not exceed 500 characters'),
});

// WFH filters schema
export const wfhFiltersSchema = z.object({
  employeeId: z.string().uuid().optional(),
  status: wfhStatusSchema.optional(),
  wfhType: wfhTypeSchema.optional(),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  approverId: z.string().uuid().optional(),
  search: z.string().optional(),
});

// Export inferred types
export type CreateWfhInput = z.infer<typeof createWfhSchema>;
export type UpdateWfhInput = z.infer<typeof updateWfhSchema>;
export type ApproveWfhInput = z.infer<typeof approveWfhSchema>;
export type RejectWfhInput = z.infer<typeof rejectWfhSchema>;
export type CancelWfhInput = z.infer<typeof cancelWfhSchema>;
export type WfhFiltersInput = z.infer<typeof wfhFiltersSchema>;

/**
 * Feature: Apply WFH
 * Validation schema for WFH application
 */

import { z } from 'zod';
import { WfhType, WfhShift } from '@/entities/wfh/model/types';

export const applyWfhSchema = z
  .object({
    wfhType: z.nativeEnum(WfhType, {
      message: 'Please select WFH type',
    }),
    startDate: z.date({
      message: 'Start date is required',
    }),
    endDate: z.date({
      message: 'End date is required',
    }),
    shift: z.nativeEnum(WfhShift).optional(),
    reason: z
      .string()
      .min(10, 'Reason must be at least 10 characters')
      .max(500, 'Reason must not exceed 500 characters'),
    workPlan: z
      .string()
      .min(10, 'Work plan must be at least 10 characters')
      .max(500, 'Work plan must not exceed 500 characters')
      .optional(),
    contactNumber: z
      .string()
      .min(10, 'Please enter a valid contact number')
      .optional(),
    approverId: z.string({
      message: 'Please select an approver',
    }),
  })
  .refine((data) => data.endDate >= data.startDate, {
    message: 'End date must be on or after start date',
    path: ['endDate'],
  });

export type ApplyWfhFormValues = z.infer<typeof applyWfhSchema>;

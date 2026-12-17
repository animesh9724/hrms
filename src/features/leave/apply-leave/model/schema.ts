/**
 * Feature: Apply Leave
 * Form validation schema with Zod
 */

import { z } from 'zod';
import { LeaveType, DayType } from '@/entities/leave/model/types';

export const applyLeaveSchema = z.object({
  leaveType: z.nativeEnum(LeaveType, {
    required_error: 'Please select a leave type',
  }),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  dayType: z.nativeEnum(DayType, {
    required_error: 'Please select day type',
  }),
  reason: z
    .string()
    .min(10, 'Reason must be at least 10 characters')
    .max(500, 'Reason must not exceed 500 characters'),
  approverId: z.string().min(1, 'Please select an approver'),
  attachments: z.array(z.string()).optional(),
  comments: z.string().max(500, 'Comments must not exceed 500 characters').optional(),
}).refine((data) => {
  // Validate that end date is after or equal to start date
  if (data.startDate && data.endDate) {
    return new Date(data.endDate) >= new Date(data.startDate);
  }
  return true;
}, {
  message: 'End date must be after or equal to start date',
  path: ['endDate'],
});

export type ApplyLeaveFormValues = z.infer<typeof applyLeaveSchema>;

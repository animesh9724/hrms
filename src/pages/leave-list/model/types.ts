/**
 * Page: Leave List - Shared types
 */

import type {
  DayType,
  LeaveStatus,
  LeaveType,
} from '@/entities/leave/model/types';

export interface Approver {
  id: string;
  name: string;
  role: string;
  isDefault: boolean;
  isAvailable: boolean;
}

export interface LeaveFilters {
  status: LeaveStatus | 'all';
  type: LeaveType | 'all';
  year: number;
}

export type LeaveTab = 'all' | 'pending' | 'approved' | 'past';

export interface LeaveRequestPayload {
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  dayType: DayType;
  reason: string;
  approverId: string;
  approverModified?: boolean;
  attachments?: string[];
  comments?: string;
}

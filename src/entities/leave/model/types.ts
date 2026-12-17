/**
 * Leave Entity - Type Definitions
 * Core domain types for leave management
 */

export enum LeaveType {
  SICK = 'SICK',
  CASUAL = 'CASUAL',
  ANNUAL = 'ANNUAL',
  MATERNITY = 'MATERNITY',
  PATERNITY = 'PATERNITY',
  UNPAID = 'UNPAID',
  COMPENSATORY = 'COMPENSATORY',
}

export enum LeaveStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED',
}

export enum DayType {
  FULL_DAY = 'FULL_DAY',
  HALF_DAY = 'HALF_DAY',
  ONE_AND_HALF_DAY = 'ONE_AND_HALF_DAY',
  CUSTOM = 'CUSTOM',
}

export enum ApproverType {
  SUPERVISOR = 'SUPERVISOR',
  PROJECT_SUPERVISOR = 'PROJECT_SUPERVISOR',
}

export interface Leave {
  id: string;
  employeeId: string;
  employeeName?: string;
  leaveType: LeaveType;
  startDate: string; // ISO string
  endDate: string;
  totalDays: number;
  dayType: DayType;
  reason: string;
  status: LeaveStatus;
  approverId?: string;
  approverName?: string;
  approverType: ApproverType;
  approverModified?: boolean; // True if user changed default approver
  approvedAt?: string;
  rejectedAt?: string;
  rejectionReason?: string;
  cancelledAt?: string;
  cancellationReason?: string;
  attachments?: string[];
  comments?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LeaveBalance {
  employeeId: string;
  sick: number;
  casual: number;
  annual: number;
  maternity: number;
  paternity: number;
  compensatory: number;
  totalUsed: number;
  totalAvailable: number;
  year: number;
}

export interface LeaveBalanceByType {
  leaveType: LeaveType;
  total: number;
  used: number;
  pending: number;
  available: number;
  carryForward: number;
  newAllocation?: number;
  lapsed?: number;
  encashed?: number;
  expiryDate?: string;
  maxCarryForward?: number;
}

export interface LeaveStats {
  totalLeaves: number;
  pending: number;
  approved: number;
  rejected: number;
  cancelled: number;
  byType: Record<LeaveType, number>;
  byStatus: Record<LeaveStatus, number>;
  byMonth: Array<{
    month: string;
    count: number;
  }>;
  byOrgUnit?: Array<{
    orgUnitId: string;
    orgUnitName: string;
    count: number;
  }>;
  averageLeaveDays: number;
}

export interface CreateLeaveDTO {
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

export interface UpdateLeaveDTO {
  leaveType?: LeaveType;
  startDate?: string;
  endDate?: string;
  dayType?: DayType;
  reason?: string;
  approverId?: string;
  approverModified?: boolean;
  attachments?: string[];
  comments?: string;
}

export interface ApproveLeaveDTO {
  approverId: string;
  comments?: string;
}

export interface RejectLeaveDTO {
  approverId: string;
  reason: string;
}

export interface CancelLeaveDTO {
  reason: string;
}

export interface LeaveFilters {
  employeeId?: string;
  status?: LeaveStatus;
  leaveType?: LeaveType;
  startDate?: string;
  endDate?: string;
  approverId?: string;
  orgUnitId?: string;
}

export interface LeaveWithEmployee extends Leave {
  employee: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    department: string;
    avatar?: string;
  };
  approver?: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
}

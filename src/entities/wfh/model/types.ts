/**
 * WFH Entity - Type Definitions
 * Core domain types for work from home management
 */

export enum WfhType {
  FULL_DAY = 'FULL_DAY',
  HALF_DAY = 'HALF_DAY',
  MULTIPLE_DAYS = 'MULTIPLE_DAYS',
}

export enum WfhStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED',
}

export enum WfhShift {
  FIRST_HALF = 'FIRST_HALF', // Morning
  SECOND_HALF = 'SECOND_HALF', // Afternoon
  FULL_DAY = 'FULL_DAY',
}

export enum ApproverType {
  SUPERVISOR = 'SUPERVISOR',
  PROJECT_SUPERVISOR = 'PROJECT_SUPERVISOR',
}

export interface Wfh {
  id: string;
  employeeId: string;
  employeeName?: string;
  employeeEmail?: string;
  wfhType: WfhType;
  startDate: string; // ISO string
  endDate: string;
  shift?: WfhShift; // For half-day WFH
  totalDays: number;
  reason: string;
  status: WfhStatus;
  approverId?: string;
  approverName?: string;
  approverType: ApproverType;
  approvedAt?: string;
  rejectedAt?: string;
  rejectionReason?: string;
  cancelledAt?: string;
  cancellationReason?: string;
  workPlan?: string; // What work will be done from home
  contactNumber?: string;
  alternateContact?: string;
  comments?: string;
  createdAt: string;
  updatedAt: string;
}

export interface WfhBalance {
  employeeId: string;
  totalAllowed: number;
  used: number;
  pending: number;
  available: number;
  year: number;
}

export interface WfhStats {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
  cancelled: number;
  thisMonth: number;
  thisWeek: number;
  today: number;
}

export interface WfhFilters {
  employeeId?: string;
  status?: WfhStatus;
  wfhType?: WfhType;
  startDate?: string;
  endDate?: string;
  approverId?: string;
  search?: string;
}

export interface WfhSummary {
  employeeId: string;
  employeeName: string;
  totalWfhDays: number;
  approvedDays: number;
  pendingDays: number;
  rejectedDays: number;
  lastWfhDate?: string;
}

export interface WfhCalendarEntry {
  date: string;
  wfhId: string;
  employeeId: string;
  employeeName: string;
  wfhType: WfhType;
  shift?: WfhShift;
  status: WfhStatus;
}

export interface WfhApprovalRequest {
  wfhId: string;
  approverId: string;
  approverType: ApproverType;
  comments?: string;
}

export interface WfhCancellationRequest {
  wfhId: string;
  cancellationReason: string;
}

export interface CreateWfhDto {
  employeeId: string;
  wfhType: WfhType;
  startDate: string;
  endDate: string;
  shift?: WfhShift;
  reason: string;
  workPlan?: string;
  contactNumber?: string;
  alternateContact?: string;
}

export interface UpdateWfhDto {
  wfhType?: WfhType;
  startDate?: string;
  endDate?: string;
  shift?: WfhShift;
  reason?: string;
  workPlan?: string;
  contactNumber?: string;
  alternateContact?: string;
}

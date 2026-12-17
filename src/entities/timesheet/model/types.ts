/**
 * Timesheet Entity - Type Definitions
 * Flexible timesheet with work plan support
 */

export enum TimesheetPeriodType {
  WEEKLY = 'WEEKLY',
  BI_WEEKLY = 'BI_WEEKLY',
  MONTHLY = 'MONTHLY',
}

export enum TimesheetStatus {
  DRAFT = 'DRAFT',
  SUBMITTED = 'SUBMITTED',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  REVISION_REQUESTED = 'REVISION_REQUESTED',
}

export enum WorkPlanStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  EXPIRED = 'EXPIRED',
}

export enum TimeEntryType {
  REGULAR = 'REGULAR',
  OVERTIME = 'OVERTIME',
}

// Work Plan - Configured by Supervisor
export interface WorkPlanAllocation {
  id: string;
  employeeId: string;
  employeeName?: string;
  projectId: string;
  projectName?: string;
  periodType: TimesheetPeriodType;
  startDate: string;
  endDate: string;
  // Expected allocation
  hoursPerWeek?: number; // For weekly/bi-weekly
  hoursPerMonth?: number; // For monthly
  daysPerWeek?: number; // Alternative: days instead of hours
  daysPerMonth?: number;
  // Optional details
  notes?: string;
  status: WorkPlanStatus;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

// Time Entry - Daily entries by employee
export interface TimeEntry {
  id: string;
  date: string; // ISO date string
  projectId: string;
  projectName?: string;
  taskDescription: string;
  hoursWorked: number;
  entryType: TimeEntryType;
  isBillable: boolean;
  notes?: string;
  attachments?: string[];
}

// Timesheet - Contains multiple time entries for a period
export interface Timesheet {
  id: string;
  employeeId: string;
  employeeName?: string;
  periodType: TimesheetPeriodType;
  startDate: string; // Period start
  endDate: string; // Period end
  status: TimesheetStatus;
  
  // Time entries for the period
  entries: TimeEntry[];
  
  // Summary
  totalHours: number;
  regularHours: number;
  overtimeHours: number;
  billableHours: number;
  nonBillableHours: number;
  
  // Work plan reference (if exists)
  hasWorkPlan: boolean;
  workPlanAllocations?: WorkPlanAllocation[];
  
  // Approval workflow
  submittedAt?: string;
  approvedBy?: string;
  approvedAt?: string;
  rejectedBy?: string;
  rejectedAt?: string;
  rejectionReason?: string;
  revisionNotes?: string;
  
  createdAt: string;
  updatedAt: string;
}

// Summary for display
export interface TimesheetSummary {
  employeeId: string;
  period: string;
  totalHours: number;
  regularHours: number;
  overtimeHours: number;
  billableHours: number;
  projectBreakdown: Array<{
    projectId: string;
    projectName: string;
    hours: number;
    percentage: number;
  }>;
  status: TimesheetStatus;
  complianceStatus: {
    meetsWorkPlan: boolean;
    expectedHours?: number;
    actualHours: number;
    variance?: number;
  };
}

// DTOs
export interface CreateTimesheetDTO {
  employeeId: string;
  periodType: TimesheetPeriodType;
  startDate: string;
  endDate: string;
}

export interface AddTimeEntryDTO {
  timesheetId: string;
  date: string;
  projectId: string;
  taskDescription: string;
  hoursWorked: number;
  entryType: TimeEntryType;
  isBillable: boolean;
  notes?: string;
}

export interface UpdateTimeEntryDTO {
  date?: string;
  projectId?: string;
  taskDescription?: string;
  hoursWorked?: number;
  entryType?: TimeEntryType;
  isBillable?: boolean;
  notes?: string;
}

export interface SubmitTimesheetDTO {
  timesheetId: string;
  employeeId: string;
}

export interface ApproveTimesheetDTO {
  timesheetId: string;
  approverId: string;
  comments?: string;
}

export interface RejectTimesheetDTO {
  timesheetId: string;
  approverId: string;
  reason: string;
}

export interface CreateWorkPlanDTO {
  employeeId: string;
  projectId: string;
  periodType: TimesheetPeriodType;
  startDate: string;
  endDate: string;
  hoursPerWeek?: number;
  hoursPerMonth?: number;
  daysPerWeek?: number;
  daysPerMonth?: number;
  notes?: string;
}

export interface TimesheetFilters {
  employeeId?: string;
  status?: TimesheetStatus;
  periodType?: TimesheetPeriodType;
  startDate?: string;
  endDate?: string;
  projectId?: string;
}

// Constants
export const TIMESHEET_PERIOD_LABELS: Record<TimesheetPeriodType, string> = {
  [TimesheetPeriodType.WEEKLY]: 'Weekly',
  [TimesheetPeriodType.BI_WEEKLY]: 'Bi-Weekly',
  [TimesheetPeriodType.MONTHLY]: 'Monthly',
};

export const TIMESHEET_STATUS_LABELS: Record<TimesheetStatus, string> = {
  [TimesheetStatus.DRAFT]: 'Draft',
  [TimesheetStatus.SUBMITTED]: 'Submitted',
  [TimesheetStatus.APPROVED]: 'Approved',
  [TimesheetStatus.REJECTED]: 'Rejected',
  [TimesheetStatus.REVISION_REQUESTED]: 'Revision Requested',
};

export const TIME_ENTRY_TYPE_LABELS: Record<TimeEntryType, string> = {
  [TimeEntryType.REGULAR]: 'Regular',
  [TimeEntryType.OVERTIME]: 'Overtime',
};

export const WORK_PLAN_STATUS_LABELS: Record<WorkPlanStatus, string> = {
  [WorkPlanStatus.ACTIVE]: 'Active',
  [WorkPlanStatus.INACTIVE]: 'Inactive',
  [WorkPlanStatus.EXPIRED]: 'Expired',
};

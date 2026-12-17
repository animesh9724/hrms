/**
 * Page: Timesheet List
 * Hook for managing timesheet list state
 */

'use client';

import { useState } from 'react';
import {
  Timesheet,
  TimesheetStatus,
  TimesheetPeriodType,
  TimeEntryType,
} from '@/entities/timesheet';
import { format, startOfWeek, endOfWeek, subWeeks, addDays, startOfMonth, endOfMonth, subMonths } from 'date-fns';

// Mock timesheets
const MOCK_TIMESHEETS: Timesheet[] = [
  // Current week - Weekly
  {
    id: 'TS-001',
    employeeId: 'EMP-001',
    employeeName: 'John Doe',
    periodType: TimesheetPeriodType.WEEKLY,
    startDate: format(startOfWeek(new Date()), 'yyyy-MM-dd'),
    endDate: format(endOfWeek(new Date()), 'yyyy-MM-dd'),
    status: TimesheetStatus.DRAFT,
    entries: [],
    totalHours: 23,
    regularHours: 23,
    overtimeHours: 0,
    billableHours: 23,
    nonBillableHours: 0,
    hasWorkPlan: true,
    createdAt: '2026-01-06T00:00:00Z',
    updatedAt: '2026-01-09T00:00:00Z',
  },
  // Current bi-weekly period
  {
    id: 'TS-004',
    employeeId: 'EMP-001',
    employeeName: 'John Doe',
    periodType: TimesheetPeriodType.BI_WEEKLY,
    startDate: format(startOfWeek(new Date()), 'yyyy-MM-dd'),
    endDate: format(addDays(endOfWeek(new Date()), 7), 'yyyy-MM-dd'),
    status: TimesheetStatus.SUBMITTED,
    entries: [],
    totalHours: 78,
    regularHours: 75,
    overtimeHours: 3,
    billableHours: 72,
    nonBillableHours: 6,
    hasWorkPlan: true,
    submittedAt: '2026-01-09T00:00:00Z',
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-09T00:00:00Z',
  },
  // Current month - Monthly
  {
    id: 'TS-005',
    employeeId: 'EMP-001',
    employeeName: 'John Doe',
    periodType: TimesheetPeriodType.MONTHLY,
    startDate: format(startOfMonth(new Date()), 'yyyy-MM-dd'),
    endDate: format(endOfMonth(new Date()), 'yyyy-MM-dd'),
    status: TimesheetStatus.DRAFT,
    entries: [],
    totalHours: 155,
    regularHours: 145,
    overtimeHours: 10,
    billableHours: 135,
    nonBillableHours: 20,
    hasWorkPlan: true,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-09T00:00:00Z',
  },
  // Last week - Weekly
  {
    id: 'TS-002',
    employeeId: 'EMP-001',
    employeeName: 'John Doe',
    periodType: TimesheetPeriodType.WEEKLY,
    startDate: format(startOfWeek(subWeeks(new Date(), 1)), 'yyyy-MM-dd'),
    endDate: format(endOfWeek(subWeeks(new Date(), 1)), 'yyyy-MM-dd'),
    status: TimesheetStatus.APPROVED,
    entries: [],
    totalHours: 40,
    regularHours: 40,
    overtimeHours: 0,
    billableHours: 38,
    nonBillableHours: 2,
    hasWorkPlan: true,
    submittedAt: '2026-01-03T00:00:00Z',
    approvedBy: 'SUP-001',
    approvedAt: '2026-01-04T00:00:00Z',
    createdAt: '2025-12-30T00:00:00Z',
    updatedAt: '2026-01-04T00:00:00Z',
  },
  // Last month - Monthly
  {
    id: 'TS-006',
    employeeId: 'EMP-001',
    employeeName: 'John Doe',
    periodType: TimesheetPeriodType.MONTHLY,
    startDate: format(startOfMonth(subMonths(new Date(), 1)), 'yyyy-MM-dd'),
    endDate: format(endOfMonth(subMonths(new Date(), 1)), 'yyyy-MM-dd'),
    status: TimesheetStatus.APPROVED,
    entries: [],
    totalHours: 168,
    regularHours: 160,
    overtimeHours: 8,
    billableHours: 155,
    nonBillableHours: 13,
    hasWorkPlan: true,
    submittedAt: '2025-12-31T00:00:00Z',
    approvedBy: 'SUP-001',
    approvedAt: '2026-01-02T00:00:00Z',
    createdAt: '2025-12-01T00:00:00Z',
    updatedAt: '2026-01-02T00:00:00Z',
  },
  // 2 weeks ago - Weekly
  {
    id: 'TS-003',
    employeeId: 'EMP-001',
    employeeName: 'John Doe',
    periodType: TimesheetPeriodType.WEEKLY,
    startDate: format(startOfWeek(subWeeks(new Date(), 2)), 'yyyy-MM-dd'),
    endDate: format(endOfWeek(subWeeks(new Date(), 2)), 'yyyy-MM-dd'),
    status: TimesheetStatus.APPROVED,
    entries: [],
    totalHours: 38,
    regularHours: 38,
    overtimeHours: 0,
    billableHours: 36,
    nonBillableHours: 2,
    hasWorkPlan: true,
    submittedAt: '2025-12-27T00:00:00Z',
    approvedBy: 'SUP-001',
    approvedAt: '2025-12-28T00:00:00Z',
    createdAt: '2025-12-23T00:00:00Z',
    updatedAt: '2025-12-28T00:00:00Z',
  },
];

export function useTimesheetList() {
  const [timesheets] = useState<Timesheet[]>(MOCK_TIMESHEETS);
  const [selectedStatus, setSelectedStatus] = useState<TimesheetStatus | 'ALL'>(
    'ALL'
  );
  const [isLoading] = useState(false);

  // Filter timesheets
  const filteredTimesheets =
    selectedStatus === 'ALL'
      ? timesheets
      : timesheets.filter((ts) => ts.status === selectedStatus);

  // Calculate stats
  const stats = {
    total: timesheets.length,
    draft: timesheets.filter((ts) => ts.status === TimesheetStatus.DRAFT).length,
    submitted: timesheets.filter((ts) => ts.status === TimesheetStatus.SUBMITTED)
      .length,
    approved: timesheets.filter((ts) => ts.status === TimesheetStatus.APPROVED)
      .length,
    totalHoursThisWeek: timesheets
      .filter((ts) => ts.status !== TimesheetStatus.REJECTED)
      .reduce((sum, ts) => sum + ts.totalHours, 0),
  };

  return {
    timesheets: filteredTimesheets,
    selectedStatus,
    setSelectedStatus,
    isLoading,
    stats,
  };
}

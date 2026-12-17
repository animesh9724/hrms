/**
 * Page: Timesheet Detail
 * Hook for managing timesheet detail page state
 */

'use client';

import { useState, useCallback } from 'react';
import {
  Timesheet,
  TimeEntry,
  TimesheetStatus,
  TimesheetPeriodType,
  WorkPlanAllocation,
  WorkPlanStatus,
  TimeEntryType,
} from '@/entities/timesheet';
import { format, startOfWeek, endOfWeek, addDays, startOfMonth, endOfMonth, subMonths, subWeeks } from 'date-fns';

// Mock projects
const MOCK_PROJECTS = [
  { id: 'PRJ-001', name: 'HRMS Development' },
  { id: 'PRJ-002', name: 'Mobile App' },
  { id: 'PRJ-003', name: 'Website Redesign' },
  { id: 'PRJ-004', name: 'Infrastructure Upgrade' },
];

// Mock work plans
const MOCK_WORK_PLANS: WorkPlanAllocation[] = [
  {
    id: 'WP-001',
    employeeId: 'EMP-001',
    employeeName: 'John Doe',
    projectId: 'PRJ-001',
    projectName: 'HRMS Development',
    periodType: TimesheetPeriodType.WEEKLY,
    startDate: format(startOfWeek(new Date()), 'yyyy-MM-dd'),
    endDate: format(endOfWeek(new Date()), 'yyyy-MM-dd'),
    hoursPerWeek: 32,
    status: WorkPlanStatus.ACTIVE,
    createdBy: 'SUP-001',
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z',
  },
  {
    id: 'WP-002',
    employeeId: 'EMP-001',
    employeeName: 'John Doe',
    projectId: 'PRJ-002',
    projectName: 'Mobile App',
    periodType: TimesheetPeriodType.WEEKLY,
    startDate: format(startOfWeek(new Date()), 'yyyy-MM-dd'),
    endDate: format(endOfWeek(new Date()), 'yyyy-MM-dd'),
    hoursPerWeek: 8,
    status: WorkPlanStatus.ACTIVE,
    createdBy: 'SUP-001',
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z',
  },
];

// Mock time entries
const MOCK_ENTRIES: TimeEntry[] = [
  // Week 1
  {
    id: 'TE-001',
    date: format(addDays(startOfWeek(new Date()), 0), 'yyyy-MM-dd'),
    projectId: 'PRJ-001',
    projectName: 'HRMS Development',
    taskDescription: 'Implemented timesheet feature with work plan support',
    hoursWorked: 8,
    entryType: TimeEntryType.REGULAR,
    isBillable: true,
  },
  {
    id: 'TE-002',
    date: format(addDays(startOfWeek(new Date()), 1), 'yyyy-MM-dd'),
    projectId: 'PRJ-001',
    projectName: 'HRMS Development',
    taskDescription: 'Created timesheet grid widget and entry dialogs',
    hoursWorked: 6,
    entryType: TimeEntryType.REGULAR,
    isBillable: true,
  },
  {
    id: 'TE-003',
    date: format(addDays(startOfWeek(new Date()), 1), 'yyyy-MM-dd'),
    projectId: 'PRJ-002',
    projectName: 'Mobile App',
    taskDescription: 'Code review and bug fixes',
    hoursWorked: 2,
    entryType: TimeEntryType.REGULAR,
    isBillable: false,
  },
  {
    id: 'TE-004',
    date: format(addDays(startOfWeek(new Date()), 2), 'yyyy-MM-dd'),
    projectId: 'PRJ-001',
    projectName: 'HRMS Development',
    taskDescription: 'Testing and documentation',
    hoursWorked: 7,
    entryType: TimeEntryType.REGULAR,
    isBillable: true,
  },
  {
    id: 'TE-005',
    date: format(addDays(startOfWeek(new Date()), 2), 'yyyy-MM-dd'),
    projectId: 'PRJ-001',
    projectName: 'HRMS Development',
    taskDescription: 'Urgent production fix deployed after hours',
    hoursWorked: 2,
    entryType: TimeEntryType.OVERTIME,
    isBillable: true,
  },
  {
    id: 'TE-006',
    date: format(addDays(startOfWeek(new Date()), 3), 'yyyy-MM-dd'),
    projectId: 'PRJ-002',
    projectName: 'Mobile App',
    taskDescription: 'Team meeting and planning session',
    hoursWorked: 3,
    entryType: TimeEntryType.REGULAR,
    isBillable: false,
  },
  {
    id: 'TE-007',
    date: format(addDays(startOfWeek(new Date()), 3), 'yyyy-MM-dd'),
    projectId: 'PRJ-003',
    projectName: 'Website Redesign',
    taskDescription: 'Internal improvements and refactoring',
    hoursWorked: 2,
    entryType: TimeEntryType.OVERTIME,
    isBillable: false,
  },
  {
    id: 'TE-008',
    date: format(addDays(startOfWeek(new Date()), 4), 'yyyy-MM-dd'),
    projectId: 'PRJ-001',
    projectName: 'HRMS Development',
    taskDescription: 'API integration and testing',
    hoursWorked: 8,
    entryType: TimeEntryType.REGULAR,
    isBillable: true,
  },
  // Week 2
  {
    id: 'TE-009',
    date: format(addDays(startOfWeek(new Date()), 7), 'yyyy-MM-dd'),
    projectId: 'PRJ-001',
    projectName: 'HRMS Development',
    taskDescription: 'Database optimization',
    hoursWorked: 7,
    entryType: TimeEntryType.REGULAR,
    isBillable: true,
  },
  {
    id: 'TE-010',
    date: format(addDays(startOfWeek(new Date()), 8), 'yyyy-MM-dd'),
    projectId: 'PRJ-002',
    projectName: 'Mobile App',
    taskDescription: 'UI improvements',
    hoursWorked: 8,
    entryType: TimeEntryType.REGULAR,
    isBillable: true,
  },
  {
    id: 'TE-011',
    date: format(addDays(startOfWeek(new Date()), 9), 'yyyy-MM-dd'),
    projectId: 'PRJ-001',
    projectName: 'HRMS Development',
    taskDescription: 'Code review and merge',
    hoursWorked: 5,
    entryType: TimeEntryType.REGULAR,
    isBillable: true,
  },
  {
    id: 'TE-012',
    date: format(addDays(startOfWeek(new Date()), 9), 'yyyy-MM-dd'),
    projectId: 'PRJ-003',
    projectName: 'Website Redesign',
    taskDescription: 'Client meeting and requirements',
    hoursWorked: 2,
    entryType: TimeEntryType.REGULAR,
    isBillable: false,
  },
  {
    id: 'TE-013',
    date: format(addDays(startOfWeek(new Date()), 10), 'yyyy-MM-dd'),
    projectId: 'PRJ-002',
    projectName: 'Mobile App',
    taskDescription: 'Performance optimization',
    hoursWorked: 6,
    entryType: TimeEntryType.REGULAR,
    isBillable: true,
  },
  {
    id: 'TE-014',
    date: format(addDays(startOfWeek(new Date()), 10), 'yyyy-MM-dd'),
    projectId: 'PRJ-001',
    projectName: 'HRMS Development',
    taskDescription: 'Emergency bug fix after hours',
    hoursWorked: 3,
    entryType: TimeEntryType.OVERTIME,
    isBillable: true,
  },
  {
    id: 'TE-015',
    date: format(addDays(startOfWeek(new Date()), 11), 'yyyy-MM-dd'),
    projectId: 'PRJ-003',
    projectName: 'Website Redesign',
    taskDescription: 'Training new team member',
    hoursWorked: 4,
    entryType: TimeEntryType.REGULAR,
    isBillable: false,
  },
  // Week 3
  {
    id: 'TE-016',
    date: format(addDays(startOfWeek(new Date()), 14), 'yyyy-MM-dd'),
    projectId: 'PRJ-001',
    projectName: 'HRMS Development',
    taskDescription: 'Feature development',
    hoursWorked: 8,
    entryType: TimeEntryType.REGULAR,
    isBillable: true,
  },
  {
    id: 'TE-017',
    date: format(addDays(startOfWeek(new Date()), 15), 'yyyy-MM-dd'),
    projectId: 'PRJ-002',
    projectName: 'Mobile App',
    taskDescription: 'Bug fixing and testing',
    hoursWorked: 7,
    entryType: TimeEntryType.REGULAR,
    isBillable: true,
  },
  {
    id: 'TE-018',
    date: format(addDays(startOfWeek(new Date()), 16), 'yyyy-MM-dd'),
    projectId: 'PRJ-001',
    projectName: 'HRMS Development',
    taskDescription: 'Sprint planning and estimation',
    hoursWorked: 3,
    entryType: TimeEntryType.REGULAR,
    isBillable: false,
  },
  {
    id: 'TE-019',
    date: format(addDays(startOfWeek(new Date()), 16), 'yyyy-MM-dd'),
    projectId: 'PRJ-003',
    projectName: 'Website Redesign',
    taskDescription: 'Design review',
    hoursWorked: 5,
    entryType: TimeEntryType.REGULAR,
    isBillable: true,
  },
  {
    id: 'TE-020',
    date: format(addDays(startOfWeek(new Date()), 17), 'yyyy-MM-dd'),
    projectId: 'PRJ-002',
    projectName: 'Mobile App',
    taskDescription: 'Release preparation',
    hoursWorked: 8,
    entryType: TimeEntryType.REGULAR,
    isBillable: true,
  },
  {
    id: 'TE-021',
    date: format(addDays(startOfWeek(new Date()), 18), 'yyyy-MM-dd'),
    projectId: 'PRJ-001',
    projectName: 'HRMS Development',
    taskDescription: 'Documentation update',
    hoursWorked: 6,
    entryType: TimeEntryType.REGULAR,
    isBillable: true,
  },
  // Week 4
  {
    id: 'TE-022',
    date: format(addDays(startOfWeek(new Date()), 21), 'yyyy-MM-dd'),
    projectId: 'PRJ-003',
    projectName: 'Website Redesign',
    taskDescription: 'Frontend implementation',
    hoursWorked: 8,
    entryType: TimeEntryType.REGULAR,
    isBillable: true,
  },
  {
    id: 'TE-023',
    date: format(addDays(startOfWeek(new Date()), 22), 'yyyy-MM-dd'),
    projectId: 'PRJ-001',
    projectName: 'HRMS Development',
    taskDescription: 'Security audit',
    hoursWorked: 7,
    entryType: TimeEntryType.REGULAR,
    isBillable: true,
  },
  {
    id: 'TE-024',
    date: format(addDays(startOfWeek(new Date()), 23), 'yyyy-MM-dd'),
    projectId: 'PRJ-002',
    projectName: 'Mobile App',
    taskDescription: 'User acceptance testing',
    hoursWorked: 6,
    entryType: TimeEntryType.REGULAR,
    isBillable: true,
  },
  {
    id: 'TE-025',
    date: format(addDays(startOfWeek(new Date()), 23), 'yyyy-MM-dd'),
    projectId: 'PRJ-004',
    projectName: 'Infrastructure Upgrade',
    taskDescription: 'Server maintenance',
    hoursWorked: 2,
    entryType: TimeEntryType.OVERTIME,
    isBillable: false,
  },
  {
    id: 'TE-026',
    date: format(addDays(startOfWeek(new Date()), 24), 'yyyy-MM-dd'),
    projectId: 'PRJ-001',
    projectName: 'HRMS Development',
    taskDescription: 'Final testing and deployment',
    hoursWorked: 8,
    entryType: TimeEntryType.REGULAR,
    isBillable: true,
  },
  {
    id: 'TE-027',
    date: format(addDays(startOfWeek(new Date()), 25), 'yyyy-MM-dd'),
    projectId: 'PRJ-003',
    projectName: 'Website Redesign',
    taskDescription: 'Client presentation',
    hoursWorked: 4,
    entryType: TimeEntryType.REGULAR,
    isBillable: true,
  },
];

export function useTimesheetDetail(timesheetId: string) {
  // Determine timesheet type and dates based on ID
  let periodType = TimesheetPeriodType.WEEKLY;
  let startDate = format(startOfWeek(new Date()), 'yyyy-MM-dd');
  let endDate = format(endOfWeek(new Date()), 'yyyy-MM-dd');
  let status = TimesheetStatus.DRAFT;
  
  // Map timesheet IDs to their respective period types and dates
  if (timesheetId === 'TS-001') {
    // Current week - Weekly
    periodType = TimesheetPeriodType.WEEKLY;
    startDate = format(startOfWeek(new Date()), 'yyyy-MM-dd');
    endDate = format(endOfWeek(new Date()), 'yyyy-MM-dd');
    status = TimesheetStatus.DRAFT;
  } else if (timesheetId === 'TS-004') {
    // Current bi-weekly period
    periodType = TimesheetPeriodType.BI_WEEKLY;
    startDate = format(startOfWeek(new Date()), 'yyyy-MM-dd');
    endDate = format(addDays(endOfWeek(new Date()), 7), 'yyyy-MM-dd');
    status = TimesheetStatus.SUBMITTED;
  } else if (timesheetId === 'TS-005') {
    // Current month - Monthly
    periodType = TimesheetPeriodType.MONTHLY;
    startDate = format(startOfMonth(new Date()), 'yyyy-MM-dd');
    endDate = format(endOfMonth(new Date()), 'yyyy-MM-dd');
    status = TimesheetStatus.DRAFT;
  } else if (timesheetId === 'TS-002') {
    // Last week - Weekly
    periodType = TimesheetPeriodType.WEEKLY;
    startDate = format(startOfWeek(subWeeks(new Date(), 1)), 'yyyy-MM-dd');
    endDate = format(endOfWeek(subWeeks(new Date(), 1)), 'yyyy-MM-dd');
    status = TimesheetStatus.APPROVED;
  } else if (timesheetId === 'TS-006') {
    // Last month - Monthly
    periodType = TimesheetPeriodType.MONTHLY;
    startDate = format(startOfMonth(subMonths(new Date(), 1)), 'yyyy-MM-dd');
    endDate = format(endOfMonth(subMonths(new Date(), 1)), 'yyyy-MM-dd');
    status = TimesheetStatus.APPROVED;
  } else if (timesheetId === 'TS-003') {
    // 2 weeks ago - Weekly
    periodType = TimesheetPeriodType.WEEKLY;
    startDate = format(startOfWeek(subWeeks(new Date(), 2)), 'yyyy-MM-dd');
    endDate = format(endOfWeek(subWeeks(new Date(), 2)), 'yyyy-MM-dd');
    status = TimesheetStatus.APPROVED;
  }

  const [timesheet, setTimesheet] = useState<Timesheet>({
    id: timesheetId,
    employeeId: 'EMP-001',
    employeeName: 'John Doe',
    periodType,
    startDate,
    endDate,
    status,
    entries: MOCK_ENTRIES,
    totalHours: 155,
    regularHours: 145,
    overtimeHours: 10,
    billableHours: 135,
    nonBillableHours: 20,
    hasWorkPlan: true,
    workPlanAllocations: MOCK_WORK_PLANS,
    createdAt: '2026-01-06T00:00:00Z',
    updatedAt: '2026-01-09T00:00:00Z',
  });

  const [isLoading, setIsLoading] = useState(false);

  const addEntry = useCallback((newEntry: TimeEntry) => {
    setTimesheet((prev) => {
      const entries = [...prev.entries, newEntry];
      const totalHours = entries.reduce((sum, e) => sum + e.hoursWorked, 0);
      const regularHours = entries
        .filter((e) => e.entryType === TimeEntryType.REGULAR)
        .reduce((sum, e) => sum + e.hoursWorked, 0);
      const overtimeHours = entries
        .filter((e) => e.entryType === TimeEntryType.OVERTIME)
        .reduce((sum, e) => sum + e.hoursWorked, 0);
      const billableHours = entries
        .filter((e) => e.isBillable)
        .reduce((sum, e) => sum + e.hoursWorked, 0);

      return {
        ...prev,
        entries,
        totalHours,
        regularHours,
        overtimeHours,
        billableHours,
        nonBillableHours: totalHours - billableHours,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const updateEntry = useCallback((updatedEntry: TimeEntry) => {
    setTimesheet((prev) => {
      const entries = prev.entries.map((e) =>
        e.id === updatedEntry.id ? updatedEntry : e
      );
      const totalHours = entries.reduce((sum, e) => sum + e.hoursWorked, 0);
      const regularHours = entries
        .filter((e) => e.entryType === TimeEntryType.REGULAR)
        .reduce((sum, e) => sum + e.hoursWorked, 0);
      const overtimeHours = entries
        .filter((e) => e.entryType === TimeEntryType.OVERTIME)
        .reduce((sum, e) => sum + e.hoursWorked, 0);
      const billableHours = entries
        .filter((e) => e.isBillable)
        .reduce((sum, e) => sum + e.hoursWorked, 0);

      return {
        ...prev,
        entries,
        totalHours,
        regularHours,
        overtimeHours,
        billableHours,
        nonBillableHours: totalHours - billableHours,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const deleteEntry = useCallback((entryId: string) => {
    setTimesheet((prev) => {
      const entries = prev.entries.filter((e) => e.id !== entryId);
      const totalHours = entries.reduce((sum, e) => sum + e.hoursWorked, 0);
      const regularHours = entries
        .filter((e) => e.entryType === TimeEntryType.REGULAR)
        .reduce((sum, e) => sum + e.hoursWorked, 0);
      const overtimeHours = entries
        .filter((e) => e.entryType === TimeEntryType.OVERTIME)
        .reduce((sum, e) => sum + e.hoursWorked, 0);
      const billableHours = entries
        .filter((e) => e.isBillable)
        .reduce((sum, e) => sum + e.hoursWorked, 0);

      return {
        ...prev,
        entries,
        totalHours,
        regularHours,
        overtimeHours,
        billableHours,
        nonBillableHours: totalHours - billableHours,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const submitTimesheet = useCallback(async () => {
    setIsLoading(true);
    try {
      // TODO: API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setTimesheet((prev) => ({
        ...prev,
        status: TimesheetStatus.SUBMITTED,
        submittedAt: new Date().toISOString(),
      }));
    } catch (error) {
      console.error('Failed to submit timesheet:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    timesheet,
    projects: MOCK_PROJECTS,
    isLoading,
    addEntry,
    updateEntry,
    deleteEntry,
    submitTimesheet,
  };
}

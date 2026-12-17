// widgets/timesheet-grid/model/calculations.ts

import {
  addWeeks,
  eachDayOfInterval,
  endOfWeek,
  format,
  isToday,
  isWeekend,
  startOfWeek,
} from 'date-fns';

import {
  TimeEntry,
  Timesheet,
  WorkPlanAllocation,
} from '@/entities/timesheet';

import {
  DayColumn,
  ProjectBreakdown,
  ProjectHours,
} from '@/entities/timesheet/model/types';

/* -------------------------------------------------------------------------- */
/*                                   WEEK                                     */
/* -------------------------------------------------------------------------- */

export function getWeekDates(
  startDate: string,
  weekOffset: number,
): Date[] {
  const periodStart = new Date(startDate);

  const weekStart = startOfWeek(
    addWeeks(periodStart, weekOffset),
  );

  return eachDayOfInterval({
    start: weekStart,
    end: endOfWeek(weekStart),
  }).slice(0, 7);
}

export function canNavigatePrevious(
  weekOffset: number,
) {
  return weekOffset > 0;
}

export function canNavigateNext(
  dates: Date[],
  periodEnd: string,
) {
  const nextWeek = addWeeks(dates[0], 1);

  return nextWeek <= new Date(periodEnd);
}

export function createDayColumns(
  dates: Date[],
): DayColumn[] {
  return dates.map((date) => ({
    date,
    label: format(date, 'EEEE'),
    shortLabel: format(date, 'EEE'),
    isWeekend: isWeekend(date),
    isToday: isToday(date),
  }));
}

/* -------------------------------------------------------------------------- */
/*                                PROJECTS                                    */
/* -------------------------------------------------------------------------- */

export function getProjects(
  timesheet: Timesheet,
  workPlans: WorkPlanAllocation[],
) {
  const projectsFromEntries = Array.from(
    new Set(timesheet.entries.map((e) => e.projectId)),
  ).map((projectId) => {
    const entry = timesheet.entries.find(
      (e) => e.projectId === projectId,
    );

    return {
      id: projectId,
      name: entry?.projectName ?? 'Unknown Project',
    };
  });

  const projectsFromPlans = workPlans.map((wp) => ({
    id: wp.projectId,
    name: wp.projectName ?? 'Unknown Project',
  }));

  return Array.from(
    new Map(
      [...projectsFromEntries, ...projectsFromPlans].map(
        (p) => [p.id, p],
      ),
    ).values(),
  );
}

export function getWorkPlan(
  projectId: string,
  workPlans: WorkPlanAllocation[],
) {
  return workPlans.find(
    (wp) => wp.projectId === projectId,
  );
}

/* -------------------------------------------------------------------------- */
/*                                 ENTRIES                                    */
/* -------------------------------------------------------------------------- */

export function getEntriesForProjectDate(
  entries: TimeEntry[],
  projectId: string,
  date: Date,
) {
  const dateStr = format(date, 'yyyy-MM-dd');

  return entries.filter(
    (entry) =>
      entry.projectId === projectId &&
      entry.date === dateStr,
  );
}

export function getEntriesForWeek(
  entries: TimeEntry[],
  dates: Date[],
) {
  const weekDates = dates.map((d) =>
    format(d, 'yyyy-MM-dd'),
  );

  return entries.filter((entry) =>
    weekDates.includes(entry.date),
  );
}

/* -------------------------------------------------------------------------- */
/*                                  TOTALS                                    */
/* -------------------------------------------------------------------------- */

export function getTotalHoursForDate(
  entries: TimeEntry[],
  date: Date,
) {
  const dateStr = format(date, 'yyyy-MM-dd');

  return entries
    .filter((e) => e.date === dateStr)
    .reduce(
      (total, entry) =>
        total + entry.hoursWorked,
      0,
    );
}

export function getTotalHoursForProject(
  entries: TimeEntry[],
  projectId: string,
  dates: Date[],
) {
  const weekDates = dates.map((date) =>
    format(date, 'yyyy-MM-dd'),
  );

  return entries
    .filter(
      (entry) =>
        entry.projectId === projectId &&
        weekDates.includes(entry.date),
    )
    .reduce(
      (total, entry) =>
        total + entry.hoursWorked,
      0,
    );
}

export function buildProjectHours(
  projectId: string,
  projectName: string,
  workPlan: WorkPlanAllocation | undefined,
  actualHours: number,
): ProjectHours {
  const plannedHours =
    workPlan?.hoursPerWeek ?? 0;

  return {
    projectId,
    projectName,
    plannedHours,
    actualHours,
    percentage:
      plannedHours > 0
        ? Math.round(
            (actualHours / plannedHours) * 100,
          )
        : 0,
  };
}

/* -------------------------------------------------------------------------- */
/*                            WEEK SUMMARY                                    */
/* -------------------------------------------------------------------------- */

import {
  TimeEntryType,
  Timesheet,
} from '@/entities/timesheet';

import {
  ProjectBreakdown,
  WeekSummary,
} from '@/entities/timesheet/model/types';

export function getWeekSummary(
  timesheet: Timesheet,
  weekEntries = timesheet.entries,
): WeekSummary {
  const totalHours = weekEntries.reduce(
    (sum, entry) => sum + entry.hoursWorked,
    0,
  );

  const billableHours = weekEntries
    .filter((entry) => entry.isBillable)
    .reduce((sum, entry) => sum + entry.hoursWorked, 0);

  const overtimeHours = weekEntries
    .filter(
      (entry) =>
        entry.entryType === TimeEntryType.OVERTIME,
    )
    .reduce((sum, entry) => sum + entry.hoursWorked, 0);

  const regularHours = weekEntries
    .filter(
      (entry) =>
        entry.entryType === TimeEntryType.REGULAR,
    )
    .reduce((sum, entry) => sum + entry.hoursWorked, 0);

  const expectedHours =
    timesheet.workPlanAllocations?.reduce(
      (sum, plan) => sum + (plan.hoursPerWeek ?? 0),
      0,
    ) ?? 0;

  const variance =
    expectedHours > 0
      ? totalHours - expectedHours
      : 0;

  const compliancePercentage =
    expectedHours > 0
      ? (totalHours / expectedHours) * 100
      : 100;

  return {
    totalHours,
    billableHours,
    overtimeHours,
    regularHours,
    expectedHours,
    variance,
    compliancePercentage,
  };
}

/* -------------------------------------------------------------------------- */
/*                         PROJECT BREAKDOWN                                  */
/* -------------------------------------------------------------------------- */

export function getProjectBreakdown(
  entries: TimeEntry[],
): ProjectBreakdown[] {
  const totalHours = entries.reduce(
    (sum, entry) => sum + entry.hoursWorked,
    0,
  );

  const grouped = new Map<
    string,
    ProjectBreakdown
  >();

  entries.forEach((entry) => {
    const existing = grouped.get(entry.projectId);

    if (existing) {
      existing.hours += entry.hoursWorked;
      return;
    }

    grouped.set(entry.projectId, {
      projectId: entry.projectId,
      projectName:
        entry.projectName ??
        'Unknown Project',
      hours: entry.hoursWorked,
      percentage: 0,
    });
  });

  return Array.from(grouped.values()).map(
    (project) => ({
      ...project,
      percentage:
        totalHours > 0
          ? (project.hours / totalHours) * 100
          : 0,
    }),
  );
}

/* -------------------------------------------------------------------------- */
/*                          COMPLIANCE                                        */
/* -------------------------------------------------------------------------- */

export function getComplianceStatus(
  summary: WeekSummary,
) {
  return {
    meetsWorkPlan:
      summary.expectedHours === 0
        ? true
        : summary.totalHours >=
          summary.expectedHours,

    expectedHours:
      summary.expectedHours,

    actualHours:
      summary.totalHours,

    variance:
      summary.variance,
  };
}

/* -------------------------------------------------------------------------- */
/*                             METRICS                                        */
/* -------------------------------------------------------------------------- */

export function getBillablePercentage(
  summary: WeekSummary,
) {
  if (summary.totalHours === 0)
    return 0;

  return Math.round(
    (summary.billableHours /
      summary.totalHours) *
      100,
  );
}

export function getRegularPercentage(
  summary: WeekSummary,
) {
  if (summary.totalHours === 0)
    return 0;

  return Math.round(
    (summary.regularHours /
      summary.totalHours) *
      100,
  );
}

export function getOvertimePercentage(
  summary: WeekSummary,
) {
  if (summary.totalHours === 0)
    return 0;

  return Math.round(
    (summary.overtimeHours /
      summary.totalHours) *
      100,
  );
}

/* -------------------------------------------------------------------------- */
/*                        DASHBOARD MODEL                                     */
/* -------------------------------------------------------------------------- */

export function buildDashboardModel(
  timesheet: Timesheet,
  weekEntries: TimeEntry[],
) {
  const summary = getWeekSummary(
    timesheet,
    weekEntries,
  );

  const projectBreakdown =
    getProjectBreakdown(weekEntries);

  return {
    summary,

    projectBreakdown,

    compliance:
      getComplianceStatus(summary),

    metrics: {
      billable:
        getBillablePercentage(summary),

      regular:
        getRegularPercentage(summary),

      overtime:
        getOvertimePercentage(summary),
    },
  };
}
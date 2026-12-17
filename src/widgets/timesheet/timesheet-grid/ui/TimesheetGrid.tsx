/**
 * Widget: Timesheet Grid
 * Calendar-based timesheet entry grid with project rows
 */

'use client';

import { useState } from 'react';
import { Timesheet, TimeEntry, WorkPlanAllocation, TimeEntryType, TimesheetPeriodType } from '@/entities/timesheet';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import { Badge } from '@/shared/ui/badge';
import { Progress } from '@/shared/ui/progress';
import { Plus, Info, AlertCircle, Edit2, Trash2, ChevronLeft, ChevronRight, Clock, DollarSign, Zap, AlertTriangle } from 'lucide-react';
import { format, eachDayOfInterval, isWeekend, addWeeks, startOfWeek, endOfWeek } from 'date-fns';
import { cn } from '@/shared/lib/utils';

interface TimesheetGridProps {
  timesheet: Timesheet;
  onAddEntry: (projectId: string, date: string) => void;
  onEditEntry: (entry: TimeEntry) => void;
  onDeleteEntry?: (entryId: string) => void;
  workPlans?: WorkPlanAllocation[];
  readOnly?: boolean;
}

export function TimesheetGrid({
  timesheet,
  onAddEntry,
  onEditEntry,
  onDeleteEntry,
  workPlans = [],
  readOnly = false,
}: TimesheetGridProps) {
  // Week navigation - for all period types
  const [currentWeekOffset, setCurrentWeekOffset] = useState(0);

  // Calculate period dates
  const periodStart = new Date(timesheet.startDate);
  const periodEnd = new Date(timesheet.endDate);
  
  // Calculate current week to display based on offset
  const currentWeekStart = startOfWeek(addWeeks(periodStart, currentWeekOffset));
  const currentWeekEnd = endOfWeek(currentWeekStart);
  
  // Get 7 days for current week view
  const dates = eachDayOfInterval({
    start: currentWeekStart,
    end: currentWeekEnd,
  }).slice(0, 7);

  // Check if we can navigate
  const canGoPrev = currentWeekOffset > 0;
  const nextWeekStart = addWeeks(currentWeekStart, 1);
  const canGoNext = nextWeekStart <= periodEnd;

  // Get unique projects from entries and work plans
  const projectsFromEntries = Array.from(
    new Set(timesheet.entries.map((e) => e.projectId))
  ).map((projectId) => {
    const entry = timesheet.entries.find((e) => e.projectId === projectId);
    return {
      id: projectId,
      name: entry?.projectName || 'Unknown Project',
    };
  });

  const projectsFromWorkPlans = workPlans.map((wp) => ({
    id: wp.projectId,
    name: wp.projectName || 'Unknown Project',
  }));

  const allProjects = Array.from(
    new Map(
      [...projectsFromEntries, ...projectsFromWorkPlans].map((p) => [p.id, p])
    ).values()
  );

  // Get entries for a specific project and date
  const getEntriesForProjectDate = (projectId: string, date: Date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    return timesheet.entries.filter(
      (e) => e.projectId === projectId && e.date === dateStr
    );
  };

  // Get total hours for a date
  const getTotalHoursForDate = (date: Date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    return timesheet.entries
      .filter((e) => e.date === dateStr)
      .reduce((sum, e) => sum + e.hoursWorked, 0);
  };

  // Get total hours for a project (for current week only)
  const getTotalHoursForProject = (projectId: string) => {
    const weekDates = dates.map(d => format(d, 'yyyy-MM-dd'));
    return timesheet.entries
      .filter((e) => e.projectId === projectId && weekDates.includes(e.date))
      .reduce((sum, e) => sum + e.hoursWorked, 0);
  };

  // Get work plan for project
  const getWorkPlan = (projectId: string) => {
    return workPlans.find((wp) => wp.projectId === projectId);
  };

  // Get current week's entries only
  const weekDates = dates.map(d => format(d, 'yyyy-MM-dd'));
  const currentWeekEntries = timesheet.entries.filter(e => weekDates.includes(e.date));

  // Calculate current week summary stats
  const currentWeekTotalHours = currentWeekEntries.reduce((sum, e) => sum + e.hoursWorked, 0);
  const currentWeekBillableHours = currentWeekEntries
    .filter(e => e.isBillable)
    .reduce((sum, e) => sum + e.hoursWorked, 0);
  const currentWeekOvertimeHours = currentWeekEntries
    .filter(e => e.entryType === TimeEntryType.OVERTIME)
    .reduce((sum, e) => sum + e.hoursWorked, 0);
  const currentWeekRegularHours = currentWeekEntries
    .filter(e => e.entryType === TimeEntryType.REGULAR)
    .reduce((sum, e) => sum + e.hoursWorked, 0);

  // Calculate project breakdown for current week
  const projectBreakdown = Object.values(
    currentWeekEntries.reduce((acc, entry) => {
      if (!acc[entry.projectId]) {
        acc[entry.projectId] = {
          projectId: entry.projectId,
          projectName: entry.projectName || 'Unknown',
          hours: 0,
        };
      }
      acc[entry.projectId]!.hours += entry.hoursWorked;
      return acc;
    }, {} as Record<string, { projectId: string; projectName: string; hours: number }>)
  ).map((project) => ({
    ...project,
    percentage: currentWeekTotalHours > 0 ? (project.hours / currentWeekTotalHours) * 100 : 0,
  }));

  // Work plan compliance for current week
  const expectedHours =
    timesheet.workPlanAllocations?.reduce((sum, wp) => {
      return sum + (wp.hoursPerWeek || 0);
    }, 0) || 0;

  const variance = expectedHours > 0 ? currentWeekTotalHours - expectedHours : 0;
  const compliancePercentage =
    expectedHours > 0 ? (currentWeekTotalHours / expectedHours) * 100 : 100;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Timesheet Entry</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              {timesheet.periodType === TimesheetPeriodType.MONTHLY ? (
                <>
                  {format(periodStart, 'MMMM yyyy')}
                  {dates.length > 0 && ` - Week ${currentWeekOffset + 1} (${format(dates[0]!, 'MMM d')} - ${format(dates[dates.length - 1]!, 'MMM d')})`}
                </>
              ) : timesheet.periodType === TimesheetPeriodType.BI_WEEKLY ? (
                <>
                  {format(periodStart, 'MMM d')} - {format(periodEnd, 'MMM d, yyyy')}
                  {currentWeekOffset > 0 && ` - Week ${currentWeekOffset + 1}`}
                </>
              ) : (
                dates.length > 0 && `${format(dates[0]!, 'MMM d')} - ${format(dates[dates.length - 1]!, 'MMM d, yyyy')}`
              )}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge
              variant={
                timesheet.status === 'APPROVED'
                  ? 'default'
                  : timesheet.status === 'REJECTED'
                  ? 'destructive'
                  : 'secondary'
              }
            >
              {timesheet.status}
            </Badge>
            {workPlans.length > 0 && (
              <Badge variant="outline" className="gap-1">
                <Info className="h-3 w-3" />
                {workPlans.length} Work Plan{workPlans.length > 1 ? 's' : ''}
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Summary Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-muted/30 rounded-lg">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              Total Hours
            </div>
            <div className="text-xl font-bold">{currentWeekTotalHours}h</div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <DollarSign className="h-3.5 w-3.5" />
              Billable
            </div>
            <div className="text-xl font-bold">{currentWeekBillableHours}h</div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Zap className="h-3.5 w-3.5" />
              Overtime
            </div>
            <div className="text-xl font-bold">{currentWeekOvertimeHours}h</div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              Regular
            </div>
            <div className="text-xl font-bold">{currentWeekRegularHours}h</div>
          </div>
        </div>

        {/* Work Plan Compliance */}
        {timesheet.hasWorkPlan && expectedHours > 0 && (
          <div className="space-y-2 p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Work Plan Compliance</span>
              <span className="font-medium">
                {currentWeekTotalHours}h / {expectedHours}h
              </span>
            </div>
            <Progress value={Math.min(compliancePercentage, 100)} />
            {variance !== 0 && (
              <div className="flex items-center gap-2 text-xs">
                <AlertTriangle className="h-3 w-3" />
                <span className={variance > 0 ? 'text-primary' : 'text-destructive'}>
                  {Math.abs(variance)}h {variance > 0 ? 'over' : 'under'} allocation
                </span>
              </div>
            )}
          </div>
        )}

        {/* Project Breakdown */}
        {projectBreakdown.length > 0 && (
          <div className="space-y-2">
            <div className="text-sm font-medium">Project Breakdown</div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
              {projectBreakdown.map((project) => (
                <div key={project.projectId} className="p-2 bg-muted/30 rounded text-xs">
                  <div className="font-medium truncate">{project.projectName}</div>
                  <div className="text-muted-foreground">
                    {project.hours}h ({project.percentage.toFixed(0)}%)
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Timesheet Grid */}
        {allProjects.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <AlertCircle className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p className="font-medium">No projects assigned</p>
            <p className="text-sm mt-1">
              {workPlans.length === 0
                ? 'Contact your supervisor to set up a work plan or start entering time directly.'
                : 'Start adding time entries for your assigned projects.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            {/* Header Row */}
            <div className="grid gap-1.5 mb-2" style={{ gridTemplateColumns: `160px repeat(7, 80px) 80px` }}>
              <div className="font-medium text-sm text-muted-foreground px-2">
                Project
              </div>
              {dates.map((date) => (
                <div
                  key={date.toISOString()}
                  className={cn(
                    'text-center text-xs px-1',
                    isWeekend(date) && 'text-muted-foreground'
                  )}
                >
                  <div className="font-medium">{format(date, 'EEE')}</div>
                  <div className="text-xs">{format(date, 'MMM d')}</div>
                </div>
              ))}
              <div className="flex flex-col items-center gap-1">
                <div className="flex items-center gap-1">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 cursor-pointer"
                    onClick={() => setCurrentWeekOffset(currentWeekOffset - 1)}
                    disabled={!canGoPrev}
                    title="Previous week"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 cursor-pointer"
                    onClick={() => setCurrentWeekOffset(currentWeekOffset + 1)}
                    disabled={!canGoNext}
                    title="Next week"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
                <div className="font-medium text-sm text-muted-foreground text-center">
                  Total
                </div>
              </div>
            </div>

            {/* Project Rows */}
            {allProjects.map((project) => {
              const workPlan = getWorkPlan(project.id);
              const totalHours = getTotalHoursForProject(project.id);
              
              // Calculate planned hours for current week
              const plannedHours = workPlan?.hoursPerWeek || 0;
              const percentage = plannedHours > 0 ? Math.round((totalHours / plannedHours) * 100) : 0;

              return (
                <div
                  key={project.id}
                  className="grid gap-1.5 mb-2 items-start"
                  style={{ gridTemplateColumns: `160px repeat(7, 80px) 80px` }}
                >
                  {/* Project Name */}
                  <div className="px-2 py-1.5">
                    <div className="font-medium text-sm truncate">{project.name}</div>
                    {workPlan ? (
                      <div className="flex items-center gap-1 mt-1">
                        <span className="text-xs text-muted-foreground">
                          {totalHours}h / {plannedHours}h
                        </span>
                        <Badge 
                          variant={percentage >= 100 ? 'default' : percentage >= 80 ? 'secondary' : 'destructive'}
                          className="text-xs"
                        >
                          {percentage}%
                        </Badge>
                      </div>
                    ) : (
                      <span className="text-xs text-muted-foreground mt-1 block">
                        {totalHours}h (No plan)
                      </span>
                    )}
                  </div>

                  {/* Date Cells */}
                  {dates.map((date) => {
                    const entries = getEntriesForProjectDate(project.id, date);
                    const totalHoursForDate = entries.reduce(
                      (sum, e) => sum + e.hoursWorked,
                      0
                    );

                    return (
                      <div
                        key={date.toISOString()}
                        className={cn(
                          'border rounded min-h-[120px] p-2 flex flex-col',
                          isWeekend(date) && 'bg-muted/30',
                          entries.length > 0 && 'bg-accent/50 border-primary/20'
                        )}
                      >
                        <div className="flex-1 space-y-1">
                          {entries.map((entry) => {
                            // Determine dot color based on type and billable status
                            const isRegular = entry.entryType === 'REGULAR';
                            const isBillable = entry.isBillable;
                            
                            let dotColor = '';
                            
                            if (isRegular && isBillable) {
                              dotColor = 'bg-primary';
                            } else if (isRegular && !isBillable) {
                              dotColor = 'bg-muted-foreground';
                            } else if (!isRegular && isBillable) {
                              dotColor = 'bg-accent';
                            } else {
                              dotColor = 'bg-destructive';
                            }

                            return (
                              <div
                                key={entry.id}
                                className="group flex items-center justify-between text-sm bg-card rounded px-1.5 py-1 hover:bg-card/80"
                              >
                                <div className="flex items-center gap-1.5">
                                  <div className={cn('h-2 w-2 rounded-full', dotColor)} />
                                  <span className="font-medium">
                                    {entry.hoursWorked}h
                                  </span>
                                </div>
                                {!readOnly && (
                                  <div className="opacity-0 group-hover:opacity-100 flex gap-0.5">
                                    <Button
                                      variant="ghost"
                                      size="icon"
                                      className="h-5 w-5"
                                      onClick={() => onEditEntry(entry)}
                                    >
                                      <Edit2 className="h-3 w-3" />
                                    </Button>
                                    {onDeleteEntry && (
                                      <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-5 w-5 text-destructive"
                                        onClick={() => onDeleteEntry(entry.id)}
                                      >
                                        <Trash2 className="h-3 w-3" />
                                      </Button>
                                    )}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                        
                        {/* Always show + icon */}
                        {!readOnly && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="w-full mt-1 hover:bg-accent/30 p-1 flex items-center justify-center"
                            onClick={() =>
                              onAddEntry(project.id, format(date, 'yyyy-MM-dd'))
                            }
                          >
                            <Plus className="h-4 w-4 text-muted-foreground" />
                          </Button>
                        )}
                      </div>
                    );
                  })}

                  {/* Total Column */}
                  <div className="border rounded p-1.5 bg-muted/30 text-center">
                    <div className="text-sm font-bold">{totalHours}h</div>
                  </div>
                </div>
              );
            })}

            {/* Total Row */}
            <div
              className="grid gap-1.5 mt-4 pt-2 border-t"
              style={{ gridTemplateColumns: `160px repeat(7, 80px) 80px` }}
            >
              <div className="px-2 py-1.5 font-medium text-sm">Daily Total</div>
              {dates.map((date) => {
                const totalHours = getTotalHoursForDate(date);
                return (
                  <div
                    key={date.toISOString()}
                    className={cn(
                      'text-center py-1.5 font-bold text-sm',
                      totalHours > 8 && 'text-primary',
                      totalHours > 10 && 'text-destructive'
                    )}
                  >
                    {totalHours > 0 ? `${totalHours}h` : '-'}
                  </div>
                );
              })}
              <div className="text-center py-1.5 font-bold text-sm bg-muted/50 rounded">
                {currentWeekTotalHours}h
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

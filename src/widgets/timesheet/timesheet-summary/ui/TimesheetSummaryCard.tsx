/**
 * Widget: Timesheet Summary Card
 * Displays timesheet summary and statistics
 */

'use client';

import { Timesheet } from '@/entities/timesheet';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Badge } from '@/shared/ui/badge';
import { Progress } from '@/shared/ui/progress';
import { Clock, DollarSign, Zap, AlertTriangle } from 'lucide-react';

interface TimesheetSummaryCardProps {
  timesheet: Timesheet;
}

export function TimesheetSummaryCard({ timesheet }: TimesheetSummaryCardProps) {
  // Calculate project breakdown
  const projectBreakdown = Object.values(
    timesheet.entries.reduce((acc, entry) => {
      if (!acc[entry.projectId]) {
        acc[entry.projectId] = {
          projectId: entry.projectId,
          projectName: entry.projectName || 'Unknown',
          hours: 0,
        };
      }
      acc[entry.projectId].hours += entry.hoursWorked;
      return acc;
    }, {} as Record<string, { projectId: string; projectName: string; hours: number }>)
  ).map((project) => ({
    ...project,
    percentage: (project.hours / timesheet.totalHours) * 100,
  }));

  // Work plan compliance
  const expectedHours =
    timesheet.workPlanAllocations?.reduce((sum, wp) => {
      return sum + (wp.hoursPerWeek || wp.hoursPerMonth || 0);
    }, 0) || 0;

  const variance = expectedHours > 0 ? timesheet.totalHours - expectedHours : 0;
  const compliancePercentage =
    expectedHours > 0 ? (timesheet.totalHours / expectedHours) * 100 : 100;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Total Hours Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              Total Hours
            </div>
            <div className="text-2xl font-bold">{timesheet.totalHours}h</div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Zap className="h-4 w-4" />
              Overtime
            </div>
            <div className="text-2xl font-bold">{timesheet.overtimeHours}h</div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <DollarSign className="h-4 w-4" />
              Billable
            </div>
            <div className="text-2xl font-bold">{timesheet.billableHours}h</div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              Regular
            </div>
            <div className="text-2xl font-bold">{timesheet.regularHours}h</div>
          </div>
        </div>

        {/* Work Plan Compliance */}
        {timesheet.hasWorkPlan && expectedHours > 0 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Work Plan Compliance</span>
              <span className="font-medium">
                {timesheet.totalHours}h / {expectedHours}h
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
          <div className="space-y-3">
            <div className="text-sm font-medium">Project Breakdown</div>
            <div className="space-y-2">
              {projectBreakdown.map((project) => (
                <div key={project.projectId} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground truncate">
                      {project.projectName}
                    </span>
                    <span className="font-medium">
                      {project.hours}h ({project.percentage.toFixed(0)}%)
                    </span>
                  </div>
                  <Progress value={project.percentage} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Status */}
        <div className="pt-4 border-t">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Status</span>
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
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

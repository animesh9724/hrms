/**
 * Widget: Work Plan Card
 * Displays active work plan for an employee
 */

'use client';

import { WorkPlanAllocation, WORK_PLAN_STATUS_LABELS } from '@/entities/timesheet';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import { Calendar, Clock, Edit2, Trash2 } from 'lucide-react';
import { format } from 'date-fns';

interface WorkPlanCardProps {
  workPlan: WorkPlanAllocation;
  onEdit?: () => void;
  onDelete?: () => void;
  readOnly?: boolean;
}

export function WorkPlanCard({
  workPlan,
  onEdit,
  onDelete,
  readOnly = false,
}: WorkPlanCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-base">{workPlan.projectName}</CardTitle>
            <p className="text-sm text-muted-foreground">
              {workPlan.employeeName}
            </p>
          </div>
          <Badge
            variant={
              workPlan.status === 'ACTIVE'
                ? 'default'
                : workPlan.status === 'EXPIRED'
                ? 'destructive'
                : 'secondary'
            }
          >
            {WORK_PLAN_STATUS_LABELS[workPlan.status]}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Period */}
        <div className="flex items-center gap-2 text-sm">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">Period:</span>
          <span className="font-medium">
            {format(new Date(workPlan.startDate), 'MMM d, yyyy')} -{' '}
            {format(new Date(workPlan.endDate), 'MMM d, yyyy')}
          </span>
        </div>

        {/* Allocation */}
        <div className="flex items-center gap-2 text-sm">
          <Clock className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">Allocation:</span>
          <span className="font-medium">
            {workPlan.hoursPerWeek && `${workPlan.hoursPerWeek} hours/week`}
            {workPlan.daysPerWeek && `${workPlan.daysPerWeek} days/week`}
            {workPlan.hoursPerMonth && `${workPlan.hoursPerMonth} hours/month`}
            {workPlan.daysPerMonth && `${workPlan.daysPerMonth} days/month`}
          </span>
        </div>

        {/* Notes */}
        {workPlan.notes && (
          <div className="text-sm">
            <span className="text-muted-foreground">Notes:</span>
            <p className="mt-1 text-muted-foreground">{workPlan.notes}</p>
          </div>
        )}

        {/* Actions */}
        {!readOnly && (
          <div className="flex gap-2 pt-2 border-t">
            {onEdit && (
              <Button variant="outline" size="sm" onClick={onEdit}>
                <Edit2 className="h-4 w-4 mr-2" />
                Edit
              </Button>
            )}
            {onDelete && (
              <Button
                variant="outline"
                size="sm"
                onClick={onDelete}
                className="text-destructive hover:text-destructive"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

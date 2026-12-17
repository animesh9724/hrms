'use client';

import {
  AlertTriangle,
  CheckCircle2,
  Clock3,
  TrendingUp,
} from 'lucide-react';

import { Card } from '@/shared/ui/card';
import { Progress } from '@/shared/ui/progress';
import { Badge } from '@/shared/ui/badge';
import { cn } from '@/shared/lib/utils';

interface WorkPlanComplianceProps {
  expectedHours: number;
  actualHours: number;
  variance: number;
  compliancePercentage: number;
}

export function WorkPlanCompliance({
  expectedHours,
  actualHours,
  variance,
  compliancePercentage,
}: WorkPlanComplianceProps) {
  if (expectedHours <= 0) {
    return null;
  }

  const completed = actualHours >= expectedHours;

  const progress = Math.min(
    compliancePercentage,
    100,
  );

  const remaining = Math.max(
    expectedHours - actualHours,
    0,
  );

  return (
    <Card className="rounded-2xl border shadow-sm">
      <div className="p-6 space-y-6">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold">
              Work Plan Compliance
            </h3>

            <p className="text-sm text-muted-foreground mt-1">
              Compare planned allocation with actual
              logged hours.
            </p>
          </div>

          <Badge
            variant={completed ? 'default' : 'secondary'}
            className="rounded-full px-4"
          >
            {completed
              ? 'On Track'
              : 'In Progress'}
          </Badge>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border bg-muted/30 p-4">
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <Clock3 className="h-4 w-4" />
              Expected
            </div>

            <div className="mt-2 text-2xl font-bold">
              {expectedHours}h
            </div>
          </div>

          <div className="rounded-xl border bg-muted/30 p-4">
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <TrendingUp className="h-4 w-4" />
              Actual
            </div>

            <div className="mt-2 text-2xl font-bold">
              {actualHours}h
            </div>
          </div>

          <div className="rounded-xl border bg-muted/30 p-4">
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              {variance >= 0 ? (
                <CheckCircle2 className="h-4 w-4 text-green-600" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-amber-600" />
              )}

              Variance
            </div>

            <div
              className={cn(
                'mt-2 text-2xl font-bold',
                variance >= 0
                  ? 'text-green-600'
                  : 'text-amber-600',
              )}
            >
              {variance > 0 && '+'}
              {variance}h
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">
              Progress
            </span>

            <span className="font-semibold">
              {actualHours} / {expectedHours}h
            </span>
          </div>

          <Progress value={progress} />

          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">
              {progress.toFixed(0)}% completed
            </span>

            <span
              className={cn(
                remaining === 0
                  ? 'text-green-600'
                  : 'text-amber-600',
              )}
            >
              {remaining === 0
                ? 'Target reached'
                : `${remaining}h remaining`}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}
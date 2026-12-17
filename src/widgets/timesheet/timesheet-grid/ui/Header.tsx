'use client';

import { format } from 'date-fns';
import {
  BriefcaseBusiness,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';

import {
  Timesheet,
  TimesheetPeriodType,
  TimesheetStatus,
} from '@/entities/timesheet';

interface HeaderProps {
  timesheet: Timesheet;

  dates: Date[];

  currentWeekOffset: number;

  canGoPrev: boolean;

  canGoNext: boolean;

  workPlanCount: number;

  onPreviousWeek: () => void;

  onNextWeek: () => void;
}

const STATUS_VARIANTS: Record<
  TimesheetStatus,
  'default' | 'secondary' | 'destructive' | 'outline'
> = {
  DRAFT: 'secondary',
  SUBMITTED: 'outline',
  APPROVED: 'default',
  REJECTED: 'destructive',
  REVISION_REQUESTED: 'secondary',
};

export function Header({
  timesheet,
  dates,
  currentWeekOffset,
  canGoPrev,
  canGoNext,
  workPlanCount,
  onPreviousWeek,
  onNextWeek,
}: HeaderProps) {
  const periodStart = new Date(timesheet.startDate);
  const periodEnd = new Date(timesheet.endDate);

  const getPeriodLabel = () => {
    switch (timesheet.periodType) {
      case TimesheetPeriodType.MONTHLY:
        return (
          <>
            {format(periodStart, 'MMMM yyyy')}

            {dates.length > 0 && (
              <span className="text-muted-foreground">
                {' '}
                • Week {currentWeekOffset + 1}
              </span>
            )}
          </>
        );

      case TimesheetPeriodType.BI_WEEKLY:
        return (
          <>
            {format(periodStart, 'MMM d')} –{' '}
            {format(periodEnd, 'MMM d, yyyy')}

            {currentWeekOffset > 0 && (
              <span className="text-muted-foreground">
                {' '}
                • Week {currentWeekOffset + 1}
              </span>
            )}
          </>
        );

      default:
        return (
          dates.length > 0 &&
          `${format(dates[0], 'MMM d')} – ${format(
            dates[dates.length - 1],
            'MMM d, yyyy',
          )}`
        );
    }
  };

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
      {/* Left */}

      <div className="space-y-3">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Timesheet Entry
          </h1>

          <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarDays className="h-4 w-4" />

            {getPeriodLabel()}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge
            variant={STATUS_VARIANTS[timesheet.status]}
            className="rounded-full px-4 py-1"
          >
            {timesheet.status.replaceAll('_', ' ')}
          </Badge>

          {workPlanCount > 0 && (
            <Badge
              variant="outline"
              className="rounded-full px-4 py-1"
            >
              <BriefcaseBusiness className="mr-1 h-3.5 w-3.5" />

              {workPlanCount} Work Plan
              {workPlanCount > 1 ? 's' : ''}
            </Badge>
          )}
        </div>
      </div>

      {/* Right */}

      <div className="flex items-center gap-4 rounded-2xl border bg-background p-3 shadow-sm">
        <Button
          variant="outline"
          size="icon"
          onClick={onPreviousWeek}
          disabled={!canGoPrev}
          className="rounded-xl"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        <div className="min-w-[160px] text-center">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">
            Current Week
          </p>

          <p className="font-semibold">
            {dates.length > 0 &&
              `${format(
                dates[0],
                'MMM d',
              )} - ${format(
                dates[dates.length - 1],
                'MMM d',
              )}`}
          </p>
        </div>

        <Button
          variant="outline"
          size="icon"
          onClick={onNextWeek}
          disabled={!canGoNext}
          className="rounded-xl"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
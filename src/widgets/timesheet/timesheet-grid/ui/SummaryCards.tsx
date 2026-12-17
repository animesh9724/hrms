'use client';

import {
  Clock3,
  DollarSign,
  TrendingUp,
  Zap,
} from 'lucide-react';

import { Card } from '@/shared/ui/card';
import { Progress } from '@/shared/ui/progress';

interface SummaryCardsProps {
  totalHours: number;
  billableHours: number;
  regularHours: number;
  overtimeHours: number;
  expectedHours?: number;
}

interface StatCardProps {
  title: string;
  value: string;
  subtitle: string;
  percentage?: number;
  icon: React.ReactNode;
  iconClassName: string;
}

function StatCard({
  title,
  value,
  subtitle,
  percentage,
  icon,
  iconClassName,
}: StatCardProps) {
  return (
    <Card className="rounded-2xl border bg-background shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
      <div className="p-5">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">
              {title}
            </p>

            <h2 className="mt-1 text-2xl font-bold xl:text-3xl">
              {value}
            </h2>

            <p className="text-xs text-muted-foreground">
              {subtitle}
            </p>
          </div>

          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconClassName}`}
          >
            {icon}
          </div>
        </div>

        {percentage !== undefined && (
          <div className="mt-5 space-y-2">
            <Progress value={percentage} />

            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{percentage.toFixed(0)}%</span>

              <span>Target</span>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}

export function SummaryCards({
  totalHours,
  billableHours,
  regularHours,
  overtimeHours,
  expectedHours = 40,
}: SummaryCardsProps) {
  const completion =
    expectedHours > 0
      ? Math.min(
          (totalHours / expectedHours) * 100,
          100,
        )
      : 0;

  const billablePercentage =
    totalHours > 0
      ? (billableHours / totalHours) * 100
      : 0;

  const regularPercentage =
    totalHours > 0
      ? (regularHours / totalHours) * 100
      : 0;

  const overtimePercentage =
    totalHours > 0
      ? (overtimeHours / totalHours) * 100
      : 0;

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        title="Total Hours"
        value={`${totalHours}h`}
        subtitle={`${expectedHours}h planned`}
        percentage={completion}
        icon={<Clock3 className="h-6 w-6" />}
        iconClassName="bg-blue-100 text-blue-700"
      />

      <StatCard
        title="Billable"
        value={`${billableHours}h`}
        subtitle={`${billablePercentage.toFixed(0)}% of total`}
        percentage={billablePercentage}
        icon={<DollarSign className="h-6 w-6" />}
        iconClassName="bg-emerald-100 text-emerald-700"
      />

      <StatCard
        title="Regular"
        value={`${regularHours}h`}
        subtitle={`${regularPercentage.toFixed(0)}% of total`}
        percentage={regularPercentage}
        icon={<TrendingUp className="h-6 w-6" />}
        iconClassName="bg-violet-100 text-violet-700"
      />

      <StatCard
        title="Overtime"
        value={`${overtimeHours}h`}
        subtitle={`${overtimePercentage.toFixed(0)}% of total`}
        percentage={overtimePercentage}
        icon={<Zap className="h-6 w-6" />}
        iconClassName="bg-amber-100 text-amber-700"
      />
    </div>
  );
}
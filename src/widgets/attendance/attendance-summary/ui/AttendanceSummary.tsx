'use client';

import {
  Calendar,
  CheckCircle2,
  Clock,
  Coffee,
  Home,
  TrendingUp,
  XCircle,
  type LucideIcon,
} from 'lucide-react';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/shared/ui/card';
import { Progress } from '@/shared/ui/progress';
import { cn } from '@/shared/lib/utils';

import { SummaryCard } from './SummaryCard';

interface AttendanceSummaryProps {
  month: string;
  year: number;
  totalWorkingDaysInMonth?: number;
  totalWorkingDays: number;
  daysPresent: number;
  daysAbsent: number;
  holidays: number;
  wfhDays: number;
  weekends: number;
  progressiveOvertime?: number;
}

interface SummaryCardItem {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  iconColor?: string;
  iconBg?: string;
}

export function AttendanceSummary({
  month,
  year,
  totalWorkingDaysInMonth = 0,
  totalWorkingDays,
  daysPresent,
  daysAbsent,
  holidays,
  wfhDays,
  weekends,
  progressiveOvertime = 0,
}: AttendanceSummaryProps) {
  const attendanceRate =
    totalWorkingDays > 0
      ? (daysPresent / totalWorkingDays) * 100
      : 0;

  const overtimeDisplay =
    progressiveOvertime >= 0
      ? `+${progressiveOvertime.toFixed(1)}h`
      : `${progressiveOvertime.toFixed(1)}h`;

  const rateColor =
    attendanceRate >= 90
      ? 'text-primary'
      : attendanceRate >= 75
      ? 'text-foreground'
      : 'text-destructive';

  const cards: SummaryCardItem[] = [
    {
      title: 'Attendance',
      value: `${daysPresent}/${totalWorkingDays}`,
      subtitle: `${attendanceRate.toFixed(1)}% Present`,
      icon: CheckCircle2,
      iconColor: 'text-primary',
      iconBg: 'bg-primary/10',
    },
    {
      title: 'Working Days',
      value: totalWorkingDaysInMonth,
      subtitle: 'This Month',
      icon: Calendar,
      iconColor: 'text-foreground',
      iconBg: 'bg-muted',
    },
    {
      title: 'Absent',
      value: daysAbsent,
      subtitle: 'Leave / Absent',
      icon: XCircle,
      iconColor: 'text-destructive',
      iconBg: 'bg-destructive/10',
    },
    {
      title: 'WFH',
      value: wfhDays,
      subtitle: 'Remote Work',
      icon: Home,
      iconColor: 'text-primary',
      iconBg: 'bg-primary/10',
    },
    {
      title: 'Weekends',
      value: weekends,
      subtitle: 'Off Days',
      icon: Coffee,
      iconColor: 'text-muted-foreground',
      iconBg: 'bg-muted',
    },
    {
      title: 'Overtime',
      value: overtimeDisplay,
      subtitle:
        progressiveOvertime >= 0
          ? 'Extra Hours'
          : 'Short Hours',
      icon:
        progressiveOvertime >= 0
          ? TrendingUp
          : Clock,
      iconColor:
        progressiveOvertime >= 0
          ? 'text-primary'
          : 'text-destructive',
      iconBg:
        progressiveOvertime >= 0
          ? 'bg-primary/10'
          : 'bg-destructive/10',
    },
  ];

  return (
    <Card className="border-border/50 shadow-sm">
      <CardHeader className="space-y-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <CardTitle>Attendance Summary</CardTitle>

            <CardDescription>
              {month} {year}
            </CardDescription>
          </div>

          <div className="text-left md:text-right">
            <p className="text-sm text-muted-foreground">
              Attendance Rate
            </p>

            <p
              className={cn(
                'text-4xl font-bold tracking-tight tabular-nums',
                rateColor
              )}
            >
              {attendanceRate.toFixed(1)}%
            </p>
          </div>
        </div>

        <Progress
          value={attendanceRate}
          className="h-2"
        />
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
          {cards.map((card) => (
            <SummaryCard
              key={card.title}
              title={card.title}
              value={card.value}
              subtitle={card.subtitle}
              icon={card.icon}
              iconColor={card.iconColor}
              iconBg={card.iconBg}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
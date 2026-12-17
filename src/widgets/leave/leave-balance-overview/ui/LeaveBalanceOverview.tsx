/**
 * Widget: Leave Balance Overview
 * Displays leave balances with carry forward, new allocation, used, pending, lapsed, and policy details
 */

'use client';

import { LeaveBalanceByType } from '@/entities/leave/model/types';
import { Card, CardTitle } from '@/shared/ui/card';
import { Progress } from '@/shared/ui/progress';
import { Badge } from '@/shared/ui/badge';
import {
  Calendar,
  Heart,
  Gift,
  Baby,
  User,
  Clock,
  AlertCircle,
  CalendarClock,
  ShieldAlert,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/shared/lib/utils';

interface LeaveBalanceOverviewProps {
  balances: LeaveBalanceByType[];
}

const LEAVE_TYPE_CONFIG = {
  ANNUAL: {
    icon: Calendar,
    label: 'Annual Leave',
    description: '25 days total entitlement per year',
    color: 'text-primary',
    bgColor: 'bg-primary/10',
    borderColor: 'border-primary/20',
  },
  SICK: {
    icon: Heart,
    label: 'Sick Leave',
    description: 'Unlimited (Medical cert after 3 days)',
    color: 'text-destructive',
    bgColor: 'bg-destructive/10',
    borderColor: 'border-destructive/20',
  },
  CASUAL: {
    icon: Clock,
    label: 'Casual Leave',
    description: 'Short-term personal needs',
    color: 'text-foreground',
    bgColor: 'bg-muted',
    borderColor: 'border-border',
  },
  MATERNITY: {
    icon: Baby,
    label: 'Maternity Leave',
    description: '16 weeks (Statutory leave)',
    color: 'text-foreground',
    bgColor: 'bg-muted',
    borderColor: 'border-border',
  },
  PATERNITY: {
    icon: User,
    label: 'Paternity Leave',
    description: '31 days (Family time bonus)',
    color: 'text-foreground',
    bgColor: 'bg-muted',
    borderColor: 'border-border',
  },
  UNPAID: {
    icon: AlertCircle,
    label: 'Unpaid Leave',
    description: 'No salary during leave period',
    color: 'text-muted-foreground',
    bgColor: 'bg-muted/50',
    borderColor: 'border-border',
  },
  COMPENSATORY: {
    icon: Gift,
    label: 'Compensatory Leave',
    description: 'For overtime work hours',
    color: 'text-primary',
    bgColor: 'bg-primary/10',
    borderColor: 'border-primary/20',
  },
};

export function LeaveBalanceOverview({ balances }: LeaveBalanceOverviewProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {balances.map((balance) => {
        const config = LEAVE_TYPE_CONFIG[balance.leaveType] || {
          icon: Calendar,
          label: balance.leaveType,
          description: 'Leave entitlement',
          color: 'text-primary',
          bgColor: 'bg-primary/10',
          borderColor: 'border-border',
        };
        const Icon = config.icon;
        const usedPercentage =
          balance.total > 0 ? (balance.used / balance.total) * 100 : 0;
        const isSickLeave = balance.leaveType === 'SICK';

        const carryForward = balance.carryForward ?? 0;
        const newAllocation = balance.newAllocation ?? (balance.total - carryForward);
        const lapsed = balance.lapsed ?? 0;

        return (
          <Card
            key={balance.leaveType}
            className={cn(
              'group relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-card/80 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg',
              config.borderColor
            )}
          >
            {/* Top Subtle Gradient Line */}
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary/20 via-primary/40 to-transparent opacity-80" />

            <div className="p-5 space-y-4">
              {/* Card Header: Icon + Title + Description + Status Badge */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ring-border/50 shadow-xs transition-transform group-hover:scale-105',
                      config.bgColor
                    )}
                  >
                    <Icon className={cn('h-5 w-5', config.color)} />
                  </div>
                  <div>
                    <CardTitle className="text-base font-bold text-foreground">
                      {config.label}
                    </CardTitle>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-snug">
                      {config.description}
                    </p>
                  </div>
                </div>

                {balance.pending > 0 && (
                  <Badge variant="secondary" className="gap-1 font-semibold text-xs shrink-0 bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20">
                    <Sparkles className="h-3 w-3" />
                    {balance.pending} pending
                  </Badge>
                )}
              </div>

              {/* Metric Section: Available / Total */}
              <div className="pt-2 border-t border-border/50">
                <div className="flex items-baseline justify-between">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-extrabold tracking-tight text-foreground xl:text-3xl">
                      {balance.available}
                    </span>
                    {!isSickLeave ? (
                      <span className="text-xs font-semibold text-muted-foreground">
                        / {balance.total} days available
                      </span>
                    ) : (
                      <span className="text-xs font-semibold text-muted-foreground">
                        days available
                      </span>
                    )}
                  </div>

                  {!isSickLeave && (
                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-primary">
                      {usedPercentage.toFixed(0)}% Used
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  )}
                </div>

                {/* Utilization Progress Bar */}
                {!isSickLeave && (
                  <div className="mt-3 space-y-1">
                    <Progress value={usedPercentage} className="h-2 rounded-full" />
                  </div>
                )}
              </div>

              {/* Detailed Breakdown Grid */}
              {!isSickLeave ? (
                <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                  <div className="flex justify-between items-center rounded-lg bg-muted/40 px-2.5 py-1.5 border border-border/40">
                    <span className="text-muted-foreground font-medium">Carry Over</span>
                    <span className="font-bold text-foreground">+{carryForward}d</span>
                  </div>

                  <div className="flex justify-between items-center rounded-lg bg-muted/40 px-2.5 py-1.5 border border-border/40">
                    <span className="text-muted-foreground font-medium">Granted</span>
                    <span className="font-bold text-foreground">+{newAllocation}d</span>
                  </div>

                  <div className="flex justify-between items-center rounded-lg bg-muted/40 px-2.5 py-1.5 border border-border/40">
                    <span className="text-muted-foreground font-medium">Taken</span>
                    <span className="font-bold text-foreground">-{balance.used}d</span>
                  </div>

                  {lapsed > 0 ? (
                    <div className="flex justify-between items-center rounded-lg bg-destructive/10 px-2.5 py-1.5 border border-destructive/20 text-destructive">
                      <span className="font-medium">Lapsed</span>
                      <span className="font-bold">-{lapsed}d</span>
                    </div>
                  ) : (
                    <div className="flex justify-between items-center rounded-lg bg-muted/40 px-2.5 py-1.5 border border-border/40">
                      <span className="text-muted-foreground font-medium">Pending</span>
                      <span className="font-bold text-foreground">-{balance.pending}d</span>
                    </div>
                  )}
                </div>
              ) : (
                /* Sick Leave Special Summary */
                <div className="rounded-xl bg-destructive/5 border border-destructive/15 p-3 space-y-2 text-xs">
                  <div className="flex justify-between items-center text-muted-foreground">
                    <span className="font-medium">Sick Days Taken So Far:</span>
                    <span className="font-bold text-destructive text-sm">
                      {balance.used} {balance.used === 1 ? 'day' : 'days'}
                    </span>
                  </div>
                  {balance.pending > 0 && (
                    <div className="flex justify-between items-center text-muted-foreground pt-1 border-t border-destructive/10">
                      <span className="font-medium">Awaiting Certificate/Approval:</span>
                      <span className="font-semibold text-foreground">{balance.pending} {balance.pending === 1 ? 'day' : 'days'}</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer Policy Context */}
            {(balance.expiryDate || balance.maxCarryForward) && (
              <div className="border-t bg-muted/30 px-5 py-2.5 text-[11px] text-muted-foreground flex flex-wrap items-center justify-between gap-2 rounded-b-2xl">
                {balance.expiryDate && (
                  <span className="flex items-center gap-1.5">
                    <CalendarClock className="h-3.5 w-3.5 text-primary shrink-0" />
                    Lapse Cutoff: <strong className="text-foreground font-semibold">{balance.expiryDate}</strong>
                  </span>
                )}
                {balance.maxCarryForward !== undefined && (
                  <span className="flex items-center gap-1.5">
                    <ShieldAlert className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                    Max Carry Cap: <strong className="text-foreground font-semibold">{balance.maxCarryForward}d</strong>
                  </span>
                )}
              </div>
            )}
          </Card>
        );
      })}
    </div>
  );
}

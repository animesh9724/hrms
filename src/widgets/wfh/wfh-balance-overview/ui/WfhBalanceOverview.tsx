/**
 * Widget: WFH Balance Overview
 * Displays WFH balance summary
 */

'use client';

import { WfhBalance } from '@/entities/wfh/model/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Progress } from '@/shared/ui/progress';
import { Home, Calendar, Clock, CheckCircle2 } from 'lucide-react';
import { cn } from '@/shared/lib/utils';

interface WfhBalanceOverviewProps {
  balance: WfhBalance;
}

export function WfhBalanceOverview({ balance }: WfhBalanceOverviewProps) {
  const usedPercentage = balance.totalAllowed > 0 
    ? (balance.used / balance.totalAllowed) * 100 
    : 0;

  const stats = [
    {
      label: 'Total Allowed',
      value: balance.totalAllowed,
      icon: Calendar,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      label: 'Used',
      value: balance.used,
      icon: CheckCircle2,
      color: 'text-foreground',
      bgColor: 'bg-muted',
    },
    {
      label: 'Pending',
      value: balance.pending,
      icon: Clock,
      color: 'text-muted-foreground',
      bgColor: 'bg-muted/50',
    },
    {
      label: 'Available',
      value: balance.available,
      icon: Home,
      color: 'text-primary',
      bgColor: 'bg-primary/5',
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Home className="h-5 w-5" />
          Work From Home Balance - {balance.year}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Main Stats Grid */}
          <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className={cn('p-1.5 rounded-lg', stat.bgColor)}>
                      <Icon className={cn('h-3.5 w-3.5', stat.color)} />
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {stat.label}
                    </span>
                  </div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              );
            })}
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Usage</span>
              <span className="font-medium">
                {balance.used} / {balance.totalAllowed} days
              </span>
            </div>
            <Progress value={usedPercentage} className="h-2" />
            <p className="text-xs text-muted-foreground">
              {usedPercentage.toFixed(1)}% of annual WFH quota used
            </p>
          </div>

          {/* Info Text */}
          <div className="p-3 bg-muted/50 rounded-lg">
            <p className="text-sm text-muted-foreground">
              You have <span className="font-semibold text-foreground">{balance.available}</span> WFH
              days available for the year {balance.year}.
              {balance.pending > 0 && (
                <span className="ml-1">
                  ({balance.pending} pending approval)
                </span>
              )}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

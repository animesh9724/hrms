/**
 * Widget: Event Summary Card - UI Component
 */

'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { EVENT_TYPE_LABELS, EVENT_TYPE_ICONS } from '@/entities/event';
import { useEventSummaryCard } from '../model/useEventSummaryCard';
import { Calendar, TrendingUp, CheckCircle2, XCircle } from 'lucide-react';
import { Skeleton } from '@/shared/ui/skeleton';

export interface EventSummaryCardProps {
  employeeId: string;
}

export function EventSummaryCard({ employeeId }: EventSummaryCardProps) {
  const {
    totalEvents,
    upcomingEvents,
    completedEvents,
    cancelledEvents,
    topEventTypes,
    isLoading,
  } = useEventSummaryCard({ employeeId });

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Event Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-20" />
            ))}
          </div>
          <Skeleton className="h-32" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Event Summary
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          {/* Total Events */}
          <div className="rounded-lg border p-4 bg-card hover:bg-accent/50 transition-colors">
            <div className="flex items-center gap-2 mb-1">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Total</span>
            </div>
            <p className="text-2xl font-bold">{totalEvents}</p>
          </div>

          {/* Upcoming Events */}
          <div className="rounded-lg border p-4 bg-card hover:bg-accent/50 transition-colors">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="h-4 w-4 text-primary" />
              <span className="text-sm text-muted-foreground">Upcoming</span>
            </div>
            <p className="text-2xl font-bold text-primary">{upcomingEvents}</p>
          </div>

          {/* Completed Events */}
          <div className="rounded-lg border p-4 bg-card hover:bg-accent/50 transition-colors">
            <div className="flex items-center gap-2 mb-1">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              <span className="text-sm text-muted-foreground">Completed</span>
            </div>
            <p className="text-2xl font-bold text-primary">{completedEvents}</p>
          </div>

          {/* Cancelled Events */}
          <div className="rounded-lg border p-4 bg-card hover:bg-accent/50 transition-colors">
            <div className="flex items-center gap-2 mb-1">
              <XCircle className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Cancelled</span>
            </div>
            <p className="text-2xl font-bold text-muted-foreground">{cancelledEvents}</p>
          </div>
        </div>

        {/* Top Event Types */}
        {topEventTypes.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold mb-3">Event Types</h4>
            <div className="space-y-2">
              {topEventTypes.map(({ type, count }) => {
                const Icon = EVENT_TYPE_ICONS[type];
                const percentage = totalEvents > 0 
                  ? Math.round((count / totalEvents) * 100) 
                  : 0;

                return (
                  <div key={type} className="flex items-center gap-3">
                    {/* <Icon className="h-4 w-4 text-muted-foreground flex-shrink-0" /> */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm truncate">
                          {EVENT_TYPE_LABELS[type]}
                        </span>
                        <span className="text-sm text-muted-foreground ml-2">
                          {count}
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-1.5">
                        <div
                          className="bg-primary rounded-full h-1.5 transition-all"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Empty State */}
        {totalEvents === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Calendar className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No events found</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

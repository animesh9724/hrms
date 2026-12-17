/**
 * Widget: Event Stats
 * Displays event statistics
 */

'use client';

import { Card, CardContent } from '@/shared/ui/card';
import { CalendarIcon, CheckCircle2, Calendar } from 'lucide-react';

interface EventStatsProps {
  stats: {
    total: number;
    upcoming: number;
    completed: number;
  };
}

export function EventStats({ stats }: EventStatsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Events</p>
              <p className="text-2xl font-bold text-primary">{stats.total}</p>
            </div>
            <CalendarIcon className="h-8 w-8 text-muted-foreground" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Upcoming</p>
              <p className="text-2xl font-bold text-primary">
                {stats.upcoming}
              </p>
            </div>
            <Calendar className="h-8 w-8 text-primary" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Completed</p>
              <p className="text-2xl font-bold text-primary">
                {stats.completed}
              </p>
            </div>
            <CheckCircle2 className="h-8 w-8 text-primary" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

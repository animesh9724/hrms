/**
 * Feature: View Events Calendar - Calendar Controls Component
 */

'use client';

import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { Button } from '@/shared/ui/button';

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export interface CalendarControlsProps {
  month: number;
  year: number;
  onPrevious: () => void;
  onNext: () => void;
  onToday: () => void;
}

export function CalendarControls({
  month,
  year,
  onPrevious,
  onNext,
  onToday,
}: CalendarControlsProps) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon" onClick={onPrevious}>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon" onClick={onNext}>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      <h2 className="text-lg font-semibold">
        {MONTH_NAMES[month - 1]} {year}
      </h2>

      <Button variant="outline" size="sm" onClick={onToday}>
        <Calendar className="h-4 w-4 mr-2" />
        Today
      </Button>
    </div>
  );
}

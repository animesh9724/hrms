/**
 * Widget: Leave Calendar View - Business Logic
 * Hook for managing calendar data and navigation
 */

import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getLeaves } from '@/entities/leave';
import { startOfMonth, endOfMonth, eachDayOfInterval, format, addMonths, subMonths } from 'date-fns';
import type { Leave } from '@/entities/leave';

interface UseLeaveCalendarOptions {
  employeeId?: string;
  supervisorId?: string;
  projectId?: string;
  organizationWide?: boolean;
  initialDate?: Date;
}

export type CalendarView = 'month' | 'week' | 'day';

/**
 * Hook to manage leave calendar
 */
export const useLeaveCalendar = (options: UseLeaveCalendarOptions) => {
  const {
    employeeId,
    supervisorId,
    projectId,
    organizationWide,
    initialDate = new Date(),
  } = options;

  const [currentDate, setCurrentDate] = useState(initialDate);
  const [view, setView] = useState<CalendarView>('month');

  // Calculate date range based on current view
  const dateRange = useMemo(() => {
    const start = startOfMonth(currentDate);
    const end = endOfMonth(currentDate);
    return { start, end };
  }, [currentDate]);

  // Fetch leaves for the current date range
  const { data: leaves = [], isLoading, error } = useQuery({
    queryKey: ['leaves', 'calendar', {
      employeeId,
      supervisorId,
      projectId,
      organizationWide,
      startDate: format(dateRange.start, 'yyyy-MM-dd'),
      endDate: format(dateRange.end, 'yyyy-MM-dd'),
    }],
    queryFn: async () => {
      const filters = {
        startDate: format(dateRange.start, 'yyyy-MM-dd'),
        endDate: format(dateRange.end, 'yyyy-MM-dd'),
      };

      if (employeeId) {
        return getLeaves({ employeeId, ...filters });
      }
      if (supervisorId) {
        return getLeaves({ supervisorId, ...filters });
      }
      if (projectId) {
        return getLeaves({ projectId, ...filters });
      }
      if (organizationWide) {
        return getLeaves({ organizationWide: true, ...filters });
      }
      return [];
    },
    enabled: !!(employeeId || supervisorId || projectId || organizationWide),
  });

  // Navigation functions
  const goToNextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const goToPreviousMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const goToToday = () => setCurrentDate(new Date());

  return {
    currentDate,
    setCurrentDate,
    view,
    setView,
    leaves,
    isLoading,
    error,
    dateRange,
    goToNextMonth,
    goToPreviousMonth,
    goToToday,
  };
};

/**
 * Get leaves for a specific date
 */
export const getLeavesForDate = (leaves: Leave[], date: Date): Leave[] => {
  const dateStr = format(date, 'yyyy-MM-dd');
  return leaves.filter((leave) => {
    const startDate = new Date(leave.startDate);
    const endDate = new Date(leave.endDate);
    const checkDate = new Date(dateStr);
    return checkDate >= startDate && checkDate <= endDate;
  });
};

/**
 * Generate calendar days for the month
 */
export const generateCalendarDays = (date: Date) => {
  const start = startOfMonth(date);
  const end = endOfMonth(date);
  return eachDayOfInterval({ start, end });
};

/**
 * Check if there are conflicting leaves on a date
 */
export const hasConflictingLeaves = (leaves: Leave[], date: Date): boolean => {
  const leavesOnDate = getLeavesForDate(leaves, date);
  return leavesOnDate.filter((l) => l.status === 'APPROVED').length > 1;
};

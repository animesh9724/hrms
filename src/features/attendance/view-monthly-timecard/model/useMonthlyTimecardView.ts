/**
 * Feature: View Monthly Timecard
 * User action: Select month/year to view timecard
 */

'use client';

import { useState } from 'react';
import { useMonthlyTimecard } from '@/shared/api/attendance/queries';

export interface UseMonthlyTimecardViewOptions {
  employeeId: string;
  defaultMonth?: number;
  defaultYear?: number;
}

export function useMonthlyTimecardView({
  employeeId,
  defaultMonth = new Date().getMonth() + 1,
  defaultYear = new Date().getFullYear(),
}: UseMonthlyTimecardViewOptions) {
  const [selectedMonth, setSelectedMonth] = useState(defaultMonth);
  const [selectedYear, setSelectedYear] = useState(defaultYear);

  const query = useMonthlyTimecard({
    employeeId,
    month: selectedMonth,
    year: selectedYear,
  });

  const handleMonthChange = (month: number) => {
    setSelectedMonth(month);
  };

  const handleYearChange = (year: number) => {
    setSelectedYear(year);
  };

  const goToNextMonth = () => {
    if (selectedMonth === 12) {
      setSelectedMonth(1);
      setSelectedYear(selectedYear + 1);
    } else {
      setSelectedMonth(selectedMonth + 1);
    }
  };

  const goToPreviousMonth = () => {
    if (selectedMonth === 1) {
      setSelectedMonth(12);
      setSelectedYear(selectedYear - 1);
    } else {
      setSelectedMonth(selectedMonth - 1);
    }
  };

  return {
    selectedMonth,
    selectedYear,
    timecard: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    handleMonthChange,
    handleYearChange,
    goToNextMonth,
    goToPreviousMonth,
  };
}

/**
 * WFH Entity - Calculate WFH Days
 * Utility to calculate number of WFH days
 */

import { isWeekend } from 'date-fns';

import { WFH_RULES } from '../model/constants';
// import { WfhShift, WfhType } from '../model/types';
import { WfhType } from '../model/types';

/**
 * Calculate number of WFH days between two dates
 * Excludes weekends if configured
 */
export function calculateWfhDays(
  startDate: Date,
  endDate: Date,
  wfhType: WfhType,
//  shift?: WfhShift
): number {
  // For half-day, return 0.5
  if (wfhType === 'HALF_DAY') {
    return 0.5;
  }

  // For full-day or multiple days
  let days = 0;
  const current = new Date(startDate);
  current.setHours(0, 0, 0, 0);

  const end = new Date(endDate);
  end.setHours(0, 0, 0, 0);

  while (current <= end) {
    // Skip weekends if not allowed
    if (WFH_RULES.ALLOW_WEEKEND_WFH || !isWeekend(current)) {
      days++;
    }
    current.setDate(current.getDate() + 1);
  }

  return days;
}

/**
 * Calculate WFH days excluding holidays
 */
export function calculateWfhDaysExcludingHolidays(
  startDate: Date,
  endDate: Date,
  holidays: Date[],
  wfhType: WfhType,
  //shift?: WfhShift
): number {
  // For half-day, check if the day is a holiday
  if (wfhType === 'HALF_DAY') {
    const isHoliday = holidays.some(
      (holiday) =>
        holiday.getTime() === startDate.getTime()
    );
    return isHoliday && !WFH_RULES.ALLOW_HOLIDAY_WFH ? 0 : 0.5;
  }

  // For full-day or multiple days
  let days = 0;
  const current = new Date(startDate);
  current.setHours(0, 0, 0, 0);

  const end = new Date(endDate);
  end.setHours(0, 0, 0, 0);

  const holidayTimes = holidays.map((h) => {
    const d = new Date(h);
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  });

  while (current <= end) {
    const isWeekendDay = isWeekend(current);
    const isHolidayDay = holidayTimes.includes(current.getTime());

    // Count day if:
    // - Not weekend OR weekends allowed
    // - AND not holiday OR holidays allowed
    const countWeekend = !isWeekendDay || WFH_RULES.ALLOW_WEEKEND_WFH;
    const countHoliday = !isHolidayDay || WFH_RULES.ALLOW_HOLIDAY_WFH;

    if (countWeekend && countHoliday) {
      days++;
    }

    current.setDate(current.getDate() + 1);
  }

  return days;
}

/**
 * Get working days count (for validation)
 */
export function getWorkingDaysCount(startDate: Date, endDate: Date): number {
  let days = 0;
  const current = new Date(startDate);
  const end = new Date(endDate);

  while (current <= end) {
    if (!isWeekend(current)) {
      days++;
    }
    current.setDate(current.getDate() + 1);
  }

  return days;
}

/**
 * Check if WFH duration exceeds maximum consecutive days
 */
export function exceedsMaxConsecutiveDays(
  startDate: Date,
  endDate: Date
): boolean {
  const days = calculateWfhDays(startDate, endDate, WfhType.MULTIPLE_DAYS);
  return days > WFH_RULES.MAX_CONSECUTIVE_DAYS;
}

/**
 * Check if WFH request meets minimum advance notice
 */
export function meetsAdvanceNotice(startDate: Date): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const start = new Date(startDate);
  start.setHours(0, 0, 0, 0);

  const daysDifference = Math.floor(
    (start.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );

  return daysDifference >= WFH_RULES.MIN_ADVANCE_NOTICE_DAYS;
}

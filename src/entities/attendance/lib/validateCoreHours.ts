/**
 * Validate core hours compliance (10 AM - 4 PM)
 * Ensures employees are present during mandatory core hours
 */

import { CoreHoursStatus } from '../model/types';
//import { timeToMinutes, calculateDuration } from './parsePunchData';
import { timeToMinutes } from './parsePunchData';
import { CORE_HOURS_DURATION_MINUTES } from '../model/constants';

/**
 * Calculate minutes present during core hours
 */
export function calculateCoreHoursPresence(
  timeIn: string | null,
  timeOut: string | null,
  coreStart: string = '10:00',
  coreEnd: string = '16:00'
): number | null {
  if (!timeIn || !timeOut) {
    return null;
  }

  const timeInMinutes = timeToMinutes(timeIn);
  const timeOutMinutes = timeToMinutes(timeOut);
  const coreStartMinutes = timeToMinutes(coreStart);
  const coreEndMinutes = timeToMinutes(coreEnd);

  if (
    timeInMinutes === null ||
    timeOutMinutes === null ||
    coreStartMinutes === null ||
    coreEndMinutes === null
  ) {
    return null;
  }

  // Effective start: max(timeIn, coreStart)
  const effectiveStart = Math.max(timeInMinutes, coreStartMinutes);

  // Effective end: min(timeOut, coreEnd)
  const effectiveEnd = Math.min(timeOutMinutes, coreEndMinutes);

  // If no overlap, return 0
  if (effectiveStart >= effectiveEnd) {
    return 0;
  }

  return effectiveEnd - effectiveStart;
}

/**
 * Calculate core hours compliance percentage
 */
export function calculateCoreHoursCompliance(
  minutesPresent: number | null,
  coreDuration: number = CORE_HOURS_DURATION_MINUTES
): number | null {
  if (minutesPresent === null) {
    return null;
  }

  const percentage = (minutesPresent / coreDuration) * 100;
  return Math.round(percentage * 100) / 100;
}

/**
 * Determine core hours status
 */
export function getCoreHoursStatus(
  compliancePercent: number | null,
  isWeekend: boolean,
  isHoliday: boolean,
  hasLeave: boolean
): CoreHoursStatus {
  // Not applicable for non-working days
  if (isWeekend || isHoliday || hasLeave) {
    return CoreHoursStatus.NOT_APPLICABLE;
  }

  // Missing data
  if (compliancePercent === null) {
    return CoreHoursStatus.NON_COMPLIANT;
  }

  // Compliance thresholds
  if (compliancePercent >= 100) {
    return CoreHoursStatus.COMPLIANT;
  } else if (compliancePercent >= 80) {
    return CoreHoursStatus.PARTIAL;
  } else {
    return CoreHoursStatus.NON_COMPLIANT;
  }
}

/**
 * Validate core hours for a day
 */
export function validateCoreHours(
  timeIn: string | null,
  timeOut: string | null,
  isWeekend: boolean,
  isHoliday: boolean,
  hasLeave: boolean,
  coreStart: string = '10:00',
  coreEnd: string = '16:00'
): {
  coreHoursMinutesPresent: number | null;
  coreHoursCompliancePercent: number | null;
  coreHoursStatus: CoreHoursStatus;
} {
  const minutesPresent = calculateCoreHoursPresence(
    timeIn,
    timeOut,
    coreStart,
    coreEnd
  );

  const compliancePercent = calculateCoreHoursCompliance(minutesPresent);

  const status = getCoreHoursStatus(
    compliancePercent,
    isWeekend,
    isHoliday,
    hasLeave
  );

  return {
    coreHoursMinutesPresent: minutesPresent,
    coreHoursCompliancePercent: compliancePercent,
    coreHoursStatus: status,
  };
}
